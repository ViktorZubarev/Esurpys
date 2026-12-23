export type WorldProfileAnswers = Record<string, string>;

const STORAGE_KEY = "esurpys-world-profile-v1";

export function saveWorldProfile(answers: WorldProfileAnswers): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function loadWorldProfile(): WorldProfileAnswers {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const clean: WorldProfileAnswers = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === "string" && v.trim()) {
        clean[k] = v;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function clearWorldProfile(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

const CITIZENSHIP_WORLD_TO_COUNTRY: Record<string, string> = {
  russia: "ru",
  ukraine: "ua",
  belarus: "by",
  kazakhstan: "kz",
  uzbekistan: "uz",
  armenia: "am",
  georgia: "ge",
  canada: "ca",
  us: "us",
  uk: "gb",
  germany: "de",
  france: "fr",
  australia: "au",
  "new-zealand": "nz",
  poland: "eu",
  netherlands: "eu",
  latvia: "eu",
  lithuania: "eu",
  estonia: "eu",
  eu: "eu",
  other: "other",
};

export function mapWorldToCountryAnswers(
  countryId: string,
  world: WorldProfileAnswers
): Record<string, string> {
  const mapped: Record<string, string> = {};

  if (world.citizenship && CITIZENSHIP_WORLD_TO_COUNTRY[world.citizenship]) {
    mapped.citizenship = CITIZENSHIP_WORLD_TO_COUNTRY[world.citizenship];
  }

  if (world.age) {
    if (countryId === "us") {
      if (world.age === "18-29") mapped.age = "18-24";
      else if (world.age === "30-35") mapped.age = "25-34";
      else if (world.age === "36-44") mapped.age = "35-44";
      else if (world.age === "45plus") mapped.age = "45-54";
      else mapped.age = world.age;
    } else if (countryId === "uk") {
      if (world.age === "18-29") mapped.age = "18-25";
      else if (world.age === "30-35") mapped.age = "31-35";
      else if (world.age === "36-44") mapped.age = "36-49";
      else if (world.age === "45plus") mapped.age = "50plus";
      else mapped.age = world.age;
    } else if (countryId === "de" || countryId === "nl") {
      if (world.age === "30-35") mapped.age = "30-34";
      else if (world.age === "36-44") mapped.age = "35-44";
      else mapped.age = world.age;
    } else if (countryId === "ca") {
      if (world.age === "18-29") mapped.age = "18to29";
      else if (world.age === "30-35") mapped.age = "30to35";
      else if (world.age === "36-44") mapped.age = "36to44";
      else mapped.age = world.age;
    } else if (countryId === "au") {
      if (world.age === "18-29") mapped.age = "18-25";
      else if (world.age === "30-35") mapped.age = "31-35";
      else mapped.age = world.age;
    } else {
      mapped.age = world.age;
    }
  }

  if (world.goal) {
    if (world.goal === "permanent") {
      mapped.goal =
        countryId === "de" || countryId === "ca" ? "permanent" : "settle";
    } else if (world.goal === "temporary") {
      mapped.goal = "visit";
    } else {
      mapped.goal = world.goal;
    }
  }

  if (world.language) {
    if (countryId === "uk") {
      if (world.language === "advanced") mapped.english = "good";
      else mapped.english = world.language;
    } else if (countryId === "de") {
      if (world.language === "advanced") mapped.english = "c1";
      else if (world.language === "intermediate") mapped.english = "b1";
      else mapped.english = world.language;
    } else if (countryId === "ca") {
      if (world.language === "advanced") mapped.english = "fluent";
      else if (world.language === "none") mapped.english = "basic";
      else mapped.english = world.language;
    } else if (countryId === "au") {
      if (world.language === "advanced") mapped.english = "superior";
      else if (world.language === "intermediate") mapped.english = "competent";
      else mapped.english = world.language;
    } else if (countryId === "nl") {
      if (world.language === "advanced") mapped.english = "fluent";
      else if (world.language === "none") mapped.english = "basic";
      else mapped.english = world.language;
    } else {
      mapped.english = world.language;
    }
  }

  if (countryId === "de" && world.german) {
    mapped.german = world.german;
  }
  if (countryId === "ca" && world.french) {
    mapped.french = world.french;
  }
  if (countryId === "nl" && world.dutch) {
    mapped.dutch = world.dutch;
  }

  if (world.education) {
    if (countryId === "ca") {
      if (world.education === "school" || world.education === "none") {
        mapped.education = "secondary";
      } else if (world.education === "vocational") {
        mapped.education = "college";
      } else {
        mapped.education = world.education;
      }
    } else if (countryId === "nl" && world.education === "school") {
      mapped.education = "none";
    } else {
      mapped.education = world.education;
    }
  }

  if (world.job === "offer") mapped.jobOffer = "yes";
  else if (world.job === "none" || world.job === "unskilled") {
    mapped.jobOffer = "no";
  }

  if (world.occupation) {
    if (countryId === "uk" || countryId === "au") {
      if (world.occupation === "arts") mapped.occupation = "creative";
      else if (world.occupation === "business") mapped.occupation = "finance";
      else if (world.occupation === "engineering") mapped.occupation = "it";
      else mapped.occupation = world.occupation;
    } else if (countryId === "nl") {
      if (world.occupation === "arts") mapped.occupation = "creative";
      else if (world.occupation === "business") mapped.occupation = "finance";
      else mapped.occupation = world.occupation;
    } else if (countryId === "de") {
      mapped.profession =
        world.occupation === "arts" ? "other" : world.occupation;
    } else {
      mapped.occupation = world.occupation;
    }
  }

  if (world.talent) {
    if (countryId === "uk" || countryId === "nl") {
      if (world.talent === "international" || world.talent === "strong") {
        mapped.talent = "yes";
      } else {
        mapped.talent = world.talent;
      }
    } else if (countryId === "au") {
      if (world.talent === "strong") mapped.talent = "international";
      else mapped.talent = world.talent;
    } else {
      mapped.talent = world.talent;
    }
  }

  if (
    (countryId === "us" || countryId === "uk" || countryId === "au") &&
    world.talent &&
    ["international", "strong", "research"].includes(world.talent) &&
    world.job !== "offer" &&
    (!world.goal || world.goal === "work" || world.goal === "permanent")
  ) {
    mapped.goal = "talent";
  }

  if (world.experience) {
    if (countryId === "nl") {
      mapped.experience = world.experience;
    } else if (countryId === "ca") {
      if (world.experience === "none") mapped.workExperience = "none";
      else if (world.experience === "under2") mapped.workExperience = "under1";
      else if (world.experience === "2-5") mapped.workExperience = "1to2";
      else if (world.experience === "5plus") mapped.workExperience = "3plus";
    } else if (countryId === "au") {
      if (world.experience === "none") mapped.workExperience = "none";
      else if (world.experience === "under2") mapped.workExperience = "under1";
      else if (world.experience === "2-5") mapped.workExperience = "3-5";
      else if (world.experience === "5plus") mapped.workExperience = "5plus";
    } else if (world.experience === "none" || world.experience === "under2") {
      mapped.workExperience =
        world.experience === "none"
          ? countryId === "uk" || countryId === "de"
            ? "none"
            : "0"
          : "under2";
    } else if (world.experience === "2-5" || world.experience === "5plus") {
      mapped.workExperience = world.experience;
    }
  }

  if (world.funds === "high" || world.funds === "medium") mapped.funds = "yes";
  else if (world.funds === "sponsor") mapped.funds = "sponsor";
  else if (world.funds === "low") mapped.funds = "no";

  if (world.immigrationHistory) {
    if (world.immigrationHistory === "criminal") {
      mapped.immigrationHistory =
        countryId === "de"
          ? "violation"
          : countryId === "au"
          ? "cancellation"
          : countryId === "nl"
          ? "unknown"
          : "other";
    } else if (world.immigrationHistory === "violation" && countryId === "ca") {
      mapped.immigrationHistory = "other";
    } else if (world.immigrationHistory === "violation" && countryId === "au") {
      mapped.immigrationHistory = "cancellation";
    } else if (world.immigrationHistory === "violation" && countryId === "nl") {
      mapped.immigrationHistory = "unknown";
    } else if (world.immigrationHistory === "none" && countryId === "de") {
      mapped.immigrationHistory = "no";
    } else if (world.immigrationHistory !== "prefer_not") {
      mapped.immigrationHistory = world.immigrationHistory;
    }
  }

  return mapped;
}

export function extractWorldAnswersFromNote(note: string): WorldProfileAnswers {
  const text = note.toLowerCase();
  const parsed: WorldProfileAnswers = {};

  if (/\bрф\b|росси|russia|паспорт рф/.test(text)) parsed.citizenship = "russia";
  else if (/украин|ukrain/.test(text)) parsed.citizenship = "ukraine";
  else if (/беларус|belarus/.test(text)) parsed.citizenship = "belarus";
  else if (/казахстан|kazakh/.test(text)) parsed.citizenship = "kazakhstan";
  else if (/узбекистан|uzbek/.test(text)) parsed.citizenship = "uzbekistan";
  else if (/армени|armenia/.test(text)) parsed.citizenship = "armenia";
  else if (/грузи|georgia/.test(text)) parsed.citizenship = "georgia";
  else if (/граждан\w*\s+германи|паспорт\s+германи|german\s+(?:citizen|passport)/.test(text)) {
    parsed.citizenship = "germany";
  } else if (/\bес\b|евросоюз|\beu\b/.test(text)) parsed.citizenship = "eu";
  else if (/\bсша\b|\busa\b|америк/.test(text)) parsed.citizenship = "us";
  else if (/канад|canada/.test(text)) parsed.citizenship = "canada";
  else if (/австрал|australia/.test(text)) parsed.citizenship = "australia";

  const ageMatch = text.match(/\b(1[6-9]|[2-6][0-9])\s*(?:лет|года|год|yo|y\.o\.|years?)?\b/);
  if (ageMatch) {
    const age = Number(ageMatch[1]);
    if (age < 18) parsed.age = "under18";
    else if (age < 30) parsed.age = "18-29";
    else if (age <= 35) parsed.age = "30-35";
    else if (age <= 44) parsed.age = "36-44";
    else parsed.age = "45plus";
  }

  if (/мало денег|мало дененг|без денег|нет денег|ограничен|небольш.*бюджет|малый бюджет|low budget|limited|no money/.test(text)) {
    parsed.funds = "low";
  } else if (/спонсор|sponsor|оплатит/.test(text)) {
    parsed.funds = "sponsor";
  } else if (/много денег|больш.*бюджет|high savings|инвестиц/.test(text)) {
    parsed.funds = "high";
  } else if (/средн.*бюджет|умерен|moderate/.test(text)) {
    parsed.funds = "medium";
  }

  if (
    /o-?1|eb-?1|niw|global\s*talent|глобал\s*талант|national\s*innovation|международн.*наград|миллион.*пользовател|forbes|techcrunch|y combinator|международн.*признан/.test(
      text
    )
  ) {
    parsed.talent = "international";
  } else if (
    /больш\w*\s+проект|крупн\w*\s+проект|свой\s+проект|собственн\w*\s+проект|пользовател|аудитор|трафик|скачиван|выручк|стартап|опенсорс|open[- ]?source|github|наград|приз[её]р|победител|хакатон|публикац|сми|major project|active users|traction|startup|award/.test(
      text
    )
  ) {
    parsed.talent = "strong";
  } else if (/научн|исследован|патент|research|phd/.test(text)) {
    parsed.talent = "research";
  }

  const wantsStudy =
    /f-?1|учусь|уч[её]б|студент|вуз|универ|магистрат|бакалавриат|ausbildung|аусбильдунг|study|student/.test(
      text
    );
  if (wantsStudy) {
    parsed.goal = "study";
    parsed.study = "yes";
  } else if (/семь|жен|муж|брак|партн[её]р|spouse|partner|family/.test(text)) {
    parsed.goal = "family";
  } else if (/бизнес|инвест|entrepreneur|business|daft/.test(text)) {
    parsed.goal = "business";
    parsed.job = "business";
  } else if (/туризм|временно|поездка|visit|temporary/.test(text)) {
    parsed.goal = "temporary";
  } else if (text.trim().length > 0) {
    parsed.goal = "work";
    if (parsed.age === "18-29" && !parsed.talent) parsed.study = "maybe";
  }

  if (/оффер|offer|приглашение на работу/.test(text)) {
    parsed.job = "offer";
  } else if (/программист|разработ|айти|\bit\b|software|developer|engineer|дизайнер|аналитик|врач|инженер/.test(text)) {
    parsed.job = "skilled";
    if (/программист|разработ|айти|\bit\b|software|developer/.test(text)) {
      parsed.occupation = "it";
    } else if (/инженер|engineer/.test(text)) {
      parsed.occupation = "engineering";
    } else if (/врач|медик|doctor|health/.test(text)) {
      parsed.occupation = "health";
    } else if (/дизайнер|художник|музык|артист|дизайн|design|art/.test(text)) {
      parsed.occupation = "arts";
    }
  } else if (/удален|удалён|фриланс|remote|freelance/.test(text)) {
    parsed.job = "remote";
  }

  if (/без диплома|нет высшего|незаконч|школа|учусь/.test(text)) {
    parsed.education = "school";
  } else if (/магистр|master/.test(text)) {
    parsed.education = "master";
  } else if (/бакалавр|высшее|bachelor/.test(text)) {
    parsed.education = "bachelor";
  } else if (/колледж|техникум|средне-спец|vocational/.test(text)) {
    parsed.education = "vocational";
  }

  if (/без опыта|нет опыта|no experience|junior|джун/.test(text)) {
    parsed.experience = "none";
  } else if (/\b[5-9]\s*(?:лет|года|years)|\b1[0-9]\s*(?:лет|years)/.test(text)) {
    parsed.experience = "5plus";
  } else if (/\b[2-4]\s*(?:года|лет|years)/.test(text)) {
    parsed.experience = "2-5";
  } else if (/\b1\s*(?:год|year)|менее\s*2/.test(text)) {
    parsed.experience = "under2";
  }

  const deMatch = text.match(
    /(?:немецк\w*|deutsch|german)\s*(?:язык\w*)?\s*[-:]?\s*(c[12]|b2|b1|a2|a1|нет|none)/
  );
  if (deMatch) {
    const lvl = deMatch[1];
    if (lvl === "c1" || lvl === "c2") parsed.german = "c1";
    else if (lvl === "нет" || lvl === "none") parsed.german = "none";
    else parsed.german = lvl;
  } else if (/без немецк\w*|нет немецк\w*|немецк\w*\s+нулев/.test(text)) {
    parsed.german = "none";
  }

  const frMatch = text.match(
    /(?:француз\w*|french|français)\s*(?:язык\w*)?\s*[-:]?\s*(c[12]|b2|b1|a2|a1|свободн|средн|нет|none|fluent|intermediate|basic)/
  );
  if (frMatch) {
    const lvl = frMatch[1];
    if (["c1", "c2", "b2", "свободн", "fluent"].includes(lvl)) {
      parsed.french = "fluent";
    } else if (["b1", "средн", "intermediate"].includes(lvl)) {
      parsed.french = "intermediate";
    } else if (["a1", "a2", "basic"].includes(lvl)) {
      parsed.french = "basic";
    } else {
      parsed.french = "none";
    }
  } else if (/tef|tcf/.test(text)) {
    parsed.french = "test";
  }

  const nlMatch = text.match(
    /(?:нидерланд\w*|голланд\w*|dutch|nederlands)\s*(?:язык\w*)?\s*[-:]?\s*(c[12]|b2|b1|a2|a1|свободн|средн|нет|none|fluent|intermediate|basic)/
  );
  if (nlMatch) {
    const lvl = nlMatch[1];
    if (["c1", "c2", "b2", "свободн", "fluent"].includes(lvl)) {
      parsed.dutch = "fluent";
    } else if (["b1", "средн", "intermediate"].includes(lvl)) {
      parsed.dutch = "intermediate";
    } else if (["a1", "a2", "basic"].includes(lvl)) {
      parsed.dutch = "basic";
    } else {
      parsed.dutch = "none";
    }
  }

  if (/свободн|fluent|native|\bc1\b|\bc2\b/.test(text)) {
    parsed.language = "advanced";
  } else if (/средн|\bb1\b|\bb2\b|intermediate/.test(text)) {
    parsed.language = "intermediate";
  } else if (/начальн|базов|\ba1\b|\ba2\b|плох.*англ|не знаю яз/.test(text)) {
    parsed.language = "basic";
  }

  return parsed;
}