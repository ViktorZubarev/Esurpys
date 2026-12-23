import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

export const preferredRegion = "iad1";
export const maxDuration = 30;

type AdvisorLang = "ru" | "en";
type PreferredModel = "gemini-4-hydrogen" | "gemini-3.1-flash-lite";

type RouteSummaryInput = {
  name: string;
  score: number;
  status?: string;
  missing?: string[];
  blockers?: string[];
};

type FollowUpInput = {
  question: string;
  answer: string;
};

type AdvisorRequestBody = {
  lang?: AdvisorLang;
  mode?: "world" | "country";
  countryCode?: string;
  countryName?: string;
  round?: number;
  preferredModel?: PreferredModel;
  answers?: Record<string, string>;
  userNote?: string;
  routesSummary?: RouteSummaryInput[];
  followUpAnswers?: FollowUpInput[];
};

const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 60;
const SINGLE_CALL_TIMEOUT_MS = 8_000;

const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") ?? "anonymous";
}

function sanitizeAnswers(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const result: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === "string" && v.trim() && Object.keys(result).length < 30) {
      result[k.slice(0, 48)] = v.slice(0, 100);
    }
  }
  return result;
}

function sanitizeStringList(raw: unknown, maxItems = 3): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(0, maxItems)
    .map((item) => String(item ?? "").trim().slice(0, 120))
    .filter(Boolean);
}

function sanitizeRoutes(raw: unknown): RouteSummaryInput[] {
  if (!Array.isArray(raw)) return [];
  return raw.slice(0, 6).map((item) => {
    const obj = (item ?? {}) as Record<string, unknown>;
    return {
      name: String(obj.name ?? "Route").slice(0, 60),
      score: Number.isFinite(Number(obj.score)) ? Number(obj.score) : 0,
      status: obj.status ? String(obj.status).slice(0, 20) : undefined,
      missing: sanitizeStringList(obj.missing, 3),
      blockers: sanitizeStringList(obj.blockers, 3),
    };
  });
}

function sanitizeFollowUps(raw: unknown): FollowUpInput[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(0, 8)
    .map((item) => {
      const obj = (item ?? {}) as Record<string, unknown>;
      return {
        question: String(obj.question ?? "").trim().slice(0, 160),
        answer: String(obj.answer ?? "").trim().slice(0, 200),
      };
    })
    .filter((item) => item.question && item.answer);
}

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    headline: {
      type: Type.STRING,
      description: "Short 1-sentence headline.",
    },
    verdict: {
      type: Type.STRING,
      description: "1-2 short sentences on realistic fit and main bottleneck.",
    },
    topRoutes: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          country: { type: Type.STRING },
          name: { type: Type.STRING },
          alternativeVisas: {
            type: Type.STRING,
            description: "1-3 short visa codes, e.g. 'O-1A, EB-1A, EB-2 NIW'.",
          },
          matchPercent: { type: Type.INTEGER },
          why: {
            type: Type.STRING,
            description: "1 short sentence explaining overall fit (max 14 words).",
          },
          matchedFactors: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "1-2 ultra-short points already satisfied (max 9 words each).",
          },
          missingFactors: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description:
              "1-2 ultra-short points of what is missing or blocks approval (max 10 words each).",
          },
        },
        required: [
          "country",
          "name",
          "alternativeVisas",
          "matchPercent",
          "why",
          "matchedFactors",
          "missingFactors",
        ],
      },
    },
    importantNuances: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3 concise legal/practical nuances.",
    },
    financialOverview: {
      type: Type.STRING,
      description: "1 short sentence on typical proof-of-funds/fees.",
    },
    clarifyingQuestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          question: { type: Type.STRING },
          hint: { type: Type.STRING },
          quickOptions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["id", "question", "hint", "quickOptions"],
      },
    },
    nextSteps: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "2-3 concise action steps.",
    },
  },
  required: [
    "headline",
    "verdict",
    "topRoutes",
    "importantNuances",
    "financialOverview",
    "clarifyingQuestions",
    "nextSteps",
  ],
};

async function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error("504 Request timeout waiting for Gemini API"));
    }, ms);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function parseAiJson(rawText: string): unknown {
  const cleaned = rawText
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("502 Invalid JSON returned by AI model.");
  }
}

function formatFriendlyError(
  rawMessage: string,
  lang: AdvisorLang
): { status: number; message: string; retryable: boolean } {
  const statusMatch = rawMessage.match(
    /\b(400|401|403|404|429|500|502|503|504)\b/
  );
  const status = statusMatch ? Number(statusMatch[1]) : 500;

  if (rawMessage.includes("User location is not supported")) {
    return {
      status: 400,
      retryable: false,
      message:
        lang === "ru"
          ? "Запрос отклонён по региону IP (обычно при локальном запуске без VPN)."
          : "Request rejected due to local IP region.",
    };
  }
  if (
    status === 503 ||
    rawMessage.includes("UNAVAILABLE") ||
    rawMessage.includes("high demand")
  ) {
    return {
      status: 503,
      retryable: true,
      message:
        lang === "ru"
          ? "Бесплатные серверы Google ИИ сейчас перегружены (503). Это временная нагрузка на стороне Google — нажмите «Повторить сейчас» или используйте быстрый расчёт по правилам сайта."
          : "Google AI free-tier servers are currently overloaded (503). Please retry or use instant rule-based calculation below.",
    };
  }
  if (status === 504 || status === 502 || status === 500) {
    return {
      status,
      retryable: true,
      message:
        lang === "ru"
          ? "Модель не успела ответить вовремя. Нажмите «Повторить сейчас» или используйте расчёт по правилам сайта."
          : "The AI model timed out. Please retry or use instant rule-based calculation.",
    };
  }
  if (status === 429) {
    return {
      status: 429,
      retryable: true,
      message:
        lang === "ru"
          ? "Временный лимит бесплатного тарифа (429). Подождите 15–30 секунд или используйте расчёт по правилам сайта."
          : "Free-tier rate limit reached (429). Wait 15-30 seconds or use rule-based calculation.",
    };
  }
  return { status, retryable: false, message: rawMessage };
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "AI advisor is not configured on the server (missing GEMINI_API_KEY).",
        retryable: false,
      },
      { status: 503 }
    );
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        error:
          "Too many AI requests. Please wait a minute before asking again.",
        retryable: true,
      },
      { status: 429 }
    );
  }

  let body: AdvisorRequestBody;
  try {
    body = (await request.json()) as AdvisorRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body.", retryable: false },
      { status: 400 }
    );
  }

  const lang: AdvisorLang = body.lang === "ru" ? "ru" : "en";
  const mode = body.mode === "country" ? "country" : "world";
  const countryName = String(body.countryName ?? "Global comparison").slice(
    0,
    80
  );
  const countryCode = String(body.countryCode ?? "GLOBAL").slice(0, 16);
  const round = Math.max(1, Math.min(3, Number(body.round) || 1));
  const modelName: PreferredModel =
    body.preferredModel === "gemini-3.1-flash-lite"
      ? "gemini-3.1-flash-lite"
      : "gemini-4-hydrogen";
  const answers = sanitizeAnswers(body.answers);
  const userNote = String(body.userNote ?? "").trim().slice(0, 500);
  const routesSummary = sanitizeRoutes(body.routesSummary);
  const followUpAnswers = sanitizeFollowUps(body.followUpAnswers);

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });

  const coverageRule =
    mode === "world"
      ? lang === "ru"
        ? "In topRoutes return ALL 6 countries: Германия, Нидерланды, Великобритания, Канада, Австралия, США — sorted from highest matchPercent (5-95) to lowest."
        : "In topRoutes return ALL 6 countries: Germany, Netherlands, United Kingdom, Canada, Australia, United States — sorted from highest matchPercent (5-95) to lowest."
      : `In topRoutes return 4 to 6 visa routes for ${countryName}, sorted from highest matchPercent (5-95) to lowest.`;

  const questionCountRule =
    round >= 3
      ? "Round >= 3: return EMPTY clarifyingQuestions array []."
      : round === 2
      ? "Round 2 of 2: return EXACTLY 2 short clarifyingQuestions (do not repeat topics from userFollowUpAnswers; if talent/major project is present, check USCIS O-1A/EB-1A evidence like user metrics/press/awards/judging or US petitioner/agent readiness; otherwise check study/F-1/Ausbildung openness, timeline, or sponsors)."
      : "Round 1 of 2: return EXACTLY 3 short clarifyingQuestions (2-4 short quickOptions each). If user mentions a major project/startup/achievements, ask about project traction/users, press/awards/open-source recognition, and petitioner/evidence readiness; otherwise cover education, language, and work/study status.";

  const usRules =
    "US IMMIGRATION ACCURACY RULES: (1) TALENT/PROJECT PRIORITY: If user mentions a major project with real users, startup traction, open-source impact, awards, press, patents, or asks about O-1/EB-1, rank O-1A (#1) and EB-1A (#2 — self-petition green card, NO job offer and NO degree required) AT THE TOP ahead of F-1/ESL/J-1, plus EB-2 NIW if eligible. Explicitly state in missingFactors that O-1A needs a US petitioner/agent + 3 of 8 USCIS criteria, while EB-1A allows full self-petition but requires 3 of 10 high-bar USCIS criteria. (2) E-2 TREATY: Citizens of Russia, Belarus, Uzbekistan, India, China, Brazil lack an E-2 treaty without a qualifying second treaty passport (Ukraine, Kazakhstan, Armenia, Georgia, Philippines, EU, UK, Canada, etc.). (3) H-1B: Requires Bachelor's+ (or ~12 yrs equivalent experience), US sponsor offer, and annual cap lottery. (4) L-1: Requires 1+ continuous year working abroad for a qualifying corporate group within past 3 years. (5) F-1/J-1: F-1 strictly requires Form I-20 and liquid year-1 funding/sponsor; J-1 requires approved sponsor and may trigger 212(e) 2-year home residency rule. (6) Always populate matchedFactors (what already fits) and missingFactors (exact missing documents, blockers, or refusal reasons) for every route.";

  const ukRules =
    "UK IMMIGRATION ACCURACY RULES: (1) TALENT/PROJECT PRIORITY: If user mentions a major tech/creative/research project with real users, startup traction, open-source impact, awards, press, or asks about Global Talent, rank Global Talent #1 (no job offer, no sponsor, no degree, no English test required for the visa itself — needs endorsement from Tech Nation/Arts Council/Royal Society/UKRI or eligible prize; 3-5 yrs to ILR). (2) SKILLED WORKER: Requires licensed UK sponsor, Certificate of Sponsorship (CoS), eligible SOC role, English, and meeting the general salary threshold (~£41,700 unless discounted e.g. New Entrant/PhD/health going rate). (3) HEALTH & CARE: Exempt from IHS; note strict overseas care-worker and dependant rules. (4) INNOVATOR FOUNDER: Needs approved endorsing body (innovative/viable/scalable); Tier 1 Investor is CLOSED. (5) HPI: Only top-ranked GOV.UK universities graduated within last 5 years. (6) YMS: Only eligible treaty nationalities (e.g. AU/NZ/CA/KR up to 35, JP up to 30 — NOT Russia/CIS). (7) VISITOR/ETA: US/CA/AU/NZ/JP/KR/EU typically use UK ETA; RU/UA/BY/KZ/etc. require Standard Visitor visa (no work). (8) ILR/SETTLEMENT: Cannot apply directly from abroad without completing a qualifying residence route (3-5 yrs) + Life in the UK test. Always cite exact missing items in missingFactors.";

  const deRules =
    "GERMANY IMMIGRATION ACCURACY RULES: (1) EU/EEA/SWISS: Freedom of movement — no visa/work permit needed (do not recommend Blue Card or Opportunity Card). (2) EU BLUE CARD (§18g): Concrete job offer (6+ mo) matching qualification + current annual salary threshold (~€48,300+ general or ~€43,760+ shortage/IT/recent grad; verify current year). IT specialists WITHOUT a university degree can still qualify with 3+ yrs comparable IT experience in last 7 yrs. Fast PR: 21 mo (B1 German) or 27 mo (A1). (3) CHANCENKARTE / OPPORTUNITY CARD (§20a): Job search WITHOUT a job offer (up to 1 yr, 20h/wk part-time allowed). Either full qualification recognition OR 6+ points (minimum gate: 2-yr vocational/uni degree + German A1 or English B2) + proof of funds (~€1,091/mo blocked account or Verpflichtungserklärung). (4) SKILLED WORKER (§18a/§18b): Recognized vocational/uni degree + job offer (also §19c(2) 2-yr practical experience route for non-regulated jobs). (5) AUSBILDUNG (§16a): Paid vocational training — NO university degree needed (school certificate usually enough), typically requires German B1 (sometimes A2). (6) STUDENT (§16b): Admission/Studienkolleg + blocked account (~€11,904/yr) or sponsor; 18-mo post-study job-seeker permit. (7) RECOGNITION (§16d): Partial recognition/regulated professions or Recognition Partnership with employer. (8) BUSINESS/FREELANCE (§21): Business plan & regional need (age 45+ needs pension proof) or Freiberufler client letters. (9) FAMILY: Spouse typically needs A1 German (exemptions for Blue Card/EU/US/CA/AU/NZ/JP/KR/UK). (10) VISITOR: US/CA/GB/AU/NZ/JP/KR/BR/MX/UA/GE have 90/180 visa-free entry (§41 AufenthV lets US/CA/GB/AU/NZ/JP/KR apply from inside DE); RU/BY/KZ/UZ/AM/IN/CN/PH need Schengen C visa (no work). (11) PR & CITIZENSHIP: Cannot apply from abroad without qualifying residence in DE (typically 5 yrs; PR faster for Blue Card 21-27 mo / skilled 3 yrs). (12) ASYLUM/§24: Asylum requires physical presence in DE; Ukrainians may check §24 Temporary Protection. Always cite exact missing items in missingFactors.";

  const caRules =
    "CANADA IMMIGRATION ACCURACY RULES: (1) EXPRESS ENTRY (FSW/CEC/FST): CRS job-offer points were REMOVED by IRCC in March 2025 — competitive draws now rely on age, degree, English CLB 7+, STRONG FRENCH BONUS (huge advantage in French-language category draws!), Canadian experience, and PNP (+600 CRS). (2) FSW: Requires 1+ yr continuous skilled work (TEER 0/1/2/3), CLB 7+, ECA for foreign degree, settlement funds (unless authorized work permit + offer). (3) CEC: Requires 12+ mo skilled paid Canadian experience in last 3 yrs (no settlement funds needed). (4) FST (TRADES): 2+ yrs trade experience in last 5 yrs + valid offer or Canadian certificate. (5) PNP & ATLANTIC (AIP): PNP adds +600 CRS for Express Entry-aligned streams (Quebec excluded). AIP requires designated Atlantic employer job offer. (6) QUEBEC: Completely separate from Express Entry; strong French is critical — verify current intake caps/pauses. (7) IEC (WORKING HOLIDAY): Only treaty nationalities — AU/NZ/FR/DE/GB/KR up to 35, JP up to 30 (NOT RU/UA/BY/KZ/UZ/AM/GE/IN/CN/PH/BR/US/MX). (8) STUDY PERMIT: Requires DLI Letter of Acceptance, PAL/TAL (most undergrad/college), and proof of funds (~CAD $20,635+ living costs + year-1 tuition outside Quebec). (9) PGWP: Only after completing an eligible DLI program inside Canada; language test + field-of-study rules apply for non-degree programs. (10) BUSINESS: Federal Self-Employed Persons Program is PAUSED; Start-Up Visa requires designated organization Letter of Support and faces caps. (11) VISITOR/ETA: GB/DE/FR/AU/NZ/JP/KR use eTA by air (US exempt); RU/BY/KZ/UZ/AM/GE/IN/CN/PH/UA require TRV (no work; visitor-to-work inside-Canada temporary policy ended). (12) ASYLUM: Normally filed inside Canada (note Safe Third Country Agreement with US). Always cite exact missing items in missingFactors.";

  const auRules =
    "AUSTRALIA IMMIGRATION ACCURACY RULES: (1) NATIONAL INNOVATION VISA (858, PR): Replaced Global Talent (858) in Dec 2024 — prioritize #1 for exceptional tech/research/entrepreneur/award profiles; requires EOI + invitation + qualified nominator (no job offer/points test needed; BIIP 188 business visa is CLOSED to new applicants). (2) SKILLED 189/190/491: HARD age cutoff UNDER 45; positive Skills Assessment + SkillSelect EOI + 65 pts minimum (190 adds +5 state nomination; 491 adds +15 regional). (3) SKILLS IN DEMAND (482, replaced TSS): Approved sponsor + job offer + 1 yr experience (reduced from 2 yrs Dec 2024) + salary floor (Specialist Skills ~AUD $135k+ or Core Skills ~AUD $73k–$76.5k+, verify current year); 2-yr pathway to PR 186. (4) 186 / 494: Employer-sponsored PR (186) or regional provisional (494), normally under 45. (5) STUDENT (500): CoE + Genuine Student (GS, replaced GTE) + OSHC + ~AUD $29,710/yr living funds + year-1 tuition. (6) 485 GRADUATE: Requires 2 yrs AU study; age cap tightened to <=35 (PhD/Masters Research up to 50). (7) 417/462 WORKING HOLIDAY: Strict treaty lists — 417 (GB/IE/CA/FR up to 35; DE/JP/KR up to 30); 462 (US/CN/BR/IN up to 30, ballot/rules apply). NOT RU/UA/BY/KZ/UZ/AM/GE/PH/MX. (8) VISITOR: GB/DE/FR/IE use eVisitor 651; US/CA/JP/KR use ETA 601; NZ gets SCV 444; RU/CIS/IN/CN/PH/BR/MX need Visitor 600 (no work). (9) PROTECTION 866: Requires physical presence inside AU on a valid visa. Always cite exact missing items in missingFactors.";

  const nlRules =
    "NETHERLANDS IMMIGRATION ACCURACY RULES: (1) EU/EEA/SWISS: Freedom of movement — no IND residence permit needed. (2) HIGHLY SKILLED MIGRANT (HSM / Kennismigrant): Strictly requires an IND-recognised sponsor + job offer + age-tiered gross monthly salary excluding 8% holiday allowance (~€5,688+ age 30+; ~€4,171+ under 30; ~€2,989+ reduced Orientation Year rate — verify current IND year); NO formal degree strictly required by law. (3) EU BLUE CARD (NL): Does NOT require an IND-recognised sponsor; requires degree (or 3+ yrs IT/management exp in last 7 yrs) + 6+ mo contract + salary threshold (~€5,688+ standard / ~€4,551+ recent grad). (4) ORIENTATION YEAR (Zoekjaar, 1 yr): Within 3 yrs of graduating from a Dutch university OR top-200 ranked foreign university (Masters/PhD/post-doc); full work rights + unlocks reduced HSM salary. (5) STUDENT: Admission to IND-recognised educational sponsor + proof of living funds (~€1,094+/mo + tuition). (6) STARTUP / SELF-EMPLOYED / DAFT: Startup visa requires innovative product + IND-recognised facilitator. Self-employed uses strict points test — EXCEPTION: US citizens (DAFT, €4,500 capital) and Japanese citizens (Dutch-Japanese treaty) bypass the points test! (7) FAMILY: Requires qualifying relationship + sponsor income; MVV-exempt for EU/US/CA/AU/NZ/JP/KR/UK and HSM/Blue Card families. (8) VISITOR: US/CA/GB/AU/NZ/JP/KR/BR/MX/UA/GE visa-free 90/180 (no work); RU/BY/KZ/UZ/AM/IN/CN/PH need Schengen C visa. (9) PR / NATURALISATION: Requires 5 yrs lawful residence inside NL + civic integration exam + income. (10) ASYLUM: Physically inside NL (Ter Apel); Ukrainians may check temporary protection. Always cite exact missing items in missingFactors.";

  const profileNuanceRule =
    "If user is young (18-24), studying, or lacks a bachelor's degree AND has NO major extraordinary project/achievements, actively include study/training visas (F-1 Community College / ESL + OPT, J-1 in US; Ausbildung/Studienvisum in Germany; Study Permit in Canada; Student 500 in Australia; UK Student/Graduate; NL Study), always citing mandatory proof-of-funds (I-20 / CAS 28-day funds / Sperrkonto / CAD $20,635+ / AUD $29,710+ / NL ~€1,094/mo) in missingFactors when funds are low.";

  const systemInstruction = [
    "You are a fast, concise, legally accurate visa assistant inside Esurpys.",
    `Respond strictly in ${lang === "ru" ? "Russian" : "English"}.`,
    "Keep every field crisp so JSON returns within timeout.",
    coverageRule,
    questionCountRule,
    usRules,
    ukRules,
    deRules,
    caRules,
    auRules,
    nlRules,
    profileNuanceRule,
    "Never guarantee approval. Keep financialOverview to 1 brief sentence on proof-of-funds/fees.",
  ].join(" ");

  const promptPayload = {
    mode,
    round,
    target: { countryCode, countryName },
    userNote: userNote || undefined,
    answers,
    matches: routesSummary,
    followUps: followUpAnswers,
  };

  try {
    const response = await withTimeout(
      ai.models.generateContent({
        model: modelName,
        contents: `Analyze:\n${JSON.stringify(promptPayload)}`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: RESPONSE_SCHEMA,
          ...(modelName === "gemini-4-hydrogen"
            ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
            : {}),
        },
      }),
      SINGLE_CALL_TIMEOUT_MS
    );

    const rawText = (response.text ?? "").trim();
    if (!rawText) {
      throw new Error("502 Empty response from AI.");
    }

    const parsed = parseAiJson(rawText);
    return NextResponse.json(parsed);
  } catch (err: unknown) {
    const rawMessage =
      err instanceof Error ? err.message : "Failed to generate AI advice.";
    console.error(`[ai-advisor] ${modelName} failed:`, rawMessage);
    const formatted = formatFriendlyError(rawMessage, lang);
    return NextResponse.json(
      {
        error: formatted.message,
        retryable: formatted.retryable,
        model: modelName,
        statusCode: formatted.status,
      },
      { status: formatted.status }
    );
  }
}