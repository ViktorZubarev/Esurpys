"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import EsurpysNavigation from "@/shared/EsurpysNavigation";
import { useLanguage } from "@/shared/LanguageProvider";
import VisaAiAdvisor from "@/components/VisaAiAdvisor";
import ShareResultsBar from "@/components/ShareResultsBar";
import {
  clearWorldProfile,
  extractWorldAnswersFromNote,
  loadWorldProfile,
  saveWorldProfile,
} from "@/lib/shared-profile";

type Answer = string;

type Option = {
  value: string;
  label: string;
  labelRu: string;
};

type Question = {
  id: string;
  label: string;
  labelRu: string;
  options: Option[];
};

type Country = {
  id: string;
  name: string;
  flag: string;
  region: string;
  regionRu: string;
  description: string;
  descriptionRu: string;
  website: string;
  quizHref?: string;
  pathways: string[];
  pathwaysRu: string[];
  requirements: Partial<Record<string, string[]>>;
};

type Assessment = {
  country: Country;
  score: number;
  matched: string[];
  concerns: string[];
  missing: string[];
  citizenshipNote?: string;
  highlights: string[];
  warnings: string[];
};

const EU_EEA_CITIZENSHIPS = new Set([
  "latvia",
  "lithuania",
  "estonia",
  "poland",
  "netherlands",
  "germany",
  "france",
  "eu",
]);

const EU_DESTINATIONS = new Set(["germany", "netherlands", "ireland"]);

const QUESTIONS: Question[] = [
  {
    id: "citizenship",
    label: "What is your citizenship?",
    labelRu: "Какое у вас гражданство?",
    options: [
      { value: "russia", label: "Russia", labelRu: "Россия" },
      { value: "ukraine", label: "Ukraine", labelRu: "Украина" },
      { value: "belarus", label: "Belarus", labelRu: "Беларусь" },
      { value: "kazakhstan", label: "Kazakhstan", labelRu: "Казахстан" },
      { value: "uzbekistan", label: "Uzbekistan", labelRu: "Узбекистан" },
      { value: "armenia", label: "Armenia", labelRu: "Армения" },
      { value: "azerbaijan", label: "Azerbaijan", labelRu: "Азербайджан" },
      { value: "georgia", label: "Georgia", labelRu: "Грузия" },
      { value: "moldova", label: "Moldova", labelRu: "Молдова" },
      { value: "kyrgyzstan", label: "Kyrgyzstan", labelRu: "Кыргызстан" },
      { value: "tajikistan", label: "Tajikistan", labelRu: "Таджикистан" },
      { value: "turkmenistan", label: "Turkmenistan", labelRu: "Туркменистан" },
      { value: "latvia", label: "Latvia", labelRu: "Латвия" },
      { value: "lithuania", label: "Lithuania", labelRu: "Литва" },
      { value: "estonia", label: "Estonia", labelRu: "Эстония" },
      { value: "poland", label: "Poland", labelRu: "Польша" },
      { value: "netherlands", label: "Netherlands", labelRu: "Нидерланды" },
      { value: "germany", label: "Germany", labelRu: "Германия" },
      { value: "france", label: "France", labelRu: "Франция" },
      { value: "eu", label: "Other EU / EEA country", labelRu: "Другая страна ЕС / ЕЭЗ" },
      { value: "uk", label: "United Kingdom", labelRu: "Великобритания" },
      { value: "us", label: "United States", labelRu: "США" },
      { value: "canada", label: "Canada", labelRu: "Канада" },
      { value: "australia", label: "Australia", labelRu: "Австралия" },
      { value: "new-zealand", label: "New Zealand", labelRu: "Новая Зеландия" },
      { value: "other", label: "Other country", labelRu: "Другая страна" },
    ],
  },
  {
    id: "age",
    label: "How old are you?",
    labelRu: "Сколько вам лет?",
    options: [
      { value: "under18", label: "Under 18", labelRu: "Меньше 18 лет" },
      { value: "18-29", label: "18–29", labelRu: "18–29 лет" },
      { value: "30-35", label: "30–35", labelRu: "30–35 лет" },
      { value: "36-44", label: "36–44", labelRu: "36–44 года" },
      { value: "45plus", label: "45+", labelRu: "45 лет и старше" },
    ],
  },
  {
    id: "residenceCountry",
    label: "Where do you currently live?",
    labelRu: "В какой стране вы сейчас живёте?",
    options: [
      { value: "russia", label: "Russia", labelRu: "Россия" },
      { value: "ukraine", label: "Ukraine", labelRu: "Украина" },
      { value: "belarus", label: "Belarus", labelRu: "Беларусь" },
      { value: "kazakhstan", label: "Kazakhstan", labelRu: "Казахстан" },
      { value: "uzbekistan", label: "Uzbekistan", labelRu: "Узбекистан" },
      { value: "armenia", label: "Armenia", labelRu: "Армения" },
      { value: "georgia", label: "Georgia", labelRu: "Грузия" },
      { value: "eu", label: "EU / EEA country", labelRu: "Страна ЕС / ЕЭЗ" },
      { value: "uk", label: "United Kingdom", labelRu: "Великобритания" },
      { value: "us", label: "United States", labelRu: "США" },
      { value: "canada", label: "Canada", labelRu: "Канада" },
      { value: "australia", label: "Australia", labelRu: "Австралия" },
      { value: "other", label: "Other country", labelRu: "Другая страна" },
    ],
  },
  {
    id: "immigrationHistory",
    label: "Have you had immigration or visa problems?",
    labelRu: "Были ли у вас проблемы с визами или миграционными правилами?",
    options: [
      { value: "none", label: "No previous problems", labelRu: "Нет, проблем не было" },
      { value: "refusal", label: "Visa refusal", labelRu: "Был отказ в визе" },
      { value: "overstay", label: "Overstay or status violation", labelRu: "Нарушение срока пребывания или статуса" },
      { value: "criminal", label: "Criminal or serious legal issue", labelRu: "Судимость или серьёзная юридическая проблема" },
      { value: "prefer_not", label: "Prefer not to say", labelRu: "Не хочу отвечать" },
    ],
  },
  {
    id: "goal",
    label: "What is your main goal?",
    labelRu: "Какова ваша главная цель переезда?",
    options: [
      { value: "work", label: "Work", labelRu: "Работа" },
      { value: "study", label: "Study", labelRu: "Учёба" },
      { value: "business", label: "Business / investment", labelRu: "Бизнес или инвестиции" },
      { value: "family", label: "Join family / partner", labelRu: "Воссоединение с семьёй или партнёром" },
      { value: "permanent", label: "Permanent residence", labelRu: "Постоянное проживание" },
      { value: "temporary", label: "Temporary stay", labelRu: "Временное пребывание" },
    ],
  },
  {
    id: "job",
    label: "What is your professional situation?",
    labelRu: "Какая у вас профессиональная ситуация?",
    options: [
      { value: "offer", label: "I have a job offer", labelRu: "У меня есть предложение о работе" },
      { value: "skilled", label: "Skilled professional, no offer yet", labelRu: "Квалифицированный специалист, предложения пока нет" },
      { value: "remote", label: "Remote worker / freelancer", labelRu: "Удалённый сотрудник или фрилансер" },
      { value: "business", label: "Business owner / entrepreneur", labelRu: "Предприниматель или владелец бизнеса" },
      { value: "unskilled", label: "Entry-level / other work", labelRu: "Начальная квалификация или другая работа" },
      { value: "none", label: "Not currently working", labelRu: "Сейчас не работаю" },
    ],
  },
  {
    id: "education",
    label: "What is your highest education level?",
    labelRu: "Какое у вас образование?",
    options: [
      { value: "school", label: "Secondary school", labelRu: "Среднее образование" },
      { value: "vocational", label: "Vocational / professional training", labelRu: "Среднее специальное или профессиональное" },
      { value: "bachelor", label: "Bachelor's degree", labelRu: "Степень бакалавра" },
      { value: "master", label: "Master's degree", labelRu: "Степень магистра" },
      { value: "phd", label: "Doctorate", labelRu: "Докторская степень" },
    ],
  },
  {
    id: "language",
    label: "What is your language level?",
    labelRu: "Какой у вас уровень языка страны или английского?",
    options: [
      { value: "none", label: "Beginner / no test", labelRu: "Начальный уровень, экзамен не сдавал(а)" },
      { value: "basic", label: "Basic", labelRu: "Базовый" },
      { value: "intermediate", label: "Intermediate", labelRu: "Средний" },
      { value: "advanced", label: "Advanced", labelRu: "Продвинутый" },
      { value: "native", label: "Native / near-native", labelRu: "Родной или почти свободный" },
    ],
  },
  {
    id: "funds",
    label: "How much money can you access for relocation?",
    labelRu: "Какие средства доступны вам для переезда?",
    options: [
      { value: "low", label: "Limited savings", labelRu: "Небольшие накопления" },
      { value: "medium", label: "Moderate savings", labelRu: "Средние накопления" },
      { value: "high", label: "Substantial savings", labelRu: "Значительные накопления" },
      { value: "sponsor", label: "Employer / family sponsor", labelRu: "Финансовая поддержка работодателя или семьи" },
      { value: "unknown", label: "Not sure yet", labelRu: "Пока не знаю" },
    ],
  },
  {
    id: "study",
    label: "Would you consider studying abroad as an immigration pathway?",
    labelRu: "Рассматриваете ли вы учёбу за границей как вариант переезда?",
    options: [
      { value: "yes", label: "Yes", labelRu: "Да" },
      { value: "maybe", label: "Maybe", labelRu: "Возможно" },
      { value: "no", label: "No", labelRu: "Нет" },
    ],
  },
  {
    id: "family",
    label: "Do you have a qualifying close family member abroad?",
    labelRu: "Есть ли у вас близкий родственник или партнёр за границей?",
    options: [
      { value: "yes", label: "Yes, close relative", labelRu: "Да, есть близкий родственник" },
      { value: "partner", label: "Spouse / partner abroad", labelRu: "Супруг, супруга или партнёр за границей" },
      { value: "no", label: "No", labelRu: "Нет" },
      { value: "unknown", label: "Not sure if eligible", labelRu: "Не знаю, подходит ли мой случай" },
    ],
  },
  {
    id: "experience",
    label: "How much relevant work experience do you have?",
    labelRu: "Сколько у вас опыта работы по специальности?",
    options: [
      { value: "none", label: "None yet", labelRu: "Пока нет опыта" },
      { value: "under2", label: "Less than 2 years", labelRu: "Меньше 2 лет" },
      { value: "2-5", label: "2–5 years", labelRu: "2–5 лет" },
      { value: "5plus", label: "5+ years", labelRu: "5 лет и больше" },
    ],
  },
  {
    id: "duration",
    label: "How long do you want to stay?",
    labelRu: "На какой срок вы хотите переехать?",
    options: [
      { value: "temporary", label: "A few months", labelRu: "На несколько месяцев" },
      { value: "years", label: "Several years", labelRu: "На несколько лет" },
      { value: "permanent", label: "Permanently", labelRu: "На постоянное проживание" },
      { value: "unsure", label: "Not sure yet", labelRu: "Пока не решил(а)" },
    ],
  },
  {
    id: "talent",
    label: "Do you have major projects, startup traction, awards, or research?",
    labelRu: "Есть ли у вас крупный проект, стартап, награды или научные достижения?",
    options: [
      { value: "international", label: "International recognition, major awards, or press", labelRu: "Международное признание, крупные награды или СМИ" },
      { value: "strong", label: "Strong project / startup / active users / open-source", labelRu: "Крупный свой проект, стартап, пользователи или open-source" },
      { value: "research", label: "Scientific research, publications, or PhD", labelRu: "Научные публикации, исследования или PhD" },
      { value: "no", label: "No extraordinary achievements yet", labelRu: "Пока нет" },
    ],
  },
  {
    id: "french",
    label: "What is your French level? (important for Canada / Quebec)",
    labelRu: "Какой у вас уровень французского? (важно для Канады / Квебека)",
    options: [
      { value: "none", label: "None", labelRu: "Нет" },
      { value: "basic", label: "Basic (A1–A2)", labelRu: "Базовый (A1–A2)" },
      { value: "intermediate", label: "Intermediate (B1)", labelRu: "Средний (B1)" },
      { value: "fluent", label: "Upper-intermediate / Fluent (B2–C2)", labelRu: "Уверенный / свободный (B2–C2)" },
    ],
  },
  {
    id: "german",
    label: "What is your German level? (important for Germany)",
    labelRu: "Какой у вас уровень немецкого? (важно для Германии)",
    options: [
      { value: "none", label: "None", labelRu: "Нет" },
      { value: "a1", label: "A1", labelRu: "A1" },
      { value: "a2", label: "A2", labelRu: "A2" },
      { value: "b1", label: "B1", labelRu: "B1" },
      { value: "b2", label: "B2", labelRu: "B2" },
      { value: "c1", label: "C1+", labelRu: "C1+" },
    ],
  },
];

const COUNTRIES: Country[] = [
  {
    id: "canada",
    name: "Canada",
    flag: "🇨🇦",
    region: "North America",
    regionRu: "Северная Америка",
    description: "Skilled-worker, provincial, study and family immigration routes.",
    descriptionRu: "Иммиграция квалифицированных специалистов, провинциальные программы, учёба и воссоединение семьи.",
    website: "https://www.canada.ca/en/immigration-refugees-citizenship.html",
    quizHref: "/ca",
    pathways: [
      "Express Entry and eligible economic programs",
      "Provincial nominee programs",
      "Study permits and eligible post-study routes",
      "Family sponsorship where eligible",
    ],
    pathwaysRu: [
      "Express Entry и подходящие экономические программы",
      "Провинциальные иммиграционные программы",
      "Разрешение на учёбу и доступные варианты после неё",
      "Семейное спонсорство при соблюдении требований",
    ],
    requirements: {
      goal: ["work", "study", "family", "permanent", "business"],
      age: ["18-29", "30-35", "36-44"],
      job: ["offer", "skilled", "business"],
      education: ["vocational", "bachelor", "master", "phd"],
      language: ["intermediate", "advanced", "native"],
      funds: ["medium", "high", "sponsor"],
      study: ["yes", "maybe"],
      family: ["yes", "partner"],
      experience: ["2-5", "5plus"],
      duration: ["years", "permanent"],
    },
  },
  {
    id: "germany",
    name: "Germany",
    flag: "🇩🇪",
    region: "Europe",
    regionRu: "Европа",
    description: "Employment, EU Blue Card, Opportunity Card, vocational training, study and family routes.",
    descriptionRu: "Работа, Голубая карта ЕС, Карта возможностей, профессиональное обучение, учёба и воссоединение семьи.",
    website: "https://www.make-it-in-germany.com/en/",
    quizHref: "/de",
    pathways: [
      "EU Blue Card if salary and qualification criteria are met",
      "Skilled-worker residence permits",
      "Opportunity Card (Chancenkarte) for job search",
      "Study, Ausbildung and family routes",
    ],
    pathwaysRu: [
      "Голубая карта ЕС при выполнении требований к зарплате и квалификации",
      "ВНЖ для квалифицированных специалистов",
      "Карта возможностей для поиска работы",
      "Учёба, Ausbildung и семейные программы",
    ],
    requirements: {
      goal: ["work", "study", "family", "permanent", "business"],
      age: ["18-29", "30-35", "36-44", "45plus"],
      job: ["offer", "skilled", "business", "remote"],
      education: ["vocational", "bachelor", "master", "phd"],
      language: ["basic", "intermediate", "advanced", "native"],
      funds: ["medium", "high", "sponsor"],
      study: ["yes", "maybe"],
      family: ["yes", "partner"],
      experience: ["under2", "2-5", "5plus"],
      duration: ["years", "permanent", "temporary"],
    },
  },
  {
    id: "netherlands",
    name: "Netherlands",
    flag: "🇳🇱",
    region: "Europe",
    regionRu: "Европа",
    description: "Highly skilled migrant, EU Blue Card, startup, study and family routes.",
    descriptionRu: "ВНЖ для высококвалифицированных мигрантов (HSM), Голубая карта ЕС, стартап-виза, учёба и семья.",
    website: "https://ind.nl/en",
    quizHref: "/nl",
    pathways: [
      "Highly Skilled Migrant route with a recognised sponsor",
      "EU Blue Card where criteria are met",
      "Orientation Year / Startup visa",
      "Partner and family residence",
    ],
    pathwaysRu: [
      "ВНЖ высококвалифицированного мигранта через признанного спонсора",
      "Голубая карта ЕС при соблюдении требований",
      "Orientation Year или стартап-виза",
      "ВНЖ для партнёров и членов семьи",
    ],
    requirements: {
      goal: ["work", "study", "family", "permanent", "business"],
      age: ["18-29", "30-35", "36-44", "45plus"],
      job: ["offer", "skilled", "business"],
      education: ["bachelor", "master", "phd"],
      language: ["basic", "intermediate", "advanced", "native"],
      funds: ["medium", "high", "sponsor"],
      study: ["yes", "maybe"],
      family: ["yes", "partner"],
      experience: ["2-5", "5plus"],
      duration: ["years", "permanent"],
    },
  },
  {
    id: "uk",
    name: "United Kingdom",
    flag: "🇬🇧",
    region: "Europe",
    regionRu: "Европа",
    description: "Skilled Worker, Global Talent, Innovator Founder, study and family routes.",
    descriptionRu: "Виза Skilled Worker, Global Talent, Innovator Founder, учебные и семейные маршруты.",
    website: "https://www.gov.uk/government/organisations/uk-visas-and-immigration",
    quizHref: "/uk",
    pathways: [
      "Skilled Worker visa with a licensed UK sponsor",
      "Global Talent / High Potential Individual",
      "Student visa and Graduate route",
      "Family visas where criteria are met",
    ],
    pathwaysRu: [
      "Виза квалифицированного работника при наличии спонсора",
      "Global Talent и High Potential Individual",
      "Студенческая виза и Graduate route",
      "Семейные визы при соблюдении требований",
    ],
    requirements: {
      goal: ["work", "study", "family", "permanent", "business"],
      age: ["18-29", "30-35", "36-44", "45plus"],
      job: ["offer", "skilled", "business"],
      education: ["vocational", "bachelor", "master", "phd"],
      language: ["intermediate", "advanced", "native"],
      funds: ["medium", "high", "sponsor"],
      study: ["yes", "maybe"],
      family: ["yes", "partner"],
      experience: ["2-5", "5plus"],
      duration: ["years", "permanent"],
    },
  },
  {
    id: "australia",
    name: "Australia",
    flag: "🇦🇺",
    region: "Oceania",
    regionRu: "Океания",
    description: "Skilled migration (189/190/491), employer sponsorship (482), study and partner visas.",
    descriptionRu: "Балльная иммиграция (189/190/491), спонсорство работодателя (482), учёба и визы партнёров.",
    website: "https://immi.homeaffairs.gov.au/",
    quizHref: "/au",
    pathways: [
      "Points-tested skilled migration (189/190/491, under age 45)",
      "Employer-sponsored visas (Subclass 482 / 186)",
      "Student visas and Post-Study Work options",
      "Family and partner visas",
    ],
    pathwaysRu: [
      "Балльные программы 189/190/491 (возраст до 45 лет)",
      "Рабочие визы через спонсора (482 / 186)",
      "Студенческие визы и варианты после выпуска",
      "Семейные визы и визы партнёров",
    ],
    requirements: {
      goal: ["work", "study", "family", "permanent"],
      age: ["18-29", "30-35", "36-44"],
      job: ["offer", "skilled"],
      education: ["vocational", "bachelor", "master", "phd"],
      language: ["intermediate", "advanced", "native"],
      funds: ["medium", "high", "sponsor"],
      study: ["yes", "maybe"],
      family: ["yes", "partner"],
      experience: ["2-5", "5plus"],
      duration: ["years", "permanent"],
    },
  },
  {
    id: "usa",
    name: "United States",
    flag: "🇺🇸",
    region: "North America",
    regionRu: "Северная Америка",
    description: "H-1B, O-1, EB-2 NIW, E-2 treaty investor, study and family immigration categories.",
    descriptionRu: "Категории H-1B, O-1, EB-2 NIW, E-2, учебные визы и семейная иммиграция.",
    website: "https://www.uscis.gov/",
    quizHref: "/us",
    pathways: [
      "F-1 student visas (Community College, ESL language schools, universities) with OPT",
      "J-1 exchange, internship and trainee categories",
      "Employer-sponsored categories (H-1B, L-1) or O-1 / EB-2 NIW",
      "Family-based immigration or E-2 / EB-5 business routes",
    ],
    pathwaysRu: [
      "Студенческая виза F-1 (Community College, языковые школы ESL, вузы) и практика OPT",
      "Виза J-1 (программы обмена и стажировок)",
      "Рабочие визы H-1B / L-1 или O-1 / EB-2 NIW",
      "Семейная иммиграция и бизнес-маршруты (E-2 / EB-5)",
    ],
    requirements: {
      goal: ["work", "study", "family", "permanent", "business"],
      age: ["18-29", "30-35", "36-44", "45plus"],
      job: ["offer", "skilled", "business"],
      education: ["school", "vocational", "bachelor", "master", "phd"],
      language: ["basic", "intermediate", "advanced", "native"],
      funds: ["medium", "high", "sponsor"],
      study: ["yes", "maybe"],
      family: ["yes", "partner"],
      experience: ["2-5", "5plus"],
      duration: ["years", "permanent", "temporary"],
    },
  },
  {
    id: "ireland",
    name: "Ireland",
    flag: "🇮🇪",
    region: "Europe",
    regionRu: "Европа",
    description: "Critical Skills employment permits, study and family immigration options.",
    descriptionRu: "Разрешения на работу Critical Skills, учёба и семейная иммиграция.",
    website: "https://www.irishimmigration.ie/",
    pathways: [
      "Critical Skills Employment Permit",
      "General Employment Permit, if eligible",
      "Study routes",
      "Family reunification where permitted",
    ],
    pathwaysRu: [
      "Разрешение Critical Skills Employment Permit",
      "Общее разрешение на работу при соблюдении требований",
      "Учебные программы",
      "Воссоединение семьи в предусмотренных случаях",
    ],
    requirements: {
      goal: ["work", "study", "family", "permanent"],
      age: ["18-29", "30-35", "36-44", "45plus"],
      job: ["offer", "skilled"],
      education: ["vocational", "bachelor", "master", "phd"],
      language: ["intermediate", "advanced", "native"],
      funds: ["medium", "high", "sponsor"],
      study: ["yes", "maybe"],
      family: ["yes", "partner"],
      experience: ["2-5", "5plus"],
      duration: ["years", "permanent"],
    },
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    flag: "🇳🇿",
    region: "Oceania",
    regionRu: "Океания",
    description: "Accredited employer work, Straight to Residence, study and family routes.",
    descriptionRu: "Рабочие визы через аккредитованного работодателя, Green List, учёба и семья.",
    website: "https://www.immigration.govt.nz/",
    pathways: [
      "Accredited Employer Work Visa (AEWV)",
      "Skilled Migrant & Green List residence pathways",
      "Student visas",
      "Partner and family visas",
    ],
    pathwaysRu: [
      "Рабочая виза AEWV через аккредитованного работодателя",
      "Программы ВНЖ для специалистов (Skilled Migrant / Green List)",
      "Студенческие визы",
      "Визы партнёров и членов семьи",
    ],
    requirements: {
      goal: ["work", "study", "family", "permanent"],
      age: ["18-29", "30-35", "36-44"],
      job: ["offer", "skilled"],
      education: ["vocational", "bachelor", "master", "phd"],
      language: ["intermediate", "advanced", "native"],
      funds: ["medium", "high", "sponsor"],
      study: ["yes", "maybe"],
      family: ["yes", "partner"],
      experience: ["2-5", "5plus"],
      duration: ["years", "permanent"],
    },
  },
];

function getGoalWeights(goal?: string): Record<string, number> {
  switch (goal) {
    case "study":
      return {
        goal: 3,
        study: 3,
        language: 2,
        funds: 3,
        education: 2,
        duration: 1,
      };
    case "family":
      return {
        goal: 3,
        family: 4,
        funds: 2,
        language: 1,
        duration: 1,
      };
    case "business":
      return {
        goal: 3,
        job: 3,
        funds: 3,
        language: 1,
        experience: 2,
        duration: 1,
      };
    case "temporary":
      return {
        goal: 3,
        funds: 2,
        language: 1,
        duration: 2,
      };
    default:
      return {
        goal: 3,
        job: 3,
        education: 2,
        language: 2,
        funds: 2,
        experience: 2,
        age: 1,
        duration: 1,
      };
  }
}

const UI = {
  en: {
    eyebrow: "GLOBAL IMMIGRATION GUIDE",
    title: "Find your path",
    subtitle: "Compare destinations based on your goals, work, education and circumstances.",
    progress: "Your progress",
    question: "Question",
    of: "of",
    next: "Next",
    back: "Back",
    results: "See my results",
    restart: "Start over",
    resultsTitle: "Your country comparison",
    resultsSubtitle: "Preliminary goal-aware profile comparison with AI advisor follow-up.",
    answered: "Answered",
    mainGoal: "Main goal",
    countries: "Countries considered",
    match: "Profile match",
    matched: "Aligned factors",
    concerns: "Gaps or risks to check",
    missing: "Not answered",
    pathways: "Possible routes to investigate",
    official: "Official site",
    deepQuiz: "Open full country quiz",
    showAll: "Show all countries",
    showLess: "Show fewer countries",
    disclaimer: "This tool provides general information only. Verify all criteria with the official immigration authority.",
    reviewTitle: "Important factors to verify",
    reviewText: "Previous visa refusals, overstays, age limits, or employer sponsorship requirements can materially change your eligibility.",
    noMatch: "No matching factors identified yet.",
    matchNote: "Goal-weighted profile match based on your answers.",
    best: "Top profile match",
    noAnswers: "No answers yet",
    noConcerns: "No obvious mismatches flagged in the answered criteria.",
    disclaimerLabel: "Disclaimer: ",
  },
  ru: {
    eyebrow: "ГЛОБАЛЬНЫЙ ИММИГРАЦИОННЫЙ ГИД",
    title: "Найдите свой путь",
    subtitle: "Сравните страны с учётом ваших целей, работы, образования и обстоятельств.",
    progress: "Ваш прогресс",
    question: "Вопрос",
    of: "из",
    next: "Далее",
    back: "Назад",
    results: "Показать результаты",
    restart: "Начать заново",
    resultsTitle: "Сравнение стран для вас",
    resultsSubtitle: "Предварительное сравнение с учётом вашей цели и бесплатным ИИ-разбором нюансов.",
    answered: "Отвечено",
    mainGoal: "Главная цель",
    countries: "Страны в сравнении",
    match: "Соответствие профиля",
    matched: "Подходящие факторы",
    concerns: "На что обратить внимание",
    missing: "Без ответа",
    pathways: "Возможные варианты для изучения",
    official: "Официальный сайт",
    deepQuiz: "Пройти детальный тест по стране",
    showAll: "Показать все страны",
    showLess: "Показать меньше стран",
    disclaimer: "Сервис предоставляет общую информацию. Проверяйте требования на официальном сайте миграционного ведомства.",
    reviewTitle: "Что важно проверить",
    reviewText: "Отказы в визе, нарушения статуса, возрастные пороги или необходимость спонсора могут существенно изменить выбор маршрута.",
    noMatch: "Подходящие факторы пока не определены.",
    matchNote: "Оценка взвешена под выбранную вами цель переезда.",
    best: "Лучшее совпадение",
    noAnswers: "Ответов пока нет",
    noConcerns: "По заполненным ответам явных несоответствий не отмечено.",
    disclaimerLabel: "Важно: ",
  },
};

function getOptionLabel(questionId: string, value: string, lang: "en" | "ru") {
  const question = QUESTIONS.find((item) => item.id === questionId);
  const option = question?.options.find((item) => item.value === value);
  if (!option) return value;
  return lang === "ru" ? option.labelRu : option.label;
}

const US_E2_TREATY_WORLD = new Set([
  "ukraine",
  "kazakhstan",
  "armenia",
  "georgia",
  "azerbaijan",
  "moldova",
  "latvia",
  "lithuania",
  "estonia",
  "poland",
  "netherlands",
  "germany",
  "france",
  "eu",
  "uk",
  "canada",
  "australia",
  "new-zealand",
]);

const CA_IEC_WORLD = new Set([
  "australia",
  "new-zealand",
  "uk",
  "germany",
  "france",
]);

const UK_YMS_WORLD = new Set(["australia", "new-zealand", "canada"]);
const AU_417_WORLD = new Set(["uk", "canada", "germany", "france"]);

function calculateScore(
  country: Country,
  answers: Record<string, Answer>,
  lang: "en" | "ru"
): Assessment {
  const txt = (ru: string, en: string) => (lang === "ru" ? ru : en);
  let earned = 0;
  let possible = 0;
  const matched: string[] = [];
  const concerns: string[] = [];
  const missing: string[] = [];
  const highlights: string[] = [];
  const warnings: string[] = [];
  const weights = getGoalWeights(answers.goal);
  const citizenship = answers.citizenship;
  const isEuCitizen = Boolean(citizenship && EU_EEA_CITIZENSHIPS.has(citizenship));
  const hasTalent = ["international", "strong", "research"].includes(
    answers.talent ?? ""
  );
  const strongFrench = answers.french === "fluent";
  const midFrench = answers.french === "intermediate";
  const goodGerman = ["b1", "b2", "c1"].includes(answers.german ?? "");
  const anyGerman = ["a1", "a2", "b1", "b2", "c1"].includes(answers.german ?? "");
  const young = answers.age === "18-29";
  let citizenshipNote: string | undefined;

  if (isEuCitizen && EU_DESTINATIONS.has(country.id)) {
    citizenshipNote = txt(
      "Граждане ЕС/ЕЭЗ пользуются правом свободного передвижения и работы без рабочей визы.",
      "EU/EEA citizens benefit from free movement and work rights without a visa."
    );
  } else if (citizenship === "new-zealand" && country.id === "australia") {
    citizenshipNote = txt(
      "Граждане Новой Зеландии обычно живут и работают в Австралии по Special Category Visa (subclass 444).",
      "New Zealand citizens typically live and work in Australia under the Special Category Visa (subclass 444)."
    );
  } else if (citizenship === "uk" && country.id === "ireland") {
    citizenshipNote = txt(
      "Граждане Великобритании имеют право жить и работать в Ирландии по Common Travel Area.",
      "UK citizens have residence and work rights in Ireland under the Common Travel Area."
    );
  }

  for (const question of QUESTIONS) {
    const { id } = question;
    if (["talent", "french", "german"].includes(id)) continue;
    const answer = answers[id];
    const weight = weights[id] ?? 0;

    if (id === "immigrationHistory") {
      if (answer === "none") matched.push(id);
      else if (answer && answer !== "prefer_not") concerns.push(id);
      continue;
    }

    if (weight <= 0) continue;
    if (!answer) {
      missing.push(id);
      continue;
    }
    const eligibleValues = country.requirements[id];
    if (!eligibleValues) continue;
    const studyEducationOk =
      id === "education" &&
      answer === "school" &&
      (answers.goal === "study" || answers.study === "yes");
    possible += weight;
    if (eligibleValues.includes(answer) || studyEducationOk) {
      earned += weight;
      matched.push(id);
    } else {
      concerns.push(id);
    }
  }

  let score = possible > 0 ? Math.round((earned / possible) * 100) : 0;

  if (citizenshipNote) {
    score = Math.min(98, Math.max(score, 88));
  }

  if (country.id === "usa") {
    if (hasTalent && answers.goal !== "temporary") {
      score += answers.talent === "international" ? 26 : 18;
      highlights.push(
        txt(
          "O-1A и EB-1A в приоритете (EB-1A — грин-карта без оффера и без обязательного диплома).",
          "O-1A & EB-1A prioritized (EB-1A allows self-petition without a job offer or degree)."
        )
      );
    }
    if (answers.goal === "business" && citizenship) {
      if (US_E2_TREATY_WORLD.has(citizenship)) {
        score += 12;
        highlights.push(
          txt(
            "Ваше гражданство может подходить под инвесторскую визу E-2 (treaty country).",
            "Your citizenship may qualify for an E-2 treaty investor visa."
          )
        );
      } else {
        warnings.push(
          txt(
            "Для вашего гражданства нет договора E-2 без второго подходящего паспорта.",
            "No direct E-2 treaty for your citizenship without a qualifying second passport."
          )
        );
      }
    }
    if (answers.goal === "work" && answers.job === "remote") {
      score = Math.max(10, score - 15);
      warnings.push(
        txt(
          "В США нет визы цифрового кочевника — удалённая работа по B1/B2/ESTA запрещена.",
          "The US has no digital nomad visa — remote work on B1/B2/ESTA is prohibited."
        )
      );
    }
    if (answers.goal === "work" && !hasTalent && answers.education === "school") {
      warnings.push(
        txt(
          "Для H-1B нужен диплом бакалавра (или ~12 лет опыта); альтернатива — F-1 / J-1.",
          "H-1B requires a Bachelor's degree (or ~12 yrs experience); consider F-1 / J-1."
        )
      );
    }
  }

  if (country.id === "uk") {
    if (hasTalent && answers.goal !== "temporary") {
      score += answers.talent === "international" ? 26 : 18;
      highlights.push(
        txt(
          "Global Talent в приоритете — без оффера, без спонсора, без диплома и без теста языка для самой визы.",
          "Global Talent prioritized — no job offer, sponsor, degree, or visa English test required."
        )
      );
    }
    if (young && citizenship && UK_YMS_WORLD.has(citizenship)) {
      score += 10;
      highlights.push(
        txt(
          "Доступна виза Youth Mobility Scheme (YMS).",
          "Eligible to check the Youth Mobility Scheme (YMS)."
        )
      );
    }
    if (answers.goal === "work" && !hasTalent && answers.job !== "offer") {
      warnings.push(
        txt(
          "Skilled Worker требует лицензированного спонсора, CoS и зарплату обычно от £41 700 (если нет скидки).",
          "Skilled Worker requires a licensed sponsor, CoS, and ~£41,700 salary (unless discounted)."
        )
      );
    }
  }

  if (country.id === "germany" && !isEuCitizen) {
    if (goodGerman) {
      score += 14;
      highlights.push(
        txt(
          "Немецкий B1+ открывает Ausbildung (без диплома вуза) и добавляет баллы в Chancenkarte.",
          "German B1+ unlocks Ausbildung (no uni degree needed) and boosts Chancenkarte points."
        )
      );
    } else if (anyGerman) {
      score += 6;
      highlights.push(
        txt(
          "Немецкий A1/A2 помогает пройти базовый порог Chancenkarte.",
          "German A1/A2 helps meet the Chancenkarte minimum gate."
        )
      );
    }
    if (answers.goal === "work" && answers.education === "school" && !goodGerman) {
      warnings.push(
        txt(
          "Для Ausbildung обычно нужен немецкий B1; для Blue Card — диплом вуза или 3+ года IT-опыта.",
          "Ausbildung typically needs German B1; Blue Card needs a degree or 3+ yrs IT experience."
        )
      );
    }
  }

  if (country.id === "canada") {
    if (strongFrench && answers.goal !== "temporary") {
      score += 20;
      highlights.push(
        txt(
          "Сильный французский даёт крупный бонус в Express Entry (франкоязычные отборы) и Квебеке!",
          "Strong French unlocks major Express Entry French-category draws and Quebec routes!"
        )
      );
    } else if (midFrench && answers.goal !== "temporary") {
      score += 8;
      highlights.push(
        txt(
          "Средний французский — сильный резерв для Express Entry.",
          "Intermediate French is a strong lever for Express Entry."
        )
      );
    }
    if (answers.age === "18-29" && citizenship && CA_IEC_WORLD.has(citizenship)) {
      score += 10;
      highlights.push(
        txt(
          "Гражданство и возраст подходят для IEC (Working Holiday).",
          "Citizenship and age may fit IEC (Working Holiday)."
        )
      );
    }
    if (answers.job === "offer" && ["work", "permanent"].includes(answers.goal ?? "")) {
      warnings.push(
        txt(
          "С марта 2025 IRCC убрал баллы CRS за job offer (оффер помогает для work permit, но не для CRS).",
          "IRCC removed CRS job-offer points in March 2025 (helps work permits, not CRS)."
        )
      );
    }
  }

  if (country.id === "australia" && citizenship !== "new-zealand") {
    if (hasTalent && answers.goal !== "temporary") {
      score += answers.talent === "international" ? 26 : 16;
      highlights.push(
        txt(
          "National Innovation visa (858) заменила Global Talent — без баллов и оффера (подходит и после 45).",
          "National Innovation visa (858) replaced Global Talent — no points test or job offer (even 45+)."
        )
      );
    }
    if (
      answers.age === "45plus" &&
      !hasTalent &&
      ["work", "permanent"].includes(answers.goal ?? "") &&
      answers.job !== "offer"
    ) {
      score = Math.max(8, score - 28);
      warnings.push(
        txt(
          "Жёсткий возрастной лимит: балльные визы 189/190/491 закрыты с 45 лет.",
          "Hard age cutoff: skilled visas 189/190/491 are closed at age 45+."
        )
      );
    }
    if (answers.goal === "business") {
      score = Math.max(10, score - 12);
      warnings.push(
        txt(
          "Бизнес-виза BIIP (188) закрыта для новых заявок с июля 2024 — альтернатива National Innovation (858).",
          "Business visa BIIP (188) closed to new applicants in July 2024 — check National Innovation (858)."
        )
      );
    }
    if (young && citizenship && AU_417_WORLD.has(citizenship)) {
      score += 10;
      highlights.push(
        txt(
          "Доступна Working Holiday visa (subclass 417).",
          "Eligible for Working Holiday visa (subclass 417)."
        )
      );
    }
  }

  if (country.id === "netherlands" && !isEuCitizen) {
    if (citizenship === "us" && answers.goal === "business") {
      score += 24;
      highlights.push(
        txt(
          "Гражданам США доступен договор DAFT — без балльной системы и фасилитатора (от €4 500 капитала)!",
          "US citizens qualify for DAFT — no points test or facilitator (€4,500 capital)!"
        )
      );
    }
    if (answers.goal === "work" && answers.job === "offer") {
      highlights.push(
        txt(
          "HSM требует признанного спонсора IND; если его нет — проверьте EU Blue Card.",
          "HSM requires an IND-recognised sponsor; without one, check EU Blue Card."
        )
      );
    }
  }

  if (
    country.id === "new-zealand" &&
    answers.age === "45plus" &&
    answers.goal === "work" &&
    answers.job !== "offer"
  ) {
    score = Math.max(10, score - 18);
    warnings.push(
      txt(
        "Для Skilled Migrant (SMC) действует возрастной предел до 55 лет.",
        "Skilled Migrant Category (SMC) has an age limit of 55."
      )
    );
  }

  if (
    answers.funds === "low" &&
    ["study", "work", "permanent"].includes(answers.goal ?? "")
  ) {
    warnings.push(
      txt(
        "При низком бюджете критично проверить proof of funds (выписка/спонсор/стипендия).",
        "With limited budget, verify mandatory proof-of-funds or scholarship options."
      )
    );
  }

  if (answers.immigrationHistory === "overstay") {
    score = Math.max(5, score - 15);
    warnings.push(
      txt(
        "Оверстей существенно снижает шансы — проверьте индивидуально.",
        "Prior overstay materially impacts eligibility."
      )
    );
  } else if (answers.immigrationHistory === "criminal") {
    score = Math.max(5, score - 22);
    warnings.push(
      txt(
        "Судимость требует индивидуальной оценки допустимости (character/admissibility).",
        "Criminal history requires individual admissibility review."
      )
    );
  } else if (answers.immigrationHistory === "refusal") {
    score = Math.max(10, score - 6);
    warnings.push(
      txt(
        "Предыдущий отказ в визе важно раскрывать и объяснять в новой подаче.",
        "Prior visa refusal must be disclosed and addressed."
      )
    );
  }

  return {
    country,
    score: Math.max(0, Math.min(100, Math.round(score))),
    matched,
    concerns,
    missing,
    citizenshipNote,
    highlights,
    warnings,
  };
}

export default function WorldNavigatorPage() {
  const { language } = useLanguage();
  const lang: "en" | "ru" = String(language ?? "en")
    .toLowerCase()
    .startsWith("ru")
    ? "ru"
    : "en";
  const isEnglish = lang === "en";
  const t = UI[lang];

  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [smartMode, setSmartMode] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const aiRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const questionsListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = loadWorldProfile();
      if (Object.keys(saved).length > 0) {
        setAnswers(saved);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    function closeOpenDropdowns(target: EventTarget | null) {
      const container = questionsListRef.current;
      if (!container) return;
      const openDetails =
        container.querySelectorAll<HTMLDetailsElement>("details[open]");
      openDetails.forEach((details) => {
        if (!(target instanceof Node) || !details.contains(target)) {
          details.open = false;
        }
      });
    }

    function handlePointerDown(event: PointerEvent) {
      closeOpenDropdowns(event.target);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeOpenDropdowns(null);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const visibleQuestions = useMemo(() => {
    if (!smartMode) return QUESTIONS;
    return QUESTIONS.filter((q) => {
      if (q.id === "study" && answers.goal === "study") return false;
      if (q.id === "duration" && answers.goal === "permanent") return false;
      if (
        ["job", "experience", "talent", "french", "german"].includes(q.id) &&
        answers.goal === "temporary"
      ) {
        return false;
      }
      return true;
    });
  }, [answers.goal, smartMode]);

  const hiddenCount = QUESTIONS.length - visibleQuestions.length;

  const answered = useMemo(
    () => visibleQuestions.filter((q) => Boolean(answers[q.id])).length,
    [answers, visibleQuestions]
  );

  const progress =
    visibleQuestions.length > 0
      ? Math.round((answered / visibleQuestions.length) * 100)
      : 0;

  const assessments = useMemo(
    () =>
      COUNTRIES.map((country) => calculateScore(country, answers, lang)).sort(
        (a, b) => b.score - a.score
      ),
    [answers, lang]
  );

  const visibleAssessments = showAll ? assessments : assessments.slice(0, 4);

  function chooseAnswer(questionId: string, value: string) {
    setAnswers((previous) => {
      const next: Record<string, Answer> = {
        ...previous,
        [questionId]: value,
      };
      if (questionId === "goal" && value === "study") {
        next.study = "yes";
      }
      if (questionId === "goal" && value === "permanent") {
        next.duration = "permanent";
      }
      saveWorldProfile(next);
      return next;
    });
  }

  function resetAnswers() {
    clearWorldProfile();
    setAnswers({});
    setShowAll(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showResultsAndScroll() {
    window.setTimeout(() => {
      resultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  }

  function scrollToAi() {
    aiRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function applyNoteToWorld(note: string) {
    const extracted = extractWorldAnswersFromNote(note);
    setAnswers((previous) => {
      const next: Record<string, Answer> = {
        ...previous,
        ...extracted,
      };
      saveWorldProfile(next);
      return next;
    });
    setShowAll(true);
    showResultsAndScroll();
  }

  function questionLabel(id: string) {
    const question = QUESTIONS.find((item) => item.id === id);
    if (!question) return id;
    return isEnglish ? question.label : question.labelRu;
  }

  function scoreBadge(score: number) {
    if (score >= 70) {
      return {
        label: isEnglish ? "Strong match" : "Высокий шанс",
        className: "bg-emerald-400/15 text-emerald-300 border-emerald-400/25",
      };
    }
    if (score >= 45) {
      return {
        label: isEnglish ? "Conditional" : "Есть условия",
        className: "bg-amber-400/15 text-amber-200 border-amber-400/25",
      };
    }
    return {
      label: isEnglish ? "Needs review" : "Низкий / требует проверки",
      className: "bg-slate-700/50 text-slate-300 border-slate-600/40",
    };
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <EsurpysNavigation />

      <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <header className="mb-6 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 p-6 shadow-2xl shadow-black/20 sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div className="max-w-3xl">
              <div className="mb-4 flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 ring-1 ring-white/5"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-7 w-7"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
                  </svg>
                </div>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {isEnglish
                  ? "Global Immigration Navigator"
                  : "Международный иммиграционный навигатор"}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                {t.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={resetAnswers}
              className="inline-flex shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/10"
            >
              {isEnglish ? "Reset answers" : "Сбросить ответы"}
            </button>
          </div>

          <div className="mt-8">
            <div className="mb-2 flex items-center justify-between gap-3 text-xs text-slate-400">
              <span>
                {isEnglish ? "Progress" : "Прогресс"}: {answered} {t.of}{" "}
                {visibleQuestions.length}{" "}
                {isEnglish ? "questions" : "вопросов"}
              </span>
              <span>{progress}%</span>
            </div>

            <div
              className="h-2 overflow-hidden rounded-full bg-slate-800"
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${isEnglish ? "Progress" : "Прогресс"}: ${progress}%`}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-cyan-300 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </header>

        <div ref={aiRef} className="mb-8 scroll-mt-6">
          <VisaAiAdvisor
            lang={lang}
            mode="world"
            countryCode="GLOBAL"
            countryName="World Comparison"
            answers={answers}
            routesSummary={assessments.slice(0, 6).map((item) => ({
              name: item.country.name,
              score: item.score,
              warning: item.citizenshipNote,
              missing: item.warnings.slice(0, 3),
            }))}
            onQuickCalculate={applyNoteToWorld}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] xl:grid-cols-[minmax(0,1fr)_430px]">
          <section
            aria-label={isEnglish ? "Your situation" : "Ваша ситуация"}
            className="min-w-0"
          >
            <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  {isEnglish ? "Your situation" : "Ваша ситуация"}
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  {isEnglish
                    ? "Choose the answer that best describes your situation."
                    : "Выберите ответы, которые лучше всего описывают вашу ситуацию."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSmartMode((v) => !v)}
                className="self-start rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 sm:self-auto"
              >
                {smartMode
                  ? isEnglish
                    ? `Smart filter ON (${hiddenCount} irrelevant hidden)`
                    : `Умный фильтр: скрыто лишних (${hiddenCount})`
                  : isEnglish
                  ? "Showing all questions"
                  : "Показаны все вопросы"}
              </button>
            </div>

            <div ref={questionsListRef} className="space-y-4">
              {visibleQuestions.map((question, index) => {
                const value = answers[question.id] ?? "";
                const title = isEnglish ? question.label : question.labelRu;

                return (
                  <fieldset
                    key={question.id}
                    className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition hover:border-white/20 sm:p-6"
                  >
                    <legend className="sr-only">{title}</legend>

                    <div className="mb-4 flex items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-sm font-semibold text-cyan-300">
                        {index + 1}
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-semibold leading-6 text-white">
                          {title}
                        </h3>
                      </div>

                      <span
                        className={`hidden shrink-0 rounded-full px-2.5 py-1 text-xs sm:inline-flex ${
                          value
                            ? "bg-emerald-400/10 text-emerald-300"
                            : "bg-white/5 text-slate-500"
                        }`}
                      >
                        {value
                          ? isEnglish
                            ? "Answered"
                            : "Заполнено"
                          : isEnglish
                          ? "Not answered"
                          : "Не заполнено"}
                      </span>
                    </div>

                    <div className="relative mt-4">
                      <details className="group">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm transition hover:border-cyan-400/40 hover:bg-white/[0.05]">
                          <span
                            className={value ? "text-white" : "text-slate-400"}
                          >
                            {value
                              ? getOptionLabel(question.id, value, lang)
                              : isEnglish
                              ? "Select an answer"
                              : "Выберите ответ"}
                          </span>
                          <span className="text-slate-400 transition group-open:rotate-180">
                            ▾
                          </span>
                        </summary>

                        <div className="absolute left-0 right-0 top-full z-30 mt-2 max-h-64 overflow-y-auto rounded-xl border border-white/10 bg-slate-900 p-2 shadow-2xl">
                          {question.options.map((option) => {
                            const selected = value === option.value;

                            return (
                              <label
                                key={option.value}
                                className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                                  selected
                                    ? "bg-cyan-400/10 text-white"
                                    : "text-slate-300 hover:bg-white/[0.05]"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={question.id}
                                  value={option.value}
                                  checked={selected}
                                  onChange={(event) => {
                                    chooseAnswer(question.id, option.value);
                                    const details =
                                      event.currentTarget.closest("details");
                                    if (details) details.open = false;
                                  }}
                                  className="h-4 w-4 shrink-0 accent-cyan-400"
                                />
                                <span>
                                  {isEnglish ? option.label : option.labelRu}
                                </span>
                                {selected && (
                                  <span className="ml-auto text-cyan-300">
                                    ✓
                                  </span>
                                )}
                              </label>
                            );
                          })}
                        </div>
                      </details>
                    </div>
                  </fieldset>
                );
              })}
            </div>

            <button
              type="button"
              onClick={showResultsAndScroll}
              className="mt-6 w-full rounded-xl bg-cyan-400 px-5 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-cyan-300"
            >
              {t.results}
            </button>
          </section>

          <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">
            <div
              ref={resultsRef}
              className="scroll-mt-6 rounded-2xl border border-white/10 bg-slate-900/70 p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-white">
                    {isEnglish ? "Possible countries" : "Возможные страны"}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {t.matchNote}
                  </p>
                </div>
                <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-sm font-semibold text-slate-300">
                  {assessments.length}
                </span>
              </div>

              <button
                type="button"
                onClick={scrollToAi}
                className="mt-4 w-full rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
              >
                {isEnglish
                  ? "Update AI review with these answers ↑"
                  : "Обновить разбор в ИИ с учётом этих ответов ↑"}
              </button>

              <div className="mt-4">
                <ShareResultsBar
                  lang={lang}
                  compact
                  summaryText={`${
                    isEnglish
                      ? "My Esurpys country comparison:"
                      : "Мои результаты сравнения стран на Esurpys:"
                  } ${assessments
                    .slice(0, 3)
                    .map((a) => `${a.country.flag} ${a.country.name} (${a.score}%)`)
                    .join(" · ")}`}
                />
              </div>

              <p className="mt-3 rounded-xl border border-amber-300/20 bg-amber-300/5 p-3 text-xs leading-5 text-amber-100/80">
                {t.disclaimer}
              </p>

              <div className="mt-5 space-y-4">
                {visibleAssessments.map((assessment, index) => {
                  const {
                    country,
                    score,
                    matched,
                    concerns,
                    missing,
                    citizenshipNote,
                    highlights,
                    warnings,
                  } = assessment;
                  const badge = scoreBadge(score);

                  return (
                    <article
                      key={country.id}
                      className="rounded-xl border border-white/10 bg-slate-950/70 p-4 transition hover:border-cyan-400/30"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="mb-2 flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-cyan-400/10 px-2 py-1 text-[11px] font-medium text-cyan-300">
                              {isEnglish ? country.region : country.regionRu}
                            </span>
                            <span
                              className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${badge.className}`}
                            >
                              {badge.label}
                            </span>
                            {index === 0 && (
                              <span className="rounded-md bg-emerald-400/10 px-2 py-1 text-[11px] font-medium text-emerald-200">
                                {t.best}
                              </span>
                            )}
                          </div>

                          <h3 className="flex items-center gap-2 font-semibold leading-6 text-white">
                            <span aria-hidden="true" className="text-xl">
                              {country.flag}
                            </span>
                            <span>{country.name}</span>
                          </h3>
                        </div>

                        <div className="shrink-0 text-right">
                          <div className="text-xl font-bold tabular-nums text-cyan-300">
                            {score}
                          </div>
                          <div className="text-[10px] text-slate-500">
                            /100
                          </div>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-6 text-slate-400">
                        {isEnglish
                          ? country.description
                          : country.descriptionRu}
                      </p>

                      {(citizenshipNote ||
                        highlights.length > 0 ||
                        warnings.length > 0) && (
                        <div className="mt-3 space-y-2.5 rounded-lg border border-white/5 bg-white/[0.02] p-3 text-xs">
                          {citizenshipNote && (
                            <p className="font-medium text-emerald-200">
                              ✓ {citizenshipNote}
                            </p>
                          )}
                          {highlights.length > 0 && (
                            <div className="space-y-1">
                              {highlights.map((item) => (
                                <p key={item} className="text-emerald-200/90">
                                  ✓ {item}
                                </p>
                              ))}
                            </div>
                          )}
                          {warnings.length > 0 && (
                            <div className="space-y-1">
                              {warnings.map((item) => (
                                <p key={item} className="text-amber-200/90">
                                  ! {item}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      <details className="group mt-4">
                        <summary className="cursor-pointer list-none text-sm font-medium text-cyan-300 marker:hidden">
                          <span className="inline-flex items-center gap-2">
                            {isEnglish
                              ? "Details and possible routes"
                              : "Подробности и варианты виз"}
                            <span className="text-slate-500 transition group-open:rotate-180">
                              ▾
                            </span>
                          </span>
                        </summary>

                        <div className="mt-3 space-y-3 text-xs leading-5">
                          <div>
                            <p className="font-semibold text-emerald-300">
                              ✓ {t.matched}
                            </p>
                            {matched.length > 0 ? (
                              <ul className="mt-1 space-y-1 pl-4 text-slate-300">
                                {matched.map((id) => (
                                  <li key={id} className="list-disc">
                                    {questionLabel(id)}
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="mt-1 text-slate-500">{t.noMatch}</p>
                            )}
                          </div>

                          <div>
                            <p className="font-semibold text-amber-300">
                              ! {t.concerns}
                            </p>
                            {concerns.length > 0 ? (
                              <ul className="mt-1 space-y-1 pl-4 text-slate-300">
                                {concerns.map((id) => (
                                  <li key={id} className="list-disc">
                                    {questionLabel(id)}
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="mt-1 text-slate-500">
                                {t.noConcerns}
                              </p>
                            )}
                          </div>

                          {missing.length > 0 && (
                            <div>
                              <p className="font-semibold text-slate-400">
                                ○ {t.missing}
                              </p>
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                {missing.map((id) => (
                                  <span
                                    key={id}
                                    className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-slate-400"
                                  >
                                    {questionLabel(id)}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          <div>
                            <p className="font-semibold uppercase tracking-wider text-slate-400">
                              {t.pathways}
                            </p>
                            <ul className="mt-1.5 space-y-1.5 pl-4 text-sm leading-6 text-slate-300">
                              {(isEnglish
                                ? country.pathways
                                : country.pathwaysRu
                              ).map((pathway) => (
                                <li key={pathway} className="list-disc">
                                  {pathway}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </details>

                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        {country.quizHref && (
                          <Link
                            href={country.quizHref}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
                          >
                            {t.deepQuiz}
                            <span aria-hidden="true">→</span>
                          </Link>
                        )}
                        <a
                          href={country.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition hover:text-cyan-200"
                        >
                          {t.official}
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </article>
                  );
                })}

                {assessments.length > 4 && (
                  <button
                    type="button"
                    onClick={() => setShowAll((current) => !current)}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/[0.06]"
                  >
                    {showAll
                      ? t.showLess
                      : `${t.showAll} (${assessments.length})`}
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <section className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.04] p-5">
                <h3 className="font-semibold text-amber-100">
                  {t.reviewTitle}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {t.reviewText}
                </p>
              </section>

              {answered > 0 && (
                <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
                  <h3 className="font-semibold text-white">
                    {isEnglish ? "Your answers" : "Ваши ответы"}
                  </h3>

                  <div className="mt-4 space-y-3">
                    {visibleQuestions
                      .filter((question) => Boolean(answers[question.id]))
                      .map((question) => (
                        <div
                          key={question.id}
                          className="border-b border-white/[0.06] pb-3 last:border-0 last:pb-0"
                        >
                          <p className="text-xs leading-5 text-slate-500">
                            {isEnglish ? question.label : question.labelRu}
                          </p>
                          <p className="mt-1 text-sm leading-5 text-slate-300">
                            {getOptionLabel(
                              question.id,
                              answers[question.id],
                              lang
                            )}
                          </p>
                        </div>
                      ))}
                  </div>
                </section>
              )}
            </div>
          </aside>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-xs leading-6 text-slate-500">
            <span className="font-semibold text-slate-400">
              {t.disclaimerLabel}
            </span>
            {t.disclaimer}
          </p>
        </div>
      </div>
    </main>
  );
}