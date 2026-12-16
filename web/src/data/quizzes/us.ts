import type {
  Answers,
  CountryQuizConfig,
  QuizOption,
  QuizQuestion,
  QuizRoute,
  RouteEvaluation,
  RouteStatus,
} from "@/lib/country-quiz-types";

const opt = (value: string, label: string, en: string): QuizOption => ({
  value,
  label,
  en,
});

const questions: QuizQuestion[] = [
  {
    id: "goal",
    title: "Какова ваша главная цель?",
    en: "What is your main goal?",
    options: [
      opt("work", "Работа в США", "Work in the United States"),
      opt("settle", "Переехать на постоянное жительство", "Move permanently"),
      opt("study", "Учёба", "Study"),
      opt("visit", "Туризм или краткий визит", "Tourism or a short visit"),
      opt("family", "Воссоединение с семьёй или брак", "Family reunification or marriage"),
      opt("business", "Бизнес или инвестиции", "Business or investment"),
      opt("talent", "Научные, профессиональные или творческие достижения", "Research, professional or artistic achievements"),
      opt("exchange", "Обменная программа или стажировка", "Exchange program or internship"),
      opt("protection", "Защита или убежище", "Protection or asylum"),
    ],
  },
  {
    id: "citizenship",
    title: "Гражданство какого государства у вас есть?",
    en: "What is your citizenship?",
    description: "Гражданство может влиять на доступность отдельных программ и требования к въезду.",
    descriptionEn: "Nationality can affect program availability and entry requirements.",
    options: [
      opt("ru", "Россия", "Russia"),
      opt("ua", "Украина", "Ukraine"),
      opt("by", "Беларусь", "Belarus"),
      opt("kz", "Казахстан", "Kazakhstan"),
      opt("uz", "Узбекистан", "Uzbekistan"),
      opt("am", "Армения", "Armenia"),
      opt("ge", "Грузия", "Georgia"),
      opt("in", "Индия", "India"),
      opt("cn", "Китай", "China"),
      opt("ph", "Филиппины", "Philippines"),
      opt("br", "Бразилия", "Brazil"),
      opt("mx", "Мексика", "Mexico"),
      opt("au", "Австралия", "Australia"),
      opt("nz", "Новая Зеландия", "New Zealand"),
      opt("jp", "Япония", "Japan"),
      opt("kr", "Южная Корея", "South Korea"),
      opt("ca", "Канада", "Canada"),
      opt("us", "США", "United States"),
      opt("gb", "Великобритания", "United Kingdom"),
      opt("de", "Германия", "Germany"),
      opt("fr", "Франция", "France"),
      opt("other", "Другое гражданство", "Other citizenship"),
      opt("unknown", "Не уверен(а)", "Not sure"),
    ],
  },
  {
    id: "age",
    title: "Сколько вам лет?",
    en: "How old are you?",
    options: [
      opt("under18", "Младше 18 лет", "Under 18"),
      opt("18-24", "18–24 года", "18–24"),
      opt("25-34", "25–34 года", "25–34"),
      opt("35-44", "35–44 года", "35–44"),
      opt("45-54", "45–54 года", "45–54"),
      opt("55plus", "55 лет или старше", "55 or older"),
    ],
  },
  {
    id: "residence",
    title: "Где вы сейчас проживаете?",
    en: "Where do you currently live?",
    options: [
      opt("outside", "За пределами США", "Outside the United States"),
      opt("uslegal", "В США с действующим статусом", "In the U.S. with valid status"),
      opt("usstudent", "В США по студенческому статусу", "In the U.S. in student status"),
      opt("uswork", "В США по рабочему статусу", "In the U.S. in work status"),
      opt("uspending", "В США, заявление рассматривается", "In the U.S. with an application pending"),
      opt("usexpired", "В США, статус истёк или неясен", "In the U.S.; status expired or unclear"),
    ],
  },
  {
    id: "english",
    title: "Какой у вас уровень английского?",
    en: "What is your English level?",
    options: [
      opt("basic", "Начальный", "Basic"),
      opt("intermediate", "Средний", "Intermediate"),
      opt("advanced", "Продвинутый", "Advanced"),
      opt("fluent", "Свободный", "Fluent"),
      opt("test", "Есть результаты языкового теста", "I have language test results"),
      opt("unknown", "Не уверен(а)", "Unsure"),
    ],
  },
  {
    id: "education",
    title: "Какое у вас образование?",
    en: "What is your highest level of education?",
    options: [
      opt("school", "Среднее образование", "High school"),
      opt("vocational", "Профессиональное / техническое", "Vocational or technical"),
      opt("bachelor", "Бакалавриат", "Bachelor's degree"),
      opt("master", "Магистратура", "Master's degree"),
      opt("phd", "Докторская степень / PhD", "Doctoral degree / PhD"),
      opt("none", "Нет завершённого образования", "No completed qualification"),
    ],
  },
  {
    id: "workExperience",
    title: "Сколько у вас профессионального опыта?",
    en: "How much professional experience do you have?",
    options: [
      opt("none", "Нет опыта", "No experience"),
      opt("under2", "Менее 2 лет", "Less than 2 years"),
      opt("2-4", "2–4 года", "2–4 years"),
      opt("5-9", "5–9 лет", "5–9 years"),
      opt("10plus", "10 лет и более", "10 years or more"),
    ],
  },
  {
    id: "occupation",
    title: "Какая сфера лучше всего описывает вашу профессию?",
    en: "Which field best describes your occupation?",
    options: [
      opt("it", "IT, программирование, данные", "IT, software or data"),
      opt("engineering", "Инженерия и технические специальности", "Engineering and technical fields"),
      opt("health", "Медицина и здравоохранение", "Medicine and healthcare"),
      opt("science", "Наука и исследования", "Science and research"),
      opt("education", "Образование", "Education"),
      opt("business", "Бизнес, финансы, менеджмент", "Business, finance or management"),
      opt("arts", "Искусство, медиа, дизайн, развлечения", "Arts, media, design or entertainment"),
      opt("trade", "Строительство и квалифицированные рабочие профессии", "Construction and skilled trades"),
      opt("hospitality", "Гостиницы, рестораны, сервис", "Hospitality and service"),
      opt("other", "Другая профессия", "Other occupation"),
      opt("none", "Пока нет профессии / опыта", "No occupation or experience yet"),
    ],
  },
  {
    id: "jobOffer",
    title: "Есть ли у вас предложение о работе от работодателя в США?",
    en: "Do you have a job offer from a U.S. employer?",
    options: [
      opt("yes", "Да, есть официальное предложение", "Yes, a formal offer"),
      opt("interview", "Иду по процессу собеседований", "I am interviewing"),
      opt("searching", "Пока ищу работодателя", "I am looking for an employer"),
      opt("no", "Нет и не планирую искать", "No, and I do not plan to look"),
      opt("unknown", "Не уверен(а)", "Unsure"),
    ],
  },
  {
    id: "sponsor",
    title: "Готов ли работодатель заниматься иммиграционным оформлением?",
    en: "Is the employer willing to handle immigration sponsorship?",
    description: "Для многих рабочих категорий работодатель должен подать петицию или выполнить другие формальные требования.",
    descriptionEn: "Many employment categories require an employer petition or other formal steps.",
    options: [
      opt("yes", "Да, готов", "Yes"),
      opt("possible", "Возможно, нужно уточнить", "Possibly; needs confirmation"),
      opt("no", "Нет", "No"),
      opt("self", "Я хочу подаваться самостоятельно, если это допускается", "I want to self-petition if permitted"),
      opt("unknown", "Не обсуждали", "Not discussed"),
    ],
  },
  {
    id: "salary",
    title: "Какой предполагается годовой доход в США?",
    en: "What annual U.S. salary do you expect?",
    options: [
      opt("under50", "Менее $50 000", "Under $50,000"),
      opt("50-90", "$50 000–$89 999", "$50,000–$89,999"),
      opt("90-150", "$90 000–$149 999", "$90,000–$149,999"),
      opt("150plus", "$150 000 и выше", "$150,000 or more"),
      opt("unknown", "Пока неизвестно", "Not known yet"),
      opt("na", "Не относится к моей ситуации", "Not applicable"),
    ],
  },
  {
    id: "studyOffer",
    title: "Есть ли у вас зачисление в американское учебное заведение?",
    en: "Have you been accepted by a U.S. educational institution?",
    options: [
      opt("yes", "Да, зачислен(а)", "Yes, accepted"),
      opt("applying", "Подал(а) заявки", "Applications submitted"),
      opt("planning", "Пока выбираю учебное заведение", "Still choosing a school"),
      opt("no", "Нет", "No"),
    ],
  },
  {
    id: "i20",
    title: "Есть ли у вас форма I-20 или документы для студенческой визы?",
    en: "Do you have Form I-20 or student visa documents?",
    description: "Для большинства академических программ F-1 учебное заведение оформляет Form I-20 после выполнения условий зачисления.",
    descriptionEn: "For most F-1 academic programs, the school issues Form I-20 after enrollment requirements are met.",
    options: [
      opt("yes", "Да, I-20 получена", "Yes, I have Form I-20"),
      opt("pending", "Оформляется", "In progress"),
      opt("no", "Нет", "No"),
      opt("na", "Пока не относится", "Not applicable yet"),
    ],
  },
  {
    id: "funds",
    title: "Сможете ли вы подтвердить средства на поездку, учёбу или проживание?",
    en: "Can you document funds for travel, study or living costs?",
    options: [
      opt("yes", "Да, собственные средства", "Yes, personal funds"),
      opt("sponsor", "Да, есть финансовый спонсор", "Yes, a financial sponsor"),
      opt("some", "Часть средств есть", "Some funds available"),
      opt("no", "Нет", "No"),
      opt("unknown", "Нужно оценить бюджет", "Need to assess the budget"),
    ],
  },
  {
    id: "family",
    title: "Есть ли у вас близкий родственник или партнёр в США?",
    en: "Do you have a close relative or partner in the United States?",
    options: [
      opt("uscitizen", "Супруг(а) — гражданин США", "Spouse is a U.S. citizen"),
      opt("lprspouse", "Супруг(а) — обладатель грин-карты", "Spouse is a green card holder"),
      opt("fiance", "Жених или невеста — гражданин США", "Fiancé(e) is a U.S. citizen"),
      opt("parentchild", "Родитель или ребёнок — гражданин США", "Parent or child is a U.S. citizen"),
      opt("sibling", "Брат или сестра — гражданин США", "Sibling is a U.S. citizen"),
      opt("otherrelative", "Другой родственник или партнёр", "Other relative or partner"),
      opt("none", "Нет", "No"),
    ],
  },
  {
    id: "relationship",
    title: "Каков ваш статус отношений?",
    en: "What is your relationship status?",
    options: [
      opt("married", "В браке", "Married"),
      opt("engaged", "Помолвка с гражданином США", "Engaged to a U.S. citizen"),
      opt("longterm", "Длительные отношения, не в браке", "Long-term relationship, not married"),
      opt("new", "Недавно начали отношения", "New relationship"),
      opt("single", "Нет партнёра", "Single"),
      opt("other", "Другое", "Other"),
    ],
  },
  {
    id: "business",
    title: "Какой вариант лучше описывает ваши бизнес-планы?",
    en: "Which best describes your business plans?",
    options: [
      opt("startup", "Запустить новый бизнес", "Start a new business"),
      opt("existing", "Есть действующий бизнес за рубежом", "I own an existing business abroad"),
      opt("investor", "Инвестировать значительный капитал", "Invest substantial capital"),
      opt("treaty", "Есть гражданство страны с подходящим договором E-1/E-2", "I am a national of a country eligible for an E-1/E-2 treaty"),
      opt("none", "Нет бизнес-планов", "No business plans"),
    ],
  },
  {
    id: "investment",
    title: "Какой объём капитала доступен для инвестиций?",
    en: "How much capital is available for investment?",
    options: [
      opt("under100", "Менее $100 000", "Under $100,000"),
      opt("100-500", "$100 000–$499 999", "$100,000–$499,999"),
      opt("500-800", "$500 000–$799 999", "$500,000–$799,999"),
      opt("800plus", "$800 000 и более", "$800,000 or more"),
      opt("unknown", "Пока не определено", "Not determined yet"),
      opt("none", "Нет капитала для инвестиций", "No investment capital"),
    ],
  },
  {
    id: "talent",
    title: "Есть ли у вас выдающиеся профессиональные достижения?",
    en: "Do you have extraordinary professional achievements?",
    description: "Например, значимые награды, публикации, патенты, ведущая роль, международное признание или доказанный вклад в отрасль.",
    descriptionEn: "Examples include major awards, publications, patents, leading roles, international recognition or documented field contributions.",
    options: [
      opt("international", "Есть международное признание и сильные доказательства", "International recognition with strong evidence"),
      opt("strong", "Есть существенные достижения и подтверждения", "Substantial achievements and evidence"),
      opt("research", "Научные публикации, исследования или патенты", "Research publications, research or patents"),
      opt("potential", "Есть потенциал, но мало доказательств", "Potential, but limited evidence"),
      opt("no", "Нет", "No"),
      opt("unknown", "Не уверен(а)", "Unsure"),
    ],
  },
  {
    id: "transfer",
    title: "Работаете ли вы в международной компании, имеющей офис в США?",
    en: "Do you work for a multinational company with a U.S. office?",
    options: [
      opt("yes", "Да, и возможен перевод в США", "Yes, and a U.S. transfer may be possible"),
      opt("maybe", "Да, но перевод не обсуждался", "Yes, but no transfer has been discussed"),
      opt("no", "Нет", "No"),
    ],
  },
  {
    id: "passport",
    title: "Есть ли у вас действующий паспорт?",
    en: "Do you have a valid passport?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("no", "Нет", "No"),
      opt("renewal", "Находится в процессе обновления", "Being renewed"),
    ],
  },
  {
    id: "visitDuration",
    title: "Как долго вы планируете находиться в США?",
    en: "How long do you plan to stay in the United States?",
    options: [
      opt("short", "До 90 дней", "Up to 90 days"),
      opt("medium", "Несколько месяцев", "Several months"),
      opt("long", "Год или дольше", "A year or longer"),
      opt("permanent", "Постоянно", "Permanently"),
    ],
  },
  {
    id: "travelPurpose",
    title: "Какова цель краткого визита, если вы едете ненадолго?",
    en: "What is the purpose of a short visit, if applicable?",
    options: [
      opt("tourism", "Туризм, друзья или семья", "Tourism, friends or family"),
      opt("business", "Деловые встречи или конференция без обычной работы в США", "Business meetings or conference, not ordinary U.S. employment"),
      opt("medical", "Медицинское лечение", "Medical treatment"),
      opt("work", "Работа с оплатой в США", "Paid work in the United States"),
      opt("study", "Учёба с зачётами или получением степени", "Credit-bearing study or degree program"),
      opt("other", "Другое", "Other"),
    ],
  },
  {
    id: "lottery",
    title: "Рассматриваете ли вы Diversity Visa Lottery (лотерею грин-карт)?",
    en: "Are you considering the Diversity Visa lottery?",
    description: "Участие зависит от страны рождения и актуальных правил конкретного года; образование или квалифицированный опыт также могут иметь значение.",
    descriptionEn: "Eligibility depends on country of birth and the rules for the relevant year; education or qualifying work experience can also matter.",
    options: [
      opt("eligible", "Страна рождения может быть допущена, проверю требования", "My country of birth may qualify; I will check the rules"),
      opt("noteligible", "Похоже, страна рождения не подходит", "My country of birth may not qualify"),
      opt("unknown", "Не знаю", "I do not know"),
      opt("no", "Не интересует", "Not interested"),
    ],
  },
  {
    id: "immigrationHistory",
    title: "Были ли раньше отказы, нарушения визового режима или депортация?",
    en: "Have you had visa refusals, status violations or removal?",
    options: [
      opt("none", "Нет", "No"),
      opt("refusal", "Был отказ в визе", "A visa was refused"),
      opt("overstay", "Было превышение разрешённого срока пребывания", "I overstayed"),
      opt("removal", "Была депортация или removal order", "I was removed or received a removal order"),
      opt("fraud", "Есть вопрос о недостоверных сведениях или документах", "There is an issue involving misrepresentation or documents"),
      opt("unknown", "Не уверен(а)", "Unsure"),
    ],
  },
  {
    id: "status",
    title: "Каков ваш текущий иммиграционный статус в США, если вы уже там?",
    en: "What is your current U.S. immigration status, if you are already there?",
    options: [
      opt("outside", "Я за пределами США", "I am outside the U.S."),
      opt("valid", "Статус действителен", "Status is valid"),
      opt("student", "Студенческий статус F-1/M-1", "F-1/M-1 student status"),
      opt("work", "Рабочий статус", "Employment status"),
      opt("pending", "Есть ожидающее рассмотрения заявление", "Application pending"),
      opt("expired", "Статус истёк или нарушен", "Status expired or was violated"),
    ],
  },
  {
    id: "protection",
    title: "Опасаетесь ли вы преследования или серьёзного вреда при возвращении в свою страну?",
    en: "Do you fear persecution or serious harm if returned to your country?",
    description: "Это чувствительный вопрос. Анкета не определяет наличие оснований для убежища или другой защиты.",
    descriptionEn: "This is a sensitive question. The questionnaire cannot determine eligibility for asylum or other protection.",
    options: [
      opt("yes", "Да, опасаюсь", "Yes, I fear harm"),
      opt("unsure", "Не уверен(а), нужна консультация", "Unsure; I need advice"),
      opt("no", "Нет", "No"),
      opt("skip", "Предпочитаю не отвечать", "Prefer not to answer"),
    ],
  },
];
const ROUTES: QuizRoute[] = [
  {
    id: "h1b",
    title: "H-1B — специалист по специальности",
    titleEn: "H-1B — Specialty Occupation Worker",
    category: "Работа",
    categoryEn: "Employment",
    description:
      "Временная рабочая категория для определённых specialty occupations, обычно требующих профильной степени или эквивалентной квалификации.",
    descriptionEn:
      "A temporary work category for certain specialty occupations, generally requiring a related degree or equivalent qualification.",
    requirements: [
      "Обычно требуется предложение работы от американского работодателя.",
      "Работодатель должен подать соответствующую петицию и соблюдать применимые правила.",
      "Для многих заявлений действует лимит и процедура отбора; существуют исключения для некоторых работодателей.",
      "Квалификация должна соответствовать конкретной должности и применимым требованиям.",
    ],
    requirementsEn: [
      "A U.S. job offer is generally required.",
      "The employer must file the relevant petition and comply with applicable rules.",
      "Many cases are subject to a cap and selection process; some employers are exempt.",
      "The qualification must fit the specific position and applicable requirements.",
    ],
    limitations: [
      "Предложение работы само по себе не гарантирует визу.",
      "Наличие диплома не означает автоматическое соответствие требованиям specialty occupation.",
      "Проверьте актуальные правила USCIS, процедуру отбора и требования работодателя.",
    ],
    limitationsEn: [
      "A job offer alone does not guarantee a visa.",
      "A degree does not automatically establish that the position qualifies as a specialty occupation.",
      "Check current USCIS rules, selection procedures and employer requirements.",
    ],
    officialUrl: "https://www.uscis.gov/working-in-the-united-states/temporary-workers",
  },
  {
    id: "l1",
    title: "L-1 — перевод внутри международной компании",
    titleEn: "L-1 — Intracompany Transferee",
    category: "Работа",
    categoryEn: "Employment",
    description:
      "Временная категория для перевода определённых руководителей, менеджеров или сотрудников со специализированными знаниями в связанную организацию в США.",
    descriptionEn:
      "A temporary category for certain executives, managers or employees with specialized knowledge transferring to a related U.S. organization.",
    requirements: [
      "Нужна квалифицирующая связь между иностранной и американской организациями.",
      "Обычно требуется соответствующий период работы за рубежом в квалифицирующей организации.",
      "Должность в США должна соответствовать требованиям L-1A или L-1B.",
    ],
    requirementsEn: [
      "A qualifying relationship between the foreign and U.S. entities is required.",
      "A qualifying period of employment abroad is generally required.",
      "The U.S. position must meet L-1A or L-1B criteria.",
    ],
    limitations: [
      "Обычное предложение работы от несвязанной компании не подходит.",
      "Работодатель должен подтвердить организационную связь и требования к должности.",
    ],
    limitationsEn: [
      "A regular job offer from an unrelated company does not qualify.",
      "The employer must document the qualifying relationship and position.",
    ],
    officialUrl: "https://www.uscis.gov/working-in-the-united-states/temporary-workers",
  },
  {
    id: "o1",
    title: "O-1 — выдающиеся способности или достижения",
    titleEn: "O-1 — Extraordinary Ability or Achievement",
    category: "Талант и достижения",
    categoryEn: "Talent and achievements",
    description:
      "Временная категория для людей с доказанными выдающимися способностями или достижениями в определённых областях.",
    descriptionEn:
      "A temporary category for people with documented extraordinary ability or achievement in qualifying fields.",
    requirements: [
      "Нужны сильные документальные доказательства достижений по применимым критериям.",
      "Как правило, требуется американский заявитель-петиционер или работодатель и соответствующая работа или деятельность.",
      "Петиция рассматривается с учётом конкретной категории O-1.",
    ],
    requirementsEn: [
      "Strong documentary evidence must meet the applicable criteria.",
      "A U.S. petitioner or employer and qualifying work or activity are generally required.",
      "The petition is assessed under the specific O-1 category.",
    ],
    limitations: [
      "Самооценка таланта или высокий доход сами по себе недостаточны.",
      "Нужны документы, подтверждающие соответствие официальным критериям.",
    ],
    limitationsEn: [
      "A self-assessment of talent or high salary alone is not sufficient.",
      "Evidence must demonstrate that the official criteria are met.",
    ],
    officialUrl:
      "https://www.uscis.gov/working-in-the-united-states/temporary-workers/o-1-visa-individuals-with-extraordinary-ability-or-achievement",
  },
  {
    id: "eb1",
    title: "EB-1 — трудовая иммиграция первой категории",
    titleEn: "EB-1 — Employment-Based First Preference",
    category: "Постоянное проживание",
    categoryEn: "Permanent residence",
    description:
      "Категория иммиграции для некоторых людей с выдающимися способностями, выдающихся профессоров/исследователей и определённых руководителей международных компаний.",
    descriptionEn:
      "An employment-based immigrant category for certain people of extraordinary ability, outstanding professors or researchers, and qualifying multinational executives or managers.",
    requirements: [
      "Необходимо соответствовать требованиям конкретной подкатегории EB-1.",
      "В зависимости от подкатегории могут требоваться работодатель, предложение работы или трудовая петиция.",
      "Нужно учитывать доступность иммиграционной визы и очереди по категории и стране chargeability.",
    ],
    requirementsEn: [
      "You must meet the requirements of the specific EB-1 subcategory.",
      "Depending on the subcategory, an employer, job offer or employment petition may be required.",
      "Immigrant visa availability and category/country queues must be considered.",
    ],
    limitations: [
      "EB-1 не является общей программой для любого квалифицированного специалиста.",
      "Высокая квалификация без доказательств, предусмотренных законом, может быть недостаточна.",
    ],
    limitationsEn: [
      "EB-1 is not a general program for every skilled professional.",
      "High qualifications without legally relevant evidence may be insufficient.",
    ],
    officialUrl: "https://www.uscis.gov/working-in-the-united-states/permanent-workers",
  },
  {
    id: "eb2",
    title: "EB-2 — продвинутая степень или исключительные способности",
    titleEn: "EB-2 — Advanced Degree or Exceptional Ability",
    category: "Постоянное проживание",
    categoryEn: "Permanent residence",
    description:
      "Рабочая иммиграционная категория для некоторых специалистов с продвинутой степенью или исключительными способностями. В отдельных случаях возможен National Interest Waiver.",
    descriptionEn:
      "An employment-based immigrant category for certain professionals with advanced degrees or exceptional ability. A National Interest Waiver may be available in qualifying cases.",
    requirements: [
      "Нужно соответствовать критериям продвинутой степени или исключительных способностей.",
      "Во многих случаях требуется предложение работы и трудовая сертификация, если не применяется исключение.",
      "Для National Interest Waiver необходимо отдельно обосновать критерии национального интереса.",
    ],
    requirementsEn: [
      "You must qualify under the advanced-degree or exceptional-ability criteria.",
      "Many cases require a job offer and labor certification unless an exception applies.",
      "A National Interest Waiver requires a separate showing under its legal criteria.",
    ],
    limitations: [
      "Диплом магистра или PhD сам по себе не гарантирует EB-2 или NIW.",
      "Для NIW важны конкретный план, квалификация и доказательства общественной значимости работы.",
    ],
    limitationsEn: [
      "A master's degree or PhD alone does not guarantee EB-2 or NIW eligibility.",
      "NIW cases depend on the proposed endeavor, qualifications and evidence of its merit and importance.",
    ],
    officialUrl: "https://www.uscis.gov/working-in-the-united-states/permanent-workers",
  },
  {
    id: "eb3",
    title: "EB-3 — квалифицированные работники и специалисты",
    titleEn: "EB-3 — Skilled Workers, Professionals and Other Workers",
    category: "Постоянное проживание",
    categoryEn: "Permanent residence",
    description:
      "Рабочая иммиграционная категория для подходящих специалистов, квалифицированных работников и некоторых других работников при выполнении условий.",
    descriptionEn:
      "An employment-based immigrant category for qualifying professionals, skilled workers and certain other workers.",
    requirements: [
      "Обычно требуется постоянное предложение работы от работодателя в США.",
      "Часто необходимы трудовая сертификация и петиция работодателя.",
      "Квалификация и требования к опыту зависят от подкатегории.",
    ],
    requirementsEn: [
      "A permanent job offer from a U.S. employer is generally required.",
      "Labor certification and an employer petition are often required.",
      "Qualification and experience requirements depend on the subcategory.",
    ],
    limitations: [
      "Процесс может быть длительным из-за трудовой сертификации и иммиграционных очередей.",
      "Работодатель и должность должны соответствовать официальным требованиям.",
    ],
    limitationsEn: [
      "The process can be lengthy because of labor certification and immigrant visa queues.",
      "The employer and position must meet official requirements.",
    ],
    officialUrl: "https://www.uscis.gov/working-in-the-united-states/permanent-workers",
  },
  {
    id: "eb5",
    title: "EB-5 — иммиграция через инвестиции",
    titleEn: "EB-5 — Immigrant Investor Program",
    category: "Инвестиции",
    categoryEn: "Investment",
    description:
      "Иммиграционный маршрут для соответствующих требованиям инвесторов, выполняющих требования к капиталу, инвестиционному проекту и созданию рабочих мест.",
    descriptionEn:
      "An immigrant route for qualifying investors who meet capital, project and job-creation requirements.",
    requirements: [
      "Нужно инвестировать требуемую сумму в соответствующее требованиям коммерческое предприятие.",
      "Необходимо выполнить применимые требования к созданию рабочих мест.",
      "Требуется подтвердить законное происхождение средств и соблюсти требования к документации.",
    ],
    requirementsEn: [
      "The required amount must be invested in a qualifying commercial enterprise.",
      "Applicable job-creation requirements must be met.",
      "The lawful source of funds and required documentation must be established.",
    ],
    limitations: [
      "Размер капитала — только один из критериев и не гарантирует грин-карту.",
      "Требования, суммы, категории проектов и доступность виз нужно проверять по актуальным правилам USCIS.",
    ],
    limitationsEn: [
      "Capital alone is only one criterion and does not guarantee a green card.",
      "Verify current USCIS rules, amounts, project categories and visa availability.",
    ],
    officialUrl:
      "https://www.uscis.gov/working-in-the-united-states/permanent-workers/eb-5-immigrant-investor-program",
  },
  {
    id: "e2",
    title: "E-2 — инвестор по международному договору",
    titleEn: "E-2 — Treaty Investor",
    category: "Бизнес",
    categoryEn: "Business",
    description:
      "Неиммиграционная категория для граждан определённых договорных стран, инвестирующих существенный капитал в реальное действующее предприятие в США.",
    descriptionEn:
      "A nonimmigrant category for nationals of qualifying treaty countries who invest substantial capital in a bona fide U.S. enterprise.",
    requirements: [
      "Гражданство должно соответствовать договорным требованиям E-2.",
      "Инвестиция должна быть существенной с учётом характера бизнеса и находиться под риском коммерческой деятельности.",
      "Заявитель должен развивать и направлять предприятие по применимым правилам.",
    ],
    requirementsEn: [
      "Nationality must meet E-2 treaty requirements.",
      "The investment must be substantial in context and subject to commercial risk.",
      "The applicant must develop and direct the enterprise under the applicable rules.",
    ],
    limitations: [
      "E-2 доступна не гражданам всех стран.",
      "E-2 — не прямой маршрут к грин-карте; продление и статус зависят от соответствия требованиям.",
    ],
    limitationsEn: [
      "E-2 is not available to nationals of every country.",
      "E-2 is not a direct green-card route; continued status depends on meeting its requirements.",
    ],
    officialUrl: "https://travel.state.gov/content/travel/en/us-visas/investor.html",
  },
  {
    id: "f1",
    title: "F-1 — академическая студенческая виза",
    titleEn: "F-1 — Academic Student Visa",
    category: "Учёба",
    categoryEn: "Study",
    description:
      "Студенческая категория для обучения в соответствующем требованиям американском учебном заведении.",
    descriptionEn: "A student category for study at a qualifying U.S. educational institution.",
    requirements: [
      "Нужно быть принято в учебное заведение, имеющее право принимать иностранных студентов.",
      "Для соответствующих программ требуется Form I-20 и регистрация в SEVIS.",
      "Необходимо выполнить финансовые и другие требования и пройти визовую процедуру.",
    ],
    requirementsEn: [
      "You must be accepted by an institution authorized to enroll international students.",
      "Qualifying programs require Form I-20 and SEVIS registration.",
      "You must meet financial and other requirements and complete the visa process.",
    ],
    limitations: [
      "Студенческая виза не является разрешением на свободную работу.",
      "Правила трудоустройства, включая CPT/OPT, имеют отдельные условия.",
      "Виза и статус — разные понятия; проверяйте актуальные инструкции.",
    ],
    limitationsEn: [
      "A student visa is not unrestricted work authorization.",
      "Employment options, including CPT/OPT, have separate conditions.",
      "A visa and immigration status are different concepts; check current instructions.",
    ],
    officialUrl: "https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html",
  },
  {
    id: "j1",
    title: "J-1 — программа обмена",
    titleEn: "J-1 — Exchange Visitor",
    category: "Обмен и стажировка",
    categoryEn: "Exchange and internship",
    description:
      "Категория для участия в утверждённых программах обмена: исследование, преподавание, стажировка, обучение и другие допустимые программы.",
    descriptionEn:
      "A category for approved exchange programs, including research, teaching, internships, training and other qualifying programs.",
    requirements: [
      "Нужно быть принято в программу через уполномоченного спонсора.",
      "Для оформления обычно требуется Form DS-2019 и выполнение требований программы.",
      "Необходимо соблюдать условия соответствующей категории J-1.",
    ],
    requirementsEn: [
      "You must be accepted into a program through an authorized sponsor.",
      "Form DS-2019 and program requirements generally apply.",
      "You must follow the conditions of the relevant J-1 category.",
    ],
    limitations: [
      "Некоторые участники подпадают под требование двухлетнего пребывания в стране проживания; применимость зависит от конкретных обстоятельств.",
      "J-1 не является универсальной рабочей или иммиграционной визой.",
    ],
    limitationsEn: [
      "Some participants are subject to a two-year home-country physical presence requirement, depending on their circumstances.",
      "J-1 is not a general work or immigrant visa.",
    ],
    officialUrl: "https://travel.state.gov/content/travel/en/us-visas/study/exchange.html",
  },
  {
    id: "b1b2",
    title: "B-1/B-2 — деловая поездка или туризм",
    titleEn: "B-1/B-2 — Business or Visitor Visa",
    category: "Краткий визит",
    categoryEn: "Short visit",
    description:
      "Временная категория для допустимых деловых поездок, туризма, посещения семьи и некоторых медицинских целей.",
    descriptionEn:
      "A temporary category for permitted business visits, tourism, family visits and certain medical purposes.",
    requirements: [
      "Цель поездки должна соответствовать разрешённым действиям по категории B.",
      "Нужно пройти процедуру подачи заявления и убедить консульского сотрудника в соответствии требованиям.",
      "Могут потребоваться подтверждения цели поездки, финансов и намерения покинуть США после визита.",
    ],
    requirementsEn: [
      "The purpose of travel must fit activities permitted under the B category.",
      "You must apply and establish eligibility to the consular officer.",
      "Evidence of travel purpose, finances and intent to depart may be requested.",
    ],
    limitations: [
      "B-1/B-2 не разрешает обычную работу в США.",
      "Для полноценной учёбы и постоянного проживания нужны другие категории.",
      "Принадлежность к Visa Waiver Program зависит от гражданства и дополнительных условий.",
    ],
    limitationsEn: [
      "B-1/B-2 does not authorize ordinary employment in the United States.",
      "Full-time study and permanent residence require other categories.",
      "Visa Waiver Program eligibility depends on nationality and additional conditions.",
    ],
    officialUrl: "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html",
  },
  {
    id: "esta",
    title: "Visa Waiver Program / ESTA",
    titleEn: "Visa Waiver Program / ESTA",
    category: "Краткий визит",
    categoryEn: "Short visit",
    description:
      "Для подходящих граждан стран-участниц программа может позволять деловые или туристические поездки до 90 дней с предварительным разрешением ESTA.",
    descriptionEn:
      "Eligible nationals of participating countries may travel for permitted business or tourism visits of up to 90 days with approved ESTA.",
    requirements: [
      "Нужно иметь гражданство страны, участвующей в Visa Waiver Program.",
      "Требуется одобренное ESTA и соблюдение правил программы.",
      "Цель поездки должна быть допустимой, а путешественник должен соответствовать всем применимым требованиям.",
    ],
    requirementsEn: [
      "You must be a national of a Visa Waiver Program country.",
      "Approved ESTA and compliance with program rules are required.",
      "The purpose of travel must be permitted and all applicable requirements must be met.",
    ],
    limitations: [
      "ESTA не является визой и не гарантирует допуск на границе.",
      "Программа не разрешает работу или постоянное проживание.",
      "Некоторые поездки в определённые страны и другие обстоятельства могут исключать право на VWP.",
    ],
    limitationsEn: [
      "ESTA is not a visa and does not guarantee admission at the border.",
      "The program does not authorize employment or permanent residence.",
      "Certain travel history and other circumstances may make a traveler ineligible for VWP.",
    ],
    officialUrl:
      "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visa-waiver-program.html",
  },
  {
    id: "family",
    title: "Семейная иммиграция",
    titleEn: "Family-Based Immigration",
    category: "Семья",
    categoryEn: "Family",
    description:
      "Путь к постоянному проживанию для определённых родственников граждан США и обладателей грин-карты.",
    descriptionEn:
      "A permanent residence route for qualifying relatives of U.S. citizens and lawful permanent residents.",
    requirements: [
      "Спонсор должен иметь подходящий иммиграционный статус и соответствовать требованиям категории.",
      "Родство или брак необходимо подтвердить документами.",
      "В большинстве случаев требуется петиция; могут применяться финансовые требования и визовые очереди.",
    ],
    requirementsEn: [
      "The sponsor must have qualifying immigration status and meet category requirements.",
      "The family relationship or marriage must be documented.",
      "A petition is generally required; financial rules and visa queues may apply.",
    ],
    limitations: [
      "Не все родственники имеют право на семейную иммиграцию.",
      "Для категорий предпочтения возможны длительные очереди; сроки зависят от категории и страны.",
      "Брак сам по себе не гарантирует одобрения.",
    ],
    limitationsEn: [
      "Not every relative qualifies for family immigration.",
      "Preference categories may have long queues depending on category and country.",
      "Marriage alone does not guarantee approval.",
    ],
    officialUrl: "https://www.uscis.gov/family",
  },
  {
    id: "k1",
    title: "K-1 — виза жениха или невесты гражданина США",
    titleEn: "K-1 — Fiancé(e) of a U.S. Citizen",
    category: "Семья и отношения",
    categoryEn: "Family and relationships",
    description:
      "Неиммиграционная виза для подходящего жениха или невесты гражданина США с целью заключить брак в США в установленный срок.",
    descriptionEn:
      "A nonimmigrant visa for a qualifying fiancé(e) of a U.S. citizen to marry in the United States within the required period.",
    requirements: [
      "Петицию подаёт гражданин США.",
      "Нужно выполнить требования к отношениям, встрече и намерению вступить в брак, если применимо.",
      "После въезда необходимо соблюдать установленный законом порядок дальнейшего оформления.",
    ],
    requirementsEn: [
      "The petition is filed by the U.S. citizen.",
      "Relationship, meeting and intent-to-marry requirements must be met where applicable.",
      "After entry, the required subsequent immigration process must be followed.",
    ],
    limitations: [
      "K-1 предназначена для брака с гражданином США, а не с любым обладателем грин-карты.",
      "Необходимо соблюдать сроки и правила последующего оформления статуса.",
    ],
    limitationsEn: [
      "K-1 is for marriage to a U.S. citizen, not any green card holder.",
      "Timing and subsequent status procedures must be followed.",
    ],
    officialUrl:
      "https://travel.state.gov/content/travel/en/us-visas/immigrate/family-immigration/fiancee-visa.html",
  },
  {
    id: "dv",
    title: "Diversity Visa — лотерея грин-карт",
    titleEn: "Diversity Visa — Green Card Lottery",
    category: "Постоянное проживание",
    categoryEn: "Permanent residence",
    description:
      "Ежегодная программа, если она проводится и применима к заявителю, для граждан стран с исторически низким уровнем иммиграции в США.",
    descriptionEn:
      "An annual program, when conducted and applicable, for people from countries with historically lower rates of immigration to the United States.",
    requirements: [
      "Право на участие обычно связано со страной рождения и официальным списком соответствующего года.",
      "Требуется выполнить критерии образования или квалифицирующего опыта работы.",
      "Даже отбор не гарантирует выдачу визы: нужны доступность визы и выполнение всех требований.",
    ],
    requirementsEn: [
      "Eligibility is generally tied to country of birth and the official list for that year.",
      "Education or qualifying work experience criteria must be met.",
      "Selection does not guarantee a visa; availability and all other requirements still apply.",
    ],
    limitations: [
      "Правила и сроки меняются по годам; используйте только официальный сайт Государственного департамента.",
      "Остерегайтесь мошенников и платных обещаний гарантированного выигрыша.",
    ],
    limitationsEn: [
      "Rules and dates vary by year; use the official Department of State website.",
      "Beware of scams and paid promises of guaranteed selection.",
    ],
    officialUrl:
      "https://travel.state.gov/content/travel/en/us-visas/immigrate/diversity-visa-program-entry.html",
  },
  {
    id: "asylum",
    title: "Убежище и гуманитарная защита",
    titleEn: "Asylum and Humanitarian Protection",
    category: "Защита",
    categoryEn: "Protection",
    description:
      "Информация о возможных путях защиты для людей, которые опасаются преследования и могут соответствовать установленным законом критериям.",
    descriptionEn:
      "Information about possible protection routes for people who fear persecution and may meet the legal criteria.",
    requirements: [
      "Основания защиты оцениваются индивидуально с учётом фактов и применимого законодательства.",
      "Важны обстоятельства, доказательства и соблюдение процедурных правил.",
      "Для некоторых процедур существенны место нахождения заявителя и сроки подачи.",
    ],
    requirementsEn: [
      "Protection claims are assessed individually based on facts and applicable law.",
      "Circumstances, evidence and procedural rules are important.",
      "Location and filing deadlines can matter for some procedures.",
    ],
    limitations: [
      "Эта анкета не определяет право на убежище и не заменяет юридическую помощь.",
      "Не делайте вывод о наличии или отсутствии оснований только по гражданству или одному ответу.",
      "Если вопрос срочный, обратитесь к квалифицированному иммиграционному адвокату или аккредитованному представителю.",
    ],
    limitationsEn: [
      "This questionnaire cannot determine asylum eligibility or replace legal advice.",
      "Do not infer eligibility or ineligibility from nationality or one answer.",
      "For urgent issues, contact a qualified immigration attorney or accredited representative.",
    ],
    officialUrl: "https://www.uscis.gov/humanitarian/refugees-and-asylum/asylum",
  },
  {
    id: "change",
    title: "Изменение или продление статуса в США",
    titleEn: "Change or Extension of Status in the U.S.",
    category: "Статус в США",
    categoryEn: "U.S. status",
    description:
      "Информация о возможности запросить изменение или продление определённых неиммиграционных статусов, если заявитель соответствует требованиям.",
    descriptionEn:
      "Information about requesting a change or extension of certain nonimmigrant statuses when the applicant qualifies.",
    requirements: [
      "Доступность процедуры зависит от текущего статуса, обстоятельств и категории.",
      "Заявление может потребоваться подать до истечения разрешённого пребывания.",
      "Нужно проверить применимые формы, сроки и ограничения.",
    ],
    requirementsEn: [
      "Availability depends on current status, circumstances and category.",
      "An application may need to be filed before authorized stay expires.",
      "Applicable forms, deadlines and restrictions must be checked.",
    ],
    limitations: [
      "Не каждый статус можно изменить или продлить.",
      "Некоторые нарушения могут иметь серьёзные последствия; анкета не оценивает правовую ситуацию.",
    ],
    limitationsEn: [
      "Not every status can be changed or extended.",
      "Some violations can have serious consequences; this questionnaire does not assess legal status.",
    ],
    officialUrl: "https://www.uscis.gov/visit-the-united-states/extend-your-stay",
  },
];
const tRu = {
  title: "Навигатор иммиграции в США",
  subtitle:
    "Ответьте на вопросы, чтобы изучить возможные визовые маршруты, основные условия и официальные источники для дальнейшей проверки.",
  reset: "Сбросить ответы",
  progress: "Прогресс",
  of: "из",
  questions: "вопросов",
  allQuestions: "Ваша ситуация",
  answered: "Заполнено",
  notAnswered: "Не заполнено",
  choose: "Выберите ответ",
  showResults: "Показать подходящие маршруты",
  results: "Возможные маршруты",
  resultsDescription:
    "Маршруты отсортированы по ориентировочному соответствию вашим ответам.",
  scoreDisclaimer:
    "Баллы — ориентир для навигации, а не вероятность одобрения и не юридическое заключение. Окончательные требования определяют USCIS и Государственный департамент США.",
  noResults: "Пока нет подходящих результатов",
  noResultsDescription:
    "Ответьте на вопросы о цели поездки, работе, образовании, семье и финансах. Не все юридические критерии можно определить по краткой анкете.",
  top: "Наиболее подходящий",
  requirements: "Основные требования",
  limitations: "Ограничения и что проверить",
  official: "Официальные требования",
  showAll: "Показать все маршруты",
  showFewer: "Показать меньше",
  noticeTitle: "Важная информация",
  noticeText:
    "Иммиграционные правила США меняются. Перед подачей проверяйте актуальные условия, формы, сборы, сроки и доступность маршрута на официальных сайтах.",
  rulesLink: "Официальный визовый справочник США",
  passportTitle: "Проверьте требования для въезда",
  passportText:
    "Виза или ESTA зависят от гражданства, цели поездки и индивидуальных обстоятельств. Одобрение ESTA или наличие визы не гарантирует допуск на границе.",
  historyTitle: "Предыдущие отказы или нарушения",
  historyText:
    "Отказы, превышение срока пребывания, депортация и вопросы о недостоверных сведениях могут иметь серьёзные последствия. Не скрывайте обстоятельства и получите квалифицированную консультацию при необходимости.",
  expiredTitle: "Истёкший статус или неясное положение",
  expiredText:
    "Если срок разрешённого пребывания истёк или ваш статус неясен, не полагайтесь на общие результаты анкеты. Проверьте официальные требования и оперативно обратитесь к квалифицированному специалисту.",
  protectionTitle: "Защита и гуманитарные вопросы",
  protectionText:
    "Если вы опасаетесь преследования или серьёзного вреда при возвращении, изучите официальную информацию и обратитесь за квалифицированной юридической помощью. Этот инструмент не оценивает обоснованность заявления.",
  generalDisclaimer:
    "Инструмент предназначен для общей навигации и не является иммиграционной или юридической консультацией. Баллы не отражают вероятность одобрения. Проверяйте актуальные правила на официальных сайтах правительства США.",
  footer: "Вернуться к World Navigator",
};

const tEn = {
  title: "U.S. Immigration Navigator",
  subtitle:
    "Answer the questions to explore possible visa routes, key requirements and official sources for further checks.",
  reset: "Reset answers",
  progress: "Progress",
  of: "of",
  questions: "questions",
  allQuestions: "Your situation",
  answered: "Answered",
  notAnswered: "Not answered",
  choose: "Choose an answer",
  showResults: "Show possible routes",
  results: "Possible routes",
  resultsDescription:
    "Routes are sorted by indicative fit with your answers.",
  scoreDisclaimer:
    "Scores are navigation aids, not approval probabilities or legal advice. USCIS and the U.S. Department of State set the definitive requirements.",
  noResults: "No matching results yet",
  noResultsDescription:
    "Answer questions about your goals, work, education, family and funds. A short questionnaire cannot assess every legal criterion.",
  top: "Best match",
  requirements: "Main requirements",
  limitations: "Limitations and checks",
  official: "Official requirements",
  showAll: "Show all routes",
  showFewer: "Show fewer",
  noticeTitle: "Important information",
  noticeText:
    "U.S. immigration rules change. Check current requirements, forms, fees, timelines and route availability on official websites before applying.",
  rulesLink: "Official U.S. visa information",
  passportTitle: "Check entry requirements",
  passportText:
    "A visa or ESTA depends on nationality, purpose of travel and individual circumstances. ESTA approval or a visa does not guarantee admission at the border.",
  historyTitle: "Previous refusals or violations",
  historyText:
    "Refusals, overstays, removal and misrepresentation issues can have serious consequences. Disclose circumstances truthfully and seek qualified advice when needed.",
  expiredTitle: "Expired status or unclear situation",
  expiredText:
    "If your authorized stay has expired or your status is unclear, do not rely on general questionnaire results. Check official requirements and promptly seek qualified assistance.",
  protectionTitle: "Protection and humanitarian matters",
  protectionText:
    "If you fear persecution or serious harm on return, consult official information and qualified legal assistance. This tool does not assess the merits of a claim.",
  generalDisclaimer:
    "This tool provides general navigation and is not immigration or legal advice. Scores do not represent the probability of approval. Check current rules on official U.S. government websites.",
  footer: "Back to World Navigator",
};

function clampScore(score: number, max = 95) {
  return Math.max(0, Math.min(score, max));
}

const E2_TREATY_CITIZENSHIPS = new Set([
  "ua",
  "kz",
  "am",
  "ge",
  "ph",
  "mx",
  "gb",
  "de",
  "fr",
  "ca",
  "au",
  "nz",
  "jp",
  "kr",
]);

const VWP_CITIZENSHIPS = new Set(["gb", "de", "fr", "au", "nz", "jp", "kr"]);

const DV_COMMONLY_INELIGIBLE = new Set([
  "in",
  "cn",
  "mx",
  "ph",
  "br",
  "gb",
  "ca",
  "kr",
]);

function getRouteScore(id: string, a: Answers): number {
  const goal = a.goal;
  let score = 0;

  const job = a.jobOffer === "yes";
  const interviewing = a.jobOffer === "interview";
  const sponsor = a.sponsor === "yes";
  const potentialSponsor = ["possible", "unknown"].includes(a.sponsor);
  const selfPetition = a.sponsor === "self";

  const hasDegree = ["bachelor", "master", "phd"].includes(a.education);
  const advancedDegree = ["master", "phd"].includes(a.education);
  const experienced = ["2-4", "5-9", "10plus"].includes(a.workExperience);
  const highlyExperienced = ["5-9", "10plus"].includes(a.workExperience);

  const strongEnglish = ["advanced", "fluent", "test"].includes(a.english);
  const someEnglish = ["intermediate", "advanced", "fluent", "test"].includes(
    a.english
  );
  const hasFunds = ["yes", "sponsor"].includes(a.funds);
  const someFunds = ["yes", "sponsor", "some"].includes(a.funds);
  const validPassport = a.passport === "yes";
  const USCitizenPartner = a.family === "uscitizen";
  const achievement = ["international", "strong", "research"].includes(
    a.talent
  );
  const seriousHistory = ["overstay", "removal", "fraud"].includes(
    a.immigrationHistory
  );
  const statusProblem = a.status === "expired" || a.residence === "usexpired";
  const STEM = ["it", "engineering", "science"].includes(a.occupation);
  const highSalary = ["90-150", "150plus"].includes(a.salary);

  switch (id) {
    case "o1": {
      const talentRelevantGoal =
        ["work", "settle", "talent", "business"].includes(goal) ||
        (goal === "study" && achievement);
      if (!talentRelevantGoal) return 0;
      if (a.talent === "no") return 0;

      score = goal === "talent" ? 26 : achievement ? 20 : 10;
      if (a.talent === "international") score += 54;
      if (a.talent === "strong") score += 45;
      if (a.talent === "research") score += 40;
      if (a.talent === "potential") score += 16;
      if (a.education === "phd") score += 4;
      if (experienced) score += 4;
      if (["science", "arts", "it", "health", "business"].includes(a.occupation)) {
        score += 7;
      }
      if (job || sponsor) score += 6;
      if (selfPetition) score += 3;
      if (validPassport) score += 2;
      if (statusProblem) score -= 14;
      if (seriousHistory) score -= 10;
      return clampScore(score, 92);
    }

    case "eb1": {
      const eb1Goal =
        ["work", "settle", "talent", "business"].includes(goal) ||
        (goal === "study" && achievement);
      if (!eb1Goal) return 0;
      if (
        !achievement &&
        a.transfer !== "yes" &&
        !(goal === "talent" && a.talent === "potential")
      ) {
        return 0;
      }

      score = goal === "talent" ? 22 : 16;
      if (a.talent === "international") score += 52;
      if (a.talent === "strong") score += 38;
      if (a.talent === "research") score += 36;
      if (a.talent === "potential") score += 6;
      if (a.transfer === "yes") score += 28;
      if (a.transfer === "maybe") score += 10;
      if (a.education === "phd") score += 6;
      if (highlyExperienced) score += 5;
      if (["science", "arts", "it", "health", "business"].includes(a.occupation)) {
        score += 5;
      }
      if (selfPetition && achievement) score += 7;
      if (validPassport) score += 2;
      if (statusProblem) score -= 14;
      if (seriousHistory) score -= 10;
      return clampScore(score, 90);
    }

    case "eb2": {
      if (!["work", "settle", "talent"].includes(goal)) return 0;
      const niwTrack =
        achievement &&
        ["it", "engineering", "science", "health", "business"].includes(
          a.occupation
        );
      const bachelorPlusFive = a.education === "bachelor" && highlyExperienced;
      if (!advancedDegree && !bachelorPlusFive && !niwTrack) return 0;

      score = 16;
      if (advancedDegree) score += 24;
      else if (bachelorPlusFive) score += 18;
      if (a.talent === "international") score += 28;
      if (a.talent === "strong") score += 24;
      if (a.talent === "research") score += 24;
      if (selfPetition || niwTrack) score += 10;
      if (job) score += 8;
      if (sponsor) score += 6;
      if (experienced) score += 5;
      if (STEM || a.occupation === "health") score += 5;
      if (statusProblem) score -= 14;
      if (seriousHistory) score -= 10;
      return clampScore(score, 85);
    }

    case "h1b": {
      const h1bGoal =
        ["work", "settle"].includes(goal) ||
        (goal === "talent" && job && hasDegree);
      if (!h1bGoal) return 0;
      if (a.occupation === "none") return 0;
      score = 10;
      if (job) score += 24;
      else if (interviewing) score += 12;
      else if (a.jobOffer === "searching") score += 4;
      if (sponsor) score += 22;
      else if (potentialSponsor) score += 8;
      if (hasDegree) score += 18;
      else if (a.workExperience === "10plus") score += 12;
      if (advancedDegree) score += 5;
      if (STEM) score += 7;
      if (experienced) score += 5;
      if (highSalary) score += 5;
      if (strongEnglish) score += 3;

      if (!hasDegree && a.workExperience !== "10plus") score = Math.min(score, 22);
      if (a.jobOffer === "no" && a.sponsor === "no") score = Math.min(score, 24);
      if (a.jobOffer === "no") score -= 12;
      if (a.sponsor === "no") score -= 10;
      if (statusProblem) score -= 15;
      if (seriousHistory) score -= 10;
      return clampScore(score);
    }

    case "l1": {
      if (!["work", "settle", "business"].includes(goal)) return 0;
      if (a.transfer === "no" && a.business !== "existing") return 0;
      score = 18;
      if (a.transfer === "yes") score += 34;
      if (a.transfer === "maybe") score += 14;
      if (a.business === "existing") score += 24;
      if (highlyExperienced) score += 12;
      else if (experienced) score += 7;
      if (a.occupation === "business") score += 7;
      if (job) score += 3;
      if (a.workExperience === "none") score = Math.min(score, 15);
      if (statusProblem) score -= 12;
      if (seriousHistory) score -= 8;
      return clampScore(score);
    }

    case "eb3": {
      if (!["work", "settle"].includes(goal)) return 0;
      if (a.occupation === "none") return 0;
      score = 10;
      if (job) score += 24;
      else if (interviewing) score += 12;
      if (sponsor) score += 20;
      else if (potentialSponsor) score += 7;
      if (hasDegree) score += 10;
      if (experienced) score += 10;
      if (highlyExperienced) score += 4;
      if (
        a.occupation === "trade" ||
        a.occupation === "health" ||
        a.occupation === "engineering"
      ) {
        score += 5;
      }
      if (a.jobOffer === "no" && a.sponsor === "no") score = Math.min(score, 24);
      if (a.jobOffer === "no") score -= 12;
      if (a.sponsor === "no") score -= 10;
      if (statusProblem) score -= 15;
      if (seriousHistory) score -= 8;
      return clampScore(score);
    }

    case "eb5": {
      if (!["business", "settle"].includes(goal)) return 0;
      score = 8;
      if (a.investment === "800plus") score += 46;
      if (a.investment === "500-800") score += 15;
      if (a.investment === "100-500") score += 5;
      if (a.business === "investor") score += 15;
      if (a.business === "existing" || a.business === "startup") score += 5;
      if (hasFunds) score += 8;
      if (a.investment === "none" || a.funds === "no") score -= 24;
      if (statusProblem) score -= 12;
      if (seriousHistory) score -= 10;
      return clampScore(score);
    }

    case "e2": {
      if (goal !== "business") return 0;
      if (!["treaty", "startup", "existing", "investor"].includes(a.business)) {
        return 0;
      }
      const hasTreatyNationality =
        a.business === "treaty" ||
        (Boolean(a.citizenship) && E2_TREATY_CITIZENSHIPS.has(a.citizenship));

      score = 12;
      if (hasTreatyNationality) score += 28;
      if (a.business === "startup" || a.business === "existing") score += 18;
      if (a.business === "investor") score += 18;
      if (["100-500", "500-800", "800plus"].includes(a.investment)) {
        score += 20;
      }
      if (a.investment === "under100") score += 6;
      if (hasFunds) score += 8;

      if (
        a.citizenship &&
        !["unknown", "other"].includes(a.citizenship) &&
        !hasTreatyNationality
      ) {
        score = Math.min(score, 15);
      } else if (a.citizenship === "unknown" || a.citizenship === "other") {
        score -= 5;
      }
      if (a.investment === "none" || a.funds === "no") score -= 20;
      if (statusProblem) score -= 12;
      if (seriousHistory) score -= 10;
      return clampScore(score);
    }

    case "f1": {
      const f1Secondary =
        goal === "work" &&
        a.age === "18-24" &&
        !achievement &&
        a.funds !== "no";
      if (goal !== "study" && !f1Secondary) return 0;

      score = goal === "study" ? 14 : 8;
      if (a.studyOffer === "yes") score += 25;
      else if (a.studyOffer === "applying") score += 14;
      else if (a.studyOffer === "planning") score += 5;
      if (a.i20 === "yes") score += 24;
      else if (a.i20 === "pending") score += 12;
      if (hasFunds) score += 16;
      else if (a.funds === "some") score += 5;
      if (validPassport) score += 5;
      if (hasDegree) score += 3;
      if (a.studyOffer === "no") score -= 8;
      if (a.i20 === "no") score -= 5;
      if (a.funds === "no") score = Math.min(score, 25);
      if (a.passport === "no") score -= 20;
      if (statusProblem) score -= 18;
      if (seriousHistory) score -= 10;
      return clampScore(score);
    }

    case "j1": {
      const j1Relevant =
        goal === "exchange" ||
        (goal === "study" && a.funds === "no") ||
        (goal === "work" && a.age === "18-24" && !achievement);
      if (!j1Relevant) return 0;

      score = goal === "exchange" ? 16 : 10;
      if (hasDegree) score += 10;
      if (experienced) score += 8;
      if (
        a.occupation === "science" ||
        a.occupation === "education" ||
        a.occupation === "health" ||
        a.occupation === "it"
      ) {
        score += 10;
      }
      if (someEnglish) score += 6;
      if (hasFunds) score += 6;
      if (validPassport) score += 5;
      if (a.studyOffer === "yes" || a.studyOffer === "applying") score += 10;
      if (a.passport === "no") score -= 18;
      if (statusProblem) score -= 15;
      if (seriousHistory) score -= 10;
      return clampScore(score);
    }

    case "b1b2": {
      if (goal !== "visit") return 0;
      if (a.visitDuration === "permanent") return 0;
      if (a.travelPurpose === "work" || a.travelPurpose === "study") return 0;
      score = 28;
      if (validPassport) score += 15;
      if (someFunds) score += 12;
      if (a.visitDuration === "short") score += 10;
      if (a.residence === "outside") score += 5;
      if (
        a.travelPurpose === "tourism" ||
        a.travelPurpose === "business" ||
        a.travelPurpose === "medical"
      ) {
        score += 8;
      }
      if (a.travelPurpose === "other") score -= 3;
      if (a.funds === "no") score -= 15;
      if (a.passport === "no") score -= 25;
      if (a.passport === "renewal") score -= 8;
      if (seriousHistory) score -= 15;
      if (a.immigrationHistory === "refusal") score -= 10;
      if (statusProblem) score -= 12;
      return clampScore(score, 85);
    }

    case "esta": {
      if (goal !== "visit") return 0;
      if (a.visitDuration !== "short") return 0;
      if (!VWP_CITIZENSHIPS.has(a.citizenship)) return 0;
      if (a.travelPurpose === "work" || a.travelPurpose === "study") return 0;
      score = 38;
      if (validPassport) score += 18;
      if (a.travelPurpose === "tourism" || a.travelPurpose === "business") {
        score += 8;
      }
      if (someFunds) score += 5;
      if (seriousHistory) score = Math.min(score, 12);
      if (a.immigrationHistory === "refusal") score = Math.min(score, 22);
      if (a.passport === "no") score -= 25;
      return clampScore(score, 85);
    }

    case "family": {
      if (!["family", "settle"].includes(goal)) return 0;
      if (a.family === "none" || !a.family) return 0;
      score = 20;
      if (a.family === "uscitizen") score += 35;
      if (a.family === "lprspouse") score += 30;
      if (a.family === "parentchild") score += 20;
      if (a.family === "sibling") score += 10;
      if (a.family === "otherrelative") score += 5;
      if (a.relationship === "married") score += 10;
      if (validPassport) score += 3;
      if (hasFunds) score += 3;
      if (seriousHistory) score -= 15;
      if (statusProblem) score -= 12;
      return clampScore(score, 90);
    }

    case "k1": {
      if (!["family", "settle"].includes(goal)) return 0;
      if (a.family !== "fiance" && a.relationship !== "engaged") return 0;
      score = 25;
      if (USCitizenPartner) score += 30;
      if (a.family === "fiance") score += 25;
      if (a.relationship === "engaged") score += 15;
      if (validPassport) score += 5;
      if (seriousHistory) score -= 15;
      if (statusProblem) score -= 10;
      return clampScore(score, 90);
    }

    case "dv": {
      if (!["settle", "work", "talent"].includes(goal)) return 0;
      if (a.lottery === "no" || a.lottery === "noteligible") return 0;
      score = 18;
      if (a.lottery === "eligible") score += 24;
      if (a.lottery === "unknown") score += 8;
      if (
        ["school", "vocational", "bachelor", "master", "phd"].includes(
          a.education
        )
      ) {
        score += 10;
      }
      if (["2-4", "5-9", "10plus"].includes(a.workExperience)) score += 5;
      if (validPassport) score += 3;
      if (a.citizenship && DV_COMMONLY_INELIGIBLE.has(a.citizenship)) {
        score = Math.min(score, 18);
      }
      if (a.education === "none" && !["2-4", "5-9", "10plus"].includes(a.workExperience)) {
        score = Math.min(score, 15);
      }
      if (seriousHistory) score -= 12;
      return clampScore(score, 62);
    }

    case "asylum": {
      if (goal !== "protection" && !["yes", "unsure"].includes(a.protection)) {
        return 0;
      }
      score = a.protection === "yes" ? 65 : 35;
      if (a.protection === "skip") score = goal === "protection" ? 25 : 0;
      if (
        a.residence === "uslegal" ||
        a.residence === "usstudent" ||
        a.residence === "uswork" ||
        a.residence === "uspending"
      ) {
        score += 8;
      }
      if (a.residence === "outside") score -= 15;
      if (a.residence === "usexpired") score += 2;
      if (a.protection === "no" && goal !== "protection") return 0;
      return clampScore(score, 75);
    }

    case "change": {
      if (
        ![
          "uslegal",
          "usstudent",
          "uswork",
          "uspending",
          "usexpired",
        ].includes(a.residence) &&
        !["valid", "student", "work", "pending", "expired"].includes(a.status)
      ) {
        return 0;
      }
      score = 18;
      if (a.residence === "uslegal" || a.status === "valid") score += 18;
      if (a.residence === "usstudent" || a.status === "student") score += 15;
      if (a.residence === "uswork" || a.status === "work") score += 15;
      if (a.residence === "uspending" || a.status === "pending") score += 8;
      if (a.residence === "usexpired" || a.status === "expired") {
        score = Math.min(score, 18);
      }
      if (seriousHistory) score -= 15;
      if (goal === "settle" || goal === "work" || goal === "study") score += 5;
      return clampScore(score, 80);
    }

    default:
      return 0;
  }
}

function evaluateUsRoute(
  id: string,
  a: Answers,
  isEnglish: boolean
): RouteEvaluation {
  const score = getRouteScore(id, a);
  const met: string[] = [];
  const missing: string[] = [];
  const blockers: string[] = [];
  const text = (ru: string, en: string) => (isEnglish ? en : ru);

  if (a.passport === "yes") {
    met.push(text("Действующий паспорт", "Valid passport"));
  } else if (a.passport === "no") {
    blockers.push(text("Нет действующего паспорта", "No valid passport"));
  } else if (a.passport === "renewal") {
    missing.push(
      text("Паспорт в процессе обновления", "Passport is being renewed")
    );
  }

  if (a.status === "expired" || a.residence === "usexpired") {
    blockers.push(
      text(
        "Истёкший или нарушенный статус в США",
        "Expired or violated U.S. status"
      )
    );
  }

  if (
    a.immigrationHistory &&
    !["none", "unknown", ""].includes(a.immigrationHistory)
  ) {
    blockers.push(
      text(
        "Отказы или миграционные нарушения в истории (нужно раскрывать в анкете)",
        "Prior visa refusal or immigration violation (must be disclosed)"
      )
    );
  }

  const hasDegree = ["bachelor", "master", "phd"].includes(a.education);
  const experienced = ["2-4", "5-9", "10plus"].includes(a.workExperience);
  const highlyExperienced = ["5-9", "10plus"].includes(a.workExperience);
  const achievement = ["international", "strong", "research"].includes(
    a.talent
  );
  const treatyCitizen =
    a.business === "treaty" ||
    (Boolean(a.citizenship) && E2_TREATY_CITIZENSHIPS.has(a.citizenship));

  switch (id) {
    case "o1": {
      met.push(
        text(
          "Не требуется диплом вуза и не нужны деньги на I-20",
          "No university degree or F-1 tuition proof-of-funds required"
        )
      );
      if (achievement) {
        met.push(
          text(
            "Есть база достижений для визы талантов O-1A/B",
            "Strong achievement basis for O-1 extraordinary ability criteria"
          )
        );
      } else {
        missing.push(
          text(
            "Нужны доказательства минимум по 3 из 8 критериев USCIS (метрики, СМИ, награды, жюри, высокая роль)",
            "Must document at least 3 of 8 USCIS O-1 criteria (traction, press, awards, judging, critical role)"
          )
        );
      }
      if (a.jobOffer === "yes" || a.sponsor === "yes") {
        met.push(
          text(
            "Есть американский работодатель или петиционер",
            "U.S. employer or petitioner identified"
          )
        );
      } else {
        missing.push(
          text(
            "Нужен американский работодатель, агент или собственная US-компания как петиционер",
            "Requires a U.S. employer, agent, or founder-owned U.S. company as petitioner"
          )
        );
      }
      break;
    }

    case "eb1": {
      if (achievement) {
        met.push(
          text(
            "Возможна полная самопетиция (EB-1A) на грин-карту без работодателя и диплома",
            "EB-1A allows full green card self-petition without an employer or degree"
          )
        );
      }
      if (a.transfer === "yes") {
        met.push(
          text(
            "Подходит перевод руководителя/менеджера международной компании (EB-1C)",
            "Qualifying multinational manager/executive transfer track (EB-1C)"
          )
        );
      }
      if (!achievement && a.transfer !== "yes") {
        blockers.push(
          text(
            "Пока не отмечены сильные доказанные достижения (EB-1A) или перевод менеджера (EB-1C)",
            "No strong documented achievements (EB-1A) or executive transfer (EB-1C) indicated yet"
          )
        );
      } else {
        missing.push(
          text(
            "Очень высокая планка EB-1A: ≥3 из 10 критериев USCIS + подтверждённое признание",
            "High EB-1A bar: 3+ of 10 USCIS criteria + sustained national/international acclaim"
          )
        );
      }
      break;
    }

    case "eb2": {
      met.push(
        text(
          "По ветке NIW возможна самопетиция без работодателя и PERM",
          "EB-2 NIW allows self-petition without employer PERM labor certification"
        )
      );
      if (["master", "phd"].includes(a.education)) {
        met.push(
          text(
            "Степень магистра или PhD подходит под EB-2",
            "Master's or PhD degree qualifies under EB-2"
          )
        );
      } else if (a.education === "bachelor" && highlyExperienced) {
        met.push(
          text(
            "Бакалавр + 5+ лет опыта эквивалентны продвинутой степени для EB-2",
            "Bachelor's + 5+ yrs progressive experience qualifies for EB-2"
          )
        );
      } else if (achievement) {
        missing.push(
          text(
            "Без Master/PhD нужно доказать Exceptional Ability (≥3 из 7 критериев USCIS) для NIW",
            "Without Master/PhD, must prove Exceptional Ability (3+ of 7 USCIS criteria) for NIW"
          )
        );
      } else {
        blockers.push(
          text(
            "Не хватает степени Master/PhD (или Bachelor + 5 лет опыта) либо Exceptional Ability",
            "Missing Master/PhD (or Bachelor + 5 yrs experience) or Exceptional Ability proof"
          )
        );
      }
      if (!a.jobOffer || a.jobOffer === "no") {
        missing.push(
          text(
            "Без оффера подходит только ветка National Interest Waiver (обоснование пользы для США)",
            "Without a job offer, only National Interest Waiver (national importance plan) works"
          )
        );
      }
      break;
    }

    case "h1b": {
      if (hasDegree) {
        met.push(
          text(
            "Есть высшее образование (бакалавр и выше)",
            "Qualifying bachelor's+ degree available"
          )
        );
      } else if (a.workExperience === "10plus") {
        missing.push(
          text(
            "Без диплома потребуется формальная оценка опыта (~12 лет, 3 года работы = 1 год вуза)",
            "Without a degree, formal credential evaluation (~12 yrs experience = degree) is required"
          )
        );
      } else {
        blockers.push(
          text(
            "Не хватает диплома бакалавра+ (или ~12 лет профильного опыта)",
            "Missing bachelor's+ degree (or ~12 yrs progressive specialty experience)"
          )
        );
      }

      if (a.jobOffer === "yes" && a.sponsor === "yes") {
        met.push(
          text(
            "Есть оффер и готовность работодателя к спонсорству",
            "Job offer and employer sponsorship confirmed"
          )
        );
      } else if (a.jobOffer === "no" && a.sponsor === "no") {
        blockers.push(
          text(
            "Нет предложения о работе и спонсора в США (самопетиция по H-1B невозможна)",
            "No U.S. job offer or sponsor (H-1B self-petition is not allowed)"
          )
        );
      } else {
        missing.push(
          text(
            "Нужен оффер от работодателя в США и выигрыш в ежегодной лотерее H-1B (или cap-exempt вуз/НКО)",
            "Requires U.S. employer offer and annual H-1B lottery selection (or cap-exempt employer)"
          )
        );
      }
      break;
    }

    case "l1": {
      if (a.transfer === "yes") {
        met.push(
          text(
            "Есть международная компания с офисом в США",
            "Multinational company with U.S. office confirmed"
          )
        );
      } else if (a.business === "existing") {
        missing.push(
          text(
            "Для нового офиса в США (L-1A New Office) нужен действующий бизнес за рубежом и филиал в США",
            "L-1A New Office requires active foreign company + U.S. subsidiary/affiliate setup"
          )
        );
      } else {
        blockers.push(
          text(
            "Нет перевода внутри международной компании (L-1 не подходит для стороннего найма)",
            "No qualifying intracompany transfer (L-1 does not cover unrelated employers)"
          )
        );
      }

      if (a.workExperience === "none") {
        blockers.push(
          text(
            "Требуется минимум 1 год непрерывной работы в этой компании за пределами США за последние 3 года",
            "Requires 1+ continuous year working for the qualifying entity abroad within last 3 years"
          )
        );
      } else if (!experienced) {
        missing.push(
          text(
            "Нужно подтвердить ≥1 год работы менеджером или узким специалистом в зарубежном филиале",
            "Must verify 1+ year in a managerial or specialized-knowledge role abroad"
          )
        );
      }
      break;
    }

    case "eb3": {
      if (a.jobOffer === "yes" && a.sponsor === "yes") {
        met.push(
          text(
            "Есть постоянный оффер и спонсорство работодателя",
            "Permanent job offer and sponsorship noted"
          )
        );
      } else if (a.jobOffer === "no" && a.sponsor === "no") {
        blockers.push(
          text(
            "Без работодателя, готового пройти сертификацию PERM, EB-3 недоступна",
            "Employer PERM labor certification sponsorship is mandatory for EB-3"
          )
        );
      } else {
        missing.push(
          text(
            "Нужен работодатель в США, процесс PERM и ожидание квоты по Visa Bulletin",
            "Requires U.S. employer sponsorship, PERM labor certification, and Visa Bulletin priority date"
          )
        );
      }
      if (!hasDegree && !experienced) {
        missing.push(
          text(
            "Для Skilled/Professionals нужен бакалавр либо ≥2 года подтверждённого опыта (иначе очередь Other Workers)",
            "Skilled/Professional tracks need a bachelor's or 2+ yrs experience (else slower Other Workers queue)"
          )
        );
      }
      break;
    }

    case "e2": {
      if (
        a.citizenship &&
        !["unknown", "other"].includes(a.citizenship) &&
        !treatyCitizen
      ) {
        blockers.push(
          text(
            "У страны вашего гражданства нет договора E-2 с США (нужен второй паспорт договорной страны)",
            "Your citizenship lacks an E-2 treaty with the U.S. (a qualifying second treaty passport is required)"
          )
        );
      } else if (treatyCitizen) {
        met.push(
          text(
            a.business === "treaty" &&
              a.citizenship &&
              !E2_TREATY_CITIZENSHIPS.has(a.citizenship)
              ? "Отмечено гражданство договорной страны E-2 (второй паспорт)"
              : "Гражданство входит в список договорных стран E-2",
            a.business === "treaty" &&
              a.citizenship &&
              !E2_TREATY_CITIZENSHIPS.has(a.citizenship)
              ? "Qualifying E-2 treaty nationality noted (second passport)"
              : "Nationality qualifies under a U.S. E-2 treaty"
          )
        );
      } else {
        missing.push(
          text(
            "Проверьте, входит ли ваше гражданство в список стран договора E-2",
            "Verify whether your nationality has an active E-2 treaty"
          )
        );
      }

      if (a.investment === "none" || a.funds === "no") {
        blockers.push(
          text(
            "Недостаточно капитала — нужны существенные собственные вложения в реальный бизнес США",
            "Insufficient investment capital — substantial at-risk capital in an active U.S. business is required"
          )
        );
      } else {
        missing.push(
          text(
            "Нужен бизнес-план, запуск/покупка действующей компании и подтверждение легальности средств",
            "Requires business plan, active U.S. enterprise investment, and lawful source of funds"
          )
        );
      }
      break;
    }

    case "eb5": {
      if (a.investment === "800plus") {
        met.push(
          text(
            "Доступен капитал от $800 000",
            "Investment capital from $800,000 available"
          )
        );
      } else {
        blockers.push(
          text(
            "Минимальный порог EB-5 — от $800 000 (TEA) или $1 050 000",
            "Minimum EB-5 threshold is $800,000 (TEA) or $1,050,000"
          )
        );
      }
      missing.push(
        text(
          "Обязательно подтвердить легальный источник капитала и создание ≥10 рабочих мест в США",
          "Must prove lawful source of funds and creation of 10+ full-time U.S. jobs"
        )
      );
      break;
    }

    case "f1": {
      if (["yes", "sponsor"].includes(a.funds)) {
        met.push(
          text(
            "Отмечены личные средства или финансовый спонсор под Form I-20",
            "Personal funds or sponsor noted for Form I-20"
          )
        );
      } else if (a.funds === "no") {
        blockers.push(
          text(
            "Без выписки со счёта на первый год учёбы и жизни (или спонсора/полного гранта) Form I-20 и визу F-1 не выдадут",
            "Without year-1 bank proof of funds (or sponsor/full scholarship), Form I-20 and F-1 cannot be approved"
          )
        );
      } else {
        missing.push(
          text(
            "Нужно подтвердить ликвидные средства под стоимость 1 года I-20",
            "Liquid funds covering year-1 Form I-20 budget must be documented"
          )
        );
      }

      if (a.studyOffer === "yes" && a.i20 === "yes") {
        met.push(
          text(
            "Есть зачисление и Form I-20",
            "School admission and Form I-20 received"
          )
        );
      } else {
        missing.push(
          text(
            "Нужно зачисление в SEVP-школу/колледж/вуз, Form I-20, оплата SEVIS и подтверждение связей с родиной (214(b))",
            "Requires SEVP school admission, Form I-20, SEVIS fee, and non-immigrant ties (INA 214(b))"
          )
        );
      }
      break;
    }

    case "j1": {
      if (["yes", "sponsor", "some"].includes(a.funds)) {
        met.push(
          text(
            "Есть базовое финансовое покрытие/спонсорство для обмена",
            "Funding or program sponsorship base noted"
          )
        );
      } else if (a.funds === "no") {
        missing.push(
          text(
            "Нужна программа со стипендией/зарплатой (например Intern/Trainee/Research) или спонсор",
            "Requires funded/paid exchange program (e.g., Intern/Trainee/Research) or sponsor"
          )
        );
      }
      missing.push(
        text(
          "Обязателен аккредитованный спонсор (DS-2019); проверьте правило 212(e) о возврате на 2 года",
          "Designated J-1 sponsor (Form DS-2019) required; check if 2-year home residency rule 212(e) applies"
        )
      );
      break;
    }

    case "b1b2": {
      if (a.citizenship === "ca") {
        met.push(
          text(
            "Граждане Канады в большинстве случаев въезжают с кратким визитом без визы B-1/B-2",
            "Canadian citizens are generally visa-exempt for short tourism/business visits"
          )
        );
      }
      if (a.travelPurpose === "work" || a.travelPurpose === "study") {
        blockers.push(
          text(
            "Туристическая/деловая виза B-1/B-2 запрещает обычную работу и полноценную учёбу",
            "B-1/B-2 prohibits ordinary employment and full-time degree study"
          )
        );
      }
      if (a.funds === "no") {
        blockers.push(
          text(
            "Без подтверждения средств на поездку высокий риск отказа по ст. 214(b)",
            "Lack of trip funds significantly increases INA 214(b) refusal risk"
          )
        );
      }
      missing.push(
        text(
          "На собеседовании нужно доказать прочные связи со страной проживания и обратный выезд",
          "Must prove strong home-country ties and temporary visit intent at interview"
        )
      );
      break;
    }

    case "esta": {
      if (VWP_CITIZENSHIPS.has(a.citizenship)) {
        met.push(
          text(
            "Гражданство входит в Visa Waiver Program (до 90 дней)",
            "Nationality participates in the Visa Waiver Program (up to 90 days)"
          )
        );
      } else {
        blockers.push(
          text(
            "Гражданство не участвует в Visa Waiver Program (ESTA недоступна — нужна виза B-1/B-2)",
            "Nationality is not in the Visa Waiver Program (ESTA unavailable; B-1/B-2 visa required)"
          )
        );
      }
      if (
        a.immigrationHistory &&
        !["none", "unknown", ""].includes(a.immigrationHistory)
      ) {
        blockers.push(
          text(
            "При прошлых отказах в визе или оверстее ESTA обычно отклоняется — потребуется B-1/B-2",
            "Prior visa refusals or overstays typically disqualify ESTA — apply for B-1/B-2 instead"
          )
        );
      }
      missing.push(
        text(
          "Оформляется онлайн до вылета; не даёт права на работу и не продлевается внутри США",
          "Electronic authorization before boarding; cannot be extended or used for employment"
        )
      );
      break;
    }

    case "family": {
      if (a.family === "uscitizen" || a.family === "lprspouse") {
        met.push(
          text(
            "Есть супруг(а) в США — приоритетная категория семейного воссоединения",
            "Qualifying spouse in the U.S. identified"
          )
        );
      } else if (a.family === "sibling" || a.family === "otherrelative") {
        missing.push(
          text(
            "Для братьев/сестёр (F4) действуют очереди 15+ лет; дальние родственники и партнёры без брака не спонсируются",
            "Sibling petitions (F4) face 15+ year waits; distant relatives or unmarried partners cannot sponsor"
          )
        );
      } else {
        missing.push(
          text(
            "Нужна петиция I-130 от близкого родственника — гражданина или резидента США",
            "Requires Form I-130 petition from a qualifying U.S. citizen or LPR relative"
          )
        );
      }
      missing.push(
        text(
          "Спонсор должен подтвердить доход (Affidavit of Support I-864) и подлинность родства/брака",
          "Sponsor must meet Affidavit of Support (I-864) income threshold and prove bona fide relationship"
        )
      );
      break;
    }

    case "k1": {
      if (a.family === "fiance" || a.family === "uscitizen") {
        met.push(
          text(
            "Гражданин США может подать петицию I-129F на жениха/невесту",
            "U.S. citizen petitioner is eligible to file Form I-129F"
          )
        );
      } else {
        blockers.push(
          text(
            "Виза K-1 доступна только для жениха/невесты гражданина США (обладатели грин-карты подать K-1 не могут)",
            "K-1 is strictly for U.S. citizen fiancés (green card holders cannot sponsor K-1)"
          )
        );
      }
      missing.push(
        text(
          "Обязательна личная встреча в последние 2 года и регистрация брака в течение 90 дней после въезда",
          "Must prove in-person meeting within last 2 years and marry within 90 days of U.S. entry"
        )
      );
      break;
    }

    case "dv": {
      if (a.citizenship && DV_COMMONLY_INELIGIBLE.has(a.citizenship)) {
        blockers.push(
          text(
            "Уроженцы этой страны в последние годы обычно не допускались к DV-лотерее (исключение — через страну рождения супруга/родителей)",
            "Natives of this country have commonly been ineligible in recent DV years (unless claiming spouse/parent birth country)"
          )
        );
      } else {
        met.push(
          text(
            "Проверьте официальный список стран на текущий год подачи (по стране рождения)",
            "Verify current-year eligible country list by country of birth"
          )
        );
      }

      if (
        ["school", "vocational", "bachelor", "master", "phd"].includes(
          a.education
        ) ||
        experienced
      ) {
        met.push(
          text(
            "Выполнено требование к среднему образованию или 2+ годам квалифицированного опыта",
            "High school education or 2+ yrs qualifying work requirement appears met"
          )
        );
      } else {
        blockers.push(
          text(
            "Для DV-лотереи обязательно минимум законченное среднее образование или 2 года профильного стажа",
            "DV requires at least a completed high school education or 2 years of qualifying skilled work"
          )
        );
      }
      break;
    }

    case "asylum": {
      if (a.residence === "outside") {
        blockers.push(
          text(
            "Убежище (Asylum I-589) подаётся только при физическом нахождении в США или на границе; из-за рубежа — только отдельные программы беженцев/пароля",
            "Asylum (I-589) requires physical presence in the U.S. or at a port of entry; outside U.S. uses separate refugee/parole tracks"
          )
        );
      } else {
        met.push(
          text(
            "Нахождение в США соответствует базовому условию места подачи",
            "Physical presence in the U.S. satisfies filing location baseline"
          )
        );
      }
      missing.push(
        text(
          "Нужны доказательства преследования по защищаемому признаку и соблюдение 1-летнего срока с даты въезда",
          "Must document persecution on a protected ground and comply with the 1-year filing deadline"
        )
      );
      break;
    }

    case "change": {
      if (a.residence === "usexpired" || a.status === "expired") {
        blockers.push(
          text(
            "При истёкшем или нарушенном статусе смена/продление внутри США почти всегда блокируется — нужна срочная консультация юриста",
            "Expired or violated status usually bars in-country change/extension — urgent legal counsel needed"
          )
        );
      } else {
        met.push(
          text(
            "Наличие действующего статуса внутри США позволяет рассматривать смену или продление",
            "Valid current U.S. status supports considering change or extension"
          )
        );
      }
      missing.push(
        text(
          "Заявление (I-539/I-129) должно поступить в USCIS до окончания срока I-94 без нелегальной работы",
          "Petition (I-539/I-129) must be filed before I-94 expiration with clean status maintenance"
        )
      );
      break;
    }
  }

  let status: RouteStatus = "low";
  if (score >= 65 && blockers.length === 0) {
    status = "strong";
  } else if (score >= 35) {
    status = "conditional";
  }

  return { score, status, met, missing, blockers };
}

function getRouteWarning(id: string, a: Answers, isEnglish: boolean): string | null {
  const warning = (ru: string, en: string) => (isEnglish ? en : ru);

  if (id === "h1b") {
    return warning(
      "Обычно нужны подходящая должность, профильный бакалавриат+ (или ~12 лет опыта) и петиция работодателя с лотереей; проверьте актуальные правила USCIS.",
      "Generally requires a specialty occupation offer, qualifying bachelor's+ (or ~12 yrs experience equivalent), and employer cap lottery petition."
    );
  }
  if (id === "l1") {
    return warning(
      "L-1 предполагает перевод внутри квалифицирующей корпоративной группы (после ≥1 года работы в ней), а не обычный найм сторонней компанией.",
      "L-1 requires a qualifying intracompany transfer (typically after 1+ year abroad), not ordinary hiring by an unrelated company."
    );
  }
  if (id === "o1") {
    return warning(
      "Для O-1A не нужен диплом вуза и не требуется показывать деньги на счёте (как на F-1), но нужен американский петиционер/агент и доказательства по ≥3 критериям USCIS.",
      "O-1A does not require a degree or tuition bank funds, but requires a U.S. petitioner/agent and documentary proof of 3+ USCIS criteria."
    );
  }
  if (id === "eb1") {
    return warning(
      "EB-1A допускает полную самопетицию на грин-карту без работодателя и диплома, но предъявляет очень высокую планку доказательств достижений.",
      "EB-1A permits full green card self-petition without an employer or degree, but requires very strong documentary evidence."
    );
  }
  if (id === "eb2") {
    return warning(
      "Проверьте требования к степени или исключительным способностям. Для National Interest Waiver (самопетиция) действуют три критерия Dhanasar.",
      "Check degree or exceptional-ability criteria. National Interest Waiver self-petitions apply the three-prong Dhanasar test."
    );
  }
  if (id === "eb3") {
    return warning(
      "Как правило, нужен работодатель, постоянная вакансия и трудовая сертификация PERM. Проверьте очередь Visa Bulletin.",
      "An employer, permanent job offer and PERM labor certification are generally required. Check the Visa Bulletin."
    );
  }
  if (id === "eb5") {
    return warning(
      "Инвестиционная сумма сама по себе не даёт права на грин-карту. Нужны квалифицирующая инвестиция от $800k, создание 10 рабочих мест и легальный источник средств.",
      "Capital alone does not qualify you. A qualifying $800k+ investment, 10 jobs and lawful source of funds must be documented."
    );
  }
  if (id === "e2") {
    return warning(
      "Граждане РФ, Беларуси и ряда других стран без договора E-2 не могут податься напрямую без второго гражданства договорной страны.",
      "Nationals of countries without an E-2 treaty (such as Russia or Belarus) cannot apply directly without a qualifying second treaty nationality."
    );
  }
  if (id === "f1") {
    return warning(
      "Необходимы зачисление, Form I-20, SEVIS и обязательное подтверждение финансов на первый год обучения и жизни.",
      "Admission, Form I-20, SEVIS and mandatory financial proof for year 1 tuition and living expenses are required."
    );
  }
  if (id === "j1") {
    return warning(
      "Нужна утверждённая программа и спонсор. В некоторых случаях применяется требование двухлетнего физического присутствия в стране проживания после программы.",
      "An approved program and sponsor are required. In some cases, a two-year home-country physical presence requirement applies after the program."
    );
  }
  if (id === "b1b2") {
    if (a.travelPurpose === "work" || a.travelPurpose === "study") {
      return warning(
        "Работа и полноценная учёба обычно не разрешены по B-1/B-2. Изучите рабочие или студенческие категории.",
        "Employment and full-time study are generally not permitted on B-1/B-2. Explore work or student categories."
      );
    }
    return warning(
      "Нужно доказать связи со страной проживания и временный характер визита; приглашение само по себе не гарантирует визу.",
      "You must establish home ties and temporary intent; an invitation alone does not guarantee a visa."
    );
  }
  if (id === "esta") {
    return warning(
      "ESTA доступна только гражданам стран Visa Waiver Program. Она не разрешает работу или длительную учёбу и не гарантирует въезд.",
      "ESTA is only for Visa Waiver Program nationals. It does not authorize work or degree study and does not guarantee entry."
    );
  }
  if (id === "family") {
    return warning(
      "Категория зависит от точного родства и статуса спонсора. Для многих категорий родственников действуют многолетние очереди.",
      "The category depends on exact family relationship and sponsor status; multi-year queues apply to several categories."
    );
  }
  if (id === "k1") {
    return warning(
      "K-1 предназначена для жениха/невесты гражданина США. Нужно подтвердить личную встречу за последние 2 года и дальнейшее оформление после въезда.",
      "K-1 is for the fiancé(e) of a U.S. citizen; in-person meeting rules and post-entry adjustment apply."
    );
  }
  if (id === "dv") {
    return warning(
      "Участие определяется по стране рождения и правилам конкретного года отбора. Не доверяйте обещаниям гарантированного выигрыша.",
      "Eligibility depends on country of birth and annual DV rules. Selection does not guarantee a visa."
    );
  }
  if (id === "asylum") {
    return warning(
      "Результат не определяет право на убежище. Имеют значение конкретные факты, сроки и местонахождение заявителя.",
      "This result does not determine asylum eligibility. Specific facts, deadlines and applicant location matter."
    );
  }
  if (id === "change") {
    return warning(
      "Возможность изменить или продлить статус зависит от категории и истории пребывания; при просрочке нужна индивидуальная юридическая консультация.",
      "Status change or extension depends on your visa category and history; seek qualified legal advice if status expired."
    );
  }
  return null;
}

export const usQuizConfig: CountryQuizConfig = {
  id: "us",
  flagCode: "US",
  countryNameEn: "United States",
  questions,
  routes: ROUTES,
  copy: { ru: tRu, en: tEn },
  getRouteScore,
  evaluateRoute: evaluateUsRoute,
  getRouteWarning,
  officialLinks: {
    noticeUrl: "https://travel.state.gov/content/travel/en/us-visas.html",
    visit: {
      url: "https://travel.state.gov/content/travel/en/us-visas/tourism-visit.html",
      labelEn: "Check official entry requirements",
      labelRu: "Проверить официальные требования для въезда",
    },
    history: {
      url: "https://www.uscis.gov/laws-and-policy/other-resources/unlawful-presence-and-inadmissibility",
      labelEn: "Official immigration information",
      labelRu: "Официальная информация об иммиграционных требованиях",
    },
    expired: {
      url: "https://www.uscis.gov/visit-the-united-states/extend-your-stay",
      labelEn: "Check official status information",
      labelRu: "Проверить официальную информацию о статусе",
    },
    protection: {
      url: "https://www.uscis.gov/humanitarian/refugees-and-asylum/asylum",
      labelEn: "Official asylum information",
      labelRu: "Официальная информация об убежище",
    },
  },
  conditions: {
    hasExpiredStatus: (answers) =>
      answers.status === "expired" || answers.residence === "usexpired",
  },
};