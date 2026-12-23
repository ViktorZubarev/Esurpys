import type {
  Answers,
  CountryQuizConfig,
  QuizCopy,
  QuizOption,
  QuizQuestion,
  QuizRoute,
  RouteEvaluation,
  RouteStatus,
} from "@/lib/country-quiz-types";

const opt = (value: string, ru: string, en: string): QuizOption => ({
  value,
  ru,
  en,
});

const questions: QuizQuestion[] = [
  {
    id: "goal",
    ru: "Какова основная цель вашего переезда?",
    en: "What is your main reason for moving?",
    options: [
      opt("work", "Работа", "Work"),
      opt("study", "Учёба", "Study"),
      opt("family", "Воссоединение с семьёй или партнёром", "Family reunification or partner"),
      opt("business", "Бизнес или предпринимательство", "Business or entrepreneurship"),
      opt("orientation", "Поиск работы после окончания университета", "Find work after graduating"),
      opt("visit", "Туризм или краткосрочная поездка", "Tourism or short stay"),
      opt("settle", "Долгосрочное или постоянное проживание", "Long-term or permanent residence"),
      opt("protection", "Защита или убежище", "Protection or asylum"),
    ],
  },
  {
    id: "citizenship",
    ru: "Какое у вас гражданство?",
    en: "What is your citizenship?",
    descriptionRu: "Гражданство влияет на необходимость визы, разрешения на работу и другие условия.",
    descriptionEn: "Citizenship affects visa, work-permit and other requirements.",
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
      opt("eu", "Другая страна ЕС/ЕЭЗ или Швейцария", "Another EU/EEA country or Switzerland"),
      opt("fr", "Франция", "France"),
      opt("other", "Другое гражданство", "Other citizenship"),
      opt("unknown", "Не уверен(а)", "Not sure"),
    ],
  },
  {
    id: "age",
    ru: "Сколько вам лет?",
    en: "How old are you?",
    options: [
      opt("under18", "Младше 18 лет", "Under 18"),
      opt("18-29", "18–29 лет", "18–29"),
      opt("30-34", "30–34 года", "30–34"),
      opt("35-44", "35–44 года", "35–44"),
      opt("45plus", "45 лет и старше", "45 or older"),
    ],
  },
  {
    id: "residence",
    ru: "Где вы сейчас проживаете?",
    en: "Where do you currently live?",
    options: [
      opt("eu", "В ЕС / ЕЭЗ / Швейцарии", "In the EU / EEA / Switzerland"),
      opt("netherlands", "Уже в Нидерландах", "Already in the Netherlands"),
      opt("outside", "За пределами ЕС", "Outside the EU"),
      opt("uk", "В Великобритании", "In the United Kingdom"),
    ],
  },
  {
    id: "education",
    ru: "Какое у вас образование?",
    en: "What is your highest level of education?",
    options: [
      opt("none", "Без высшего образования", "No higher education"),
      opt("bachelor", "Бакалавриат", "Bachelor's degree"),
      opt("master", "Магистратура", "Master's degree"),
      opt("phd", "Докторская степень / PhD", "Doctorate / PhD"),
      opt("vocational", "Профессиональное образование", "Vocational education"),
      opt("student", "Сейчас учусь в университете", "Currently studying at university"),
    ],
  },
  {
    id: "experience",
    ru: "Каков ваш профессиональный опыт?",
    en: "How much professional experience do you have?",
    options: [
      opt("none", "Пока нет опыта", "No experience yet"),
      opt("under2", "Менее 2 лет", "Less than 2 years"),
      opt("2-5", "2–5 лет", "2–5 years"),
      opt("5plus", "Более 5 лет", "More than 5 years"),
    ],
  },
  {
    id: "jobOffer",
    ru: "Есть ли у вас предложение о работе от работодателя в Нидерландах?",
    en: "Do you have a job offer from an employer in the Netherlands?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("no", "Нет", "No"),
      opt("discussing", "Обсуждаю предложение", "In discussions"),
    ],
  },
  {
    id: "sponsor",
    ru: "Является ли работодатель признанным IND спонсором?",
    en: "Is the employer a recognised IND sponsor?",
    descriptionRu: "Это особенно важно для разрешения highly skilled migrant.",
    descriptionEn: "This is particularly important for the highly skilled migrant route.",
    options: [
      opt("yes", "Да", "Yes"),
      opt("no", "Нет", "No"),
      opt("unknown", "Не знаю", "I don't know"),
      opt("na", "Работодателя пока нет", "I don't have an employer yet"),
    ],
  },
  {
    id: "salary",
    ru: "Какова ваша предполагаемая месячная зарплата брутто?",
    en: "What is your expected gross monthly salary?",
    descriptionRu: "Укажите примерный диапазон. Пороговые суммы IND зависят от категории и могут меняться.",
    descriptionEn: "Choose an approximate range. IND salary thresholds vary by category and may change.",
    options: [
      opt("low", "Ниже €3 000", "Below €3,000"),
      opt("medium", "€3 000–€4 000", "€3,000–€4,000"),
      opt("high", "€4 000–€5 500", "€4,000–€5,500"),
      opt("veryhigh", "Более €5 500", "Above €5,500"),
      opt("unknown", "Пока неизвестно", "Not known yet"),
    ],
  },
  {
    id: "occupation",
    ru: "В какой области вы работаете или планируете работать?",
    en: "What is your occupation or intended field?",
    options: [
      opt("it", "IT и технологии", "IT and technology"),
      opt("engineering", "Инженерия и технические специальности", "Engineering and technical roles"),
      opt("health", "Медицина и здравоохранение", "Healthcare"),
      opt("science", "Наука и исследования", "Science and research"),
      opt("finance", "Финансы и бизнес", "Finance and business"),
      opt("education", "Образование", "Education"),
      opt("trade", "Торговля, логистика и другие профессии", "Trade, logistics and other occupations"),
      opt("creative", "Искусство и творческие профессии", "Arts and creative work"),
      opt("other", "Другая область", "Other"),
    ],
  },
  {
    id: "studyOffer",
    ru: "Есть ли у вас предложение о зачислении от учебного заведения в Нидерландах?",
    en: "Do you have an admission offer from an educational institution in the Netherlands?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("no", "Нет", "No"),
      opt("applying", "Заявка рассматривается", "Application pending"),
    ],
  },
  {
    id: "studySponsor",
    ru: "Является ли учебное заведение признанным спонсором IND?",
    en: "Is the educational institution a recognised IND sponsor?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("no", "Нет", "No"),
      opt("unknown", "Не знаю", "I don't know"),
    ],
  },
  {
    id: "funds",
    ru: "Можете ли вы подтвердить наличие средств на проживание?",
    en: "Can you demonstrate sufficient funds for living expenses?",
    options: [
      opt("yes", "Да, собственные средства", "Yes, my own funds"),
      opt("sponsor", "Да, есть финансовый спонсор", "Yes, I have a financial sponsor"),
      opt("partial", "Частично", "Partially"),
      opt("no", "Нет", "No"),
      opt("unknown", "Не знаю, какая сумма нужна", "I don't know the required amount"),
    ],
  },
  {
    id: "english",
    ru: "Какой у вас уровень английского языка?",
    en: "What is your English proficiency?",
    options: [
      opt("basic", "Начальный", "Basic"),
      opt("intermediate", "Средний", "Intermediate"),
      opt("good", "Выше среднего", "Upper-intermediate"),
      opt("fluent", "Свободный", "Fluent"),
      opt("na", "Не требуется для моей ситуации / не знаю", "Not required for my situation / unsure"),
    ],
  },
  {
    id: "dutch",
    ru: "Какой у вас уровень нидерландского языка?",
    en: "What is your Dutch proficiency?",
    options: [
      opt("none", "Не говорю", "None"),
      opt("basic", "Начальный", "Basic"),
      opt("intermediate", "Средний", "Intermediate"),
      opt("fluent", "Свободный", "Fluent"),
    ],
  },
  {
    id: "graduation",
    ru: "Получили ли вы недавно диплом подходящего университета?",
    en: "Have you recently graduated from an eligible university?",
    descriptionRu: "Для orientation year действуют специальные требования к университету, диплому и срокам.",
    descriptionEn: "The orientation year has specific university, qualification and timing requirements.",
    options: [
      opt("yes-nl", "Да, в Нидерландах", "Yes, in the Netherlands"),
      opt("yes-foreign", "Да, за рубежом", "Yes, abroad"),
      opt("no", "Нет", "No"),
      opt("current", "Ещё учусь", "Still studying"),
    ],
  },
  {
    id: "family",
    ru: "Есть ли у вас супруг, партнёр или близкий родственник в Нидерландах?",
    en: "Do you have a spouse, partner or close family member in the Netherlands?",
    options: [
      opt("dutch", "Гражданин Нидерландов", "Dutch citizen"),
      opt("eu", "Гражданин ЕС / ЕЭЗ", "EU / EEA citizen"),
      opt("resident", "Иностранец с действующим ВНЖ", "Foreign national with a valid residence permit"),
      opt("protection", "Человек со статусом защиты", "Person with protection status"),
      opt("none", "Нет", "No"),
    ],
  },
  {
    id: "relationship",
    ru: "Каков ваш статус отношений с человеком в Нидерландах?",
    en: "What is your relationship status with the person in the Netherlands?",
    options: [
      opt("married", "В браке", "Married"),
      opt("registered", "Зарегистрированное партнёрство", "Registered partnership"),
      opt("durable", "Длительные отношения, можем подтвердить", "Durable relationship we can demonstrate"),
      opt("child", "Я ребёнок или родитель", "I am a child or parent"),
      opt("other", "Другое / не применимо", "Other / not applicable"),
    ],
  },
  {
    id: "business",
    ru: "Какой у вас бизнес-план?",
    en: "What type of business plan do you have?",
    options: [
      opt("innovative", "Инновационный стартап", "Innovative startup"),
      opt("self-employed", "Работа на себя / собственный бизнес", "Self-employment / own business"),
      opt("existing", "Действующий бизнес, который хочу развивать", "Existing business I want to expand"),
      opt("none", "Пока нет бизнес-плана", "No business plan yet"),
    ],
  },
  {
    id: "talent",
    ru: "Есть ли у вас значимые научные, творческие или профессиональные достижения?",
    en: "Do you have significant scientific, creative or professional achievements?",
    options: [
      opt("yes", "Да, есть подтверждающие документы", "Yes, with supporting evidence"),
      opt("research", "Да, в области науки или исследований", "Yes, in science or research"),
      opt("potential", "Есть перспективы, но мало доказательств", "Potential, but limited evidence"),
      opt("no", "Нет", "No"),
    ],
  },
  {
    id: "passport",
    ru: "Есть ли у вас действующий паспорт или другой признанный документ для поездки?",
    en: "Do you have a valid passport or other recognised travel document?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("no", "Нет", "No"),
      opt("renewing", "Оформляю или продлеваю", "Applying for or renewing it"),
    ],
  },
  {
    id: "visitDuration",
    ru: "На какой срок вы планируете приехать?",
    en: "How long do you plan to stay?",
    options: [
      opt("short", "До 90 дней", "Up to 90 days"),
      opt("long", "Более 90 дней", "More than 90 days"),
      opt("permanent", "На постоянной основе", "Permanently"),
    ],
  },
  {
    id: "immigrationHistory",
    ru: "Были ли у вас отказы в визах, нарушения миграционных правил или депортации?",
    en: "Have you had visa refusals, immigration violations or deportations?",
    options: [
      opt("none", "Нет", "No"),
      opt("refusal", "Был отказ в визе или ВНЖ", "A visa or residence permit was refused"),
      opt("overstay", "Было превышение разрешённого срока пребывания", "I overstayed"),
      opt("deportation", "Была депортация или запрет на въезд", "I was deported or banned from entry"),
      opt("unknown", "Не уверен(а), что считать нарушением", "I'm unsure what counts as a violation"),
    ],
  },
  {
    id: "status",
    ru: "Каков ваш текущий миграционный статус в Нидерландах?",
    en: "What is your current immigration status in the Netherlands?",
    options: [
      opt("outside", "Я за пределами Нидерландов", "I am outside the Netherlands"),
      opt("valid", "Есть действующий ВНЖ", "I have a valid residence permit"),
      opt("expired", "Срок действия разрешения истёк", "My permit has expired"),
      opt("eu-free", "Я гражданин ЕС / ЕЭЗ / Швейцарии", "I am an EU / EEA / Swiss citizen"),
      opt("temporary", "Временный статус или заявление рассматривается", "Temporary status or application pending"),
    ],
  },
  {
    id: "protection",
    ru: "Нуждаетесь ли вы в международной защите или хотите узнать об убежище?",
    en: "Do you need international protection or want to learn about asylum?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("unsure", "Не уверен(а), хочу узнать варианты", "Unsure; I want to learn about options"),
      opt("no", "Нет", "No"),
    ],
  },
];
const ROUTES: QuizRoute[] = [
  {
    id: "hsm",
    titleRu: "Высококвалифицированный мигрант (Highly Skilled Migrant)",
    titleEn: "Highly Skilled Migrant",
    categoryRu: "Работа",
    categoryEn: "Work",
    descriptionRu: "Маршрут для специалистов, которых нанимает признанный спонсор IND и которые соответствуют действующим требованиям к зарплате.",
    descriptionEn: "A route for professionals hired by an IND-recognised sponsor who meet the applicable salary requirements.",
    requirementsRu: [
      "Предложение работы от работодателя, признанного спонсором IND.",
      "Зарплата должна соответствовать актуальному порогу для вашей категории.",
      "Трудовой договор и соблюдение прочих требований IND.",
    ],
    requirementsEn: [
      "A job offer from an employer recognised by the IND as a sponsor.",
      "Salary must meet the current threshold for your category.",
      "Employment contract and compliance with other IND requirements.",
    ],
    limitationsRu: [
      "Порог зарплаты зависит от возраста и применимых правил.",
      "Само наличие высокой зарплаты не гарантирует разрешение.",
    ],
    limitationsEn: [
      "The salary threshold depends on age and applicable rules.",
      "A high salary alone does not guarantee approval.",
    ],
    officialUrl: "https://ind.nl/en/residence-permits/work/highly-skilled-migrant",
  },
  {
    id: "bluecard",
    titleRu: "Голубая карта ЕС (EU Blue Card)",
    titleEn: "EU Blue Card",
    categoryRu: "Работа",
    categoryEn: "Work",
    descriptionRu: "Разрешение для квалифицированных специалистов, соответствующих требованиям к трудоустройству, квалификации и зарплате.",
    descriptionEn: "A residence route for qualified professionals who meet employment, qualification and salary requirements.",
    requirementsRu: [
      "Подходящий трудовой договор или обязательное предложение работы.",
      "Соответствующая квалификация или иной допустимый вариант подтверждения компетенций.",
      "Выполнение действующих требований к зарплате и документам.",
    ],
    requirementsEn: [
      "A qualifying employment contract or binding job offer.",
      "A suitable qualification or another permitted way to demonstrate competence.",
      "Compliance with current salary and documentation requirements.",
    ],
    limitationsRu: [
      "Условия отличаются от маршрута Highly Skilled Migrant.",
      "Проверьте текущие критерии и применимость к вашей ситуации.",
    ],
    limitationsEn: [
      "Requirements differ from the Highly Skilled Migrant route.",
      "Check current criteria and applicability to your situation.",
    ],
    officialUrl: "https://ind.nl/en/residence-permits/work/european-blue-card",
  },
  {
    id: "work",
    titleRu: "Работа по найму (GVVA / TWV)",
    titleEn: "Employment (GVVA / TWV)",
    categoryRu: "Работа",
    categoryEn: "Work",
    descriptionRu: "В зависимости от работы и срока пребывания может потребоваться единое разрешение на проживание и работу (GVVA) или разрешение на работу (TWV).",
    descriptionEn: "Depending on the job and length of stay, you may need a combined residence and work permit (GVVA) or a work permit (TWV).",
    requirementsRu: [
      "Работодатель и вакансия должны соответствовать применимым правилам.",
      "В некоторых случаях работодатель должен доказать, что не смог найти подходящего кандидата в ЕС.",
      "Могут потребоваться документы от работодателя и дополнительные разрешения.",
    ],
    requirementsEn: [
      "The employer and vacancy must meet the applicable rules.",
      "In some cases, the employer must show that a suitable candidate could not be found in the EU.",
      "Employer documentation and additional permits may be required.",
    ],
    limitationsRu: [
      "Правила зависят от вида работы, гражданства и срока пребывания.",
      "Предложение работы само по себе не означает право начать работать.",
    ],
    limitationsEn: [
      "Rules depend on the job, nationality and length of stay.",
      "A job offer alone does not mean you can start working.",
    ],
    officialUrl: "https://ind.nl/en/residence-permits/work",
  },
  {
    id: "orientation",
    titleRu: "Год ориентации для выпускников (Orientation Year)",
    titleEn: "Orientation Year",
    categoryRu: "Выпускники",
    categoryEn: "Graduates",
    descriptionRu: "Разрешение для определённых выпускников, позволяющее в установленный период искать работу или начинать профессиональную деятельность.",
    descriptionEn: "A permit for eligible graduates that allows them to look for work or begin professional activities during a defined period.",
    requirementsRu: [
      "Подходящая квалификация или диплом, отвечающий критериям IND.",
      "Соблюдение требований к университету, дате получения диплома и сроку подачи.",
      "Наличие действительного проездного документа и необходимых документов.",
    ],
    requirementsEn: [
      "An eligible qualification or degree meeting IND criteria.",
      "Compliance with university, graduation-date and application-deadline rules.",
      "A valid travel document and required supporting documents.",
    ],
    limitationsRu: [
      "Не каждый зарубежный университет или диплом подходит.",
      "Проверьте точные критерии для зарубежных выпускников.",
    ],
    limitationsEn: [
      "Not every foreign university or degree qualifies.",
      "Check the exact criteria for graduates from abroad.",
    ],
    officialUrl: "https://ind.nl/en/residence-permits/work/residence-permit-for-orientation-year",
  },
  {
    id: "student",
    titleRu: "ВНЖ для учёбы",
    titleEn: "Study Residence Permit",
    categoryRu: "Учёба",
    categoryEn: "Study",
    descriptionRu: "Маршрут для иностранных студентов, поступивших в подходящее учебное заведение, которое выступает спонсором IND.",
    descriptionEn: "A route for international students admitted to an eligible educational institution acting as an IND sponsor.",
    requirementsRu: [
      "Зачисление в учебное заведение, признанное спонсором IND для соответствующего типа обучения.",
      "Выполнение требований к финансированию и документам.",
      "Соблюдение условий обучения и действующих правил пребывания.",
    ],
    requirementsEn: [
      "Admission to an educational institution recognised by the IND for the relevant type of study.",
      "Meeting financial and documentation requirements.",
      "Compliance with study conditions and residence rules.",
    ],
    limitationsRu: [
      "Условия работы во время учёбы ограничены и зависят от ситуации.",
      "Разрешение может зависеть от продолжения обучения и успеваемости.",
    ],
    limitationsEn: [
      "Work during studies is restricted and depends on the circumstances.",
      "The permit may depend on continuing studies and academic progress.",
    ],
    officialUrl: "https://ind.nl/en/residence-permits/study",
  },
  {
    id: "family",
    titleRu: "Воссоединение семьи или проживание с партнёром",
    titleEn: "Family Reunification or Residence with a Partner",
    categoryRu: "Семья",
    categoryEn: "Family",
    descriptionRu: "Маршрут для определённых членов семьи или партнёров граждан Нидерландов и иностранных резидентов.",
    descriptionEn: "A route for eligible family members or partners of Dutch citizens and foreign residents.",
    requirementsRu: [
      "Подтверждение семейных отношений или отношений с партнёром.",
      "Выполнение применимых требований к спонсору и, когда требуется, доходу.",
      "Документы, легализация и другие условия в зависимости от категории.",
    ],
    requirementsEn: [
      "Evidence of the family relationship or partnership.",
      "Compliance with sponsor requirements and, where applicable, income rules.",
      "Documents, legalisation and other conditions depending on the category.",
    ],
    limitationsRu: [
      "Требования зависят от статуса спонсора и вида отношений.",
      "Для отдельных ситуаций действуют исключения и специальные правила.",
    ],
    limitationsEn: [
      "Requirements depend on the sponsor's status and the relationship category.",
      "Some situations have exceptions and special rules.",
    ],
    officialUrl: "https://ind.nl/en/residence-permits/family-and-partner",
  },
  {
    id: "startup",
    titleRu: "Стартап и предпринимательство",
    titleEn: "Startup and Self-Employment",
    categoryRu: "Бизнес",
    categoryEn: "Business",
    descriptionRu: "Варианты для предпринимателей могут включать стартап-маршрут с фасилитатором или разрешение для самозанятых при выполнении отдельных критериев.",
    descriptionEn: "Entrepreneur options may include the startup route with a facilitator or a self-employed permit subject to specific criteria.",
    requirementsRu: [
      "Для стартапа обычно требуется инновационная идея и сотрудничество с признанным фасилитатором.",
      "Для самозанятости могут оцениваться экономический интерес, бизнес-план и профессиональный опыт.",
      "Требования зависят от конкретного маршрута и гражданства.",
    ],
    requirementsEn: [
      "The startup route generally requires an innovative idea and cooperation with a recognised facilitator.",
      "Self-employment applications may be assessed on economic interest, business plan and professional experience.",
      "Requirements depend on the specific route and nationality.",
    ],
    limitationsRu: [
      "Обычного бизнес-плана может быть недостаточно.",
      "Наличие средств или зарегистрированной компании само по себе не гарантирует ВНЖ.",
    ],
    limitationsEn: [
      "A standard business plan may not be sufficient.",
      "Funds or company registration alone do not guarantee a residence permit.",
    ],
    officialUrl: "https://ind.nl/en/residence-permits/work",
  },
  {
    id: "visitor",
    titleRu: "Краткосрочное пребывание",
    titleEn: "Short Stay",
    categoryRu: "Поездка",
    categoryEn: "Travel",
    descriptionRu: "Для поездок продолжительностью до 90 дней в пределах соответствующего 180-дневного периода могут применяться правила краткосрочного пребывания Шенгенской зоны.",
    descriptionEn: "For visits of up to 90 days in the relevant 180-day period, Schengen short-stay rules may apply.",
    requirementsRu: [
      "Действительный проездной документ.",
      "При необходимости — шенгенская виза.",
      "Могут потребоваться подтверждения цели поездки, средств и места проживания.",
    ],
    requirementsEn: [
      "A valid travel document.",
      "A Schengen visa where required.",
      "Evidence of travel purpose, funds and accommodation may be required.",
    ],
    limitationsRu: [
      "Краткосрочное пребывание не предоставляет общего права на работу.",
      "Для пребывания более 90 дней обычно рассматривается другой маршрут.",
    ],
    limitationsEn: [
      "Short stay does not provide a general right to work.",
      "A different route is generally needed for stays longer than 90 days.",
    ],
    officialUrl: "https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa",
  },
  {
    id: "settlement",
    titleRu: "Постоянное проживание или долгосрочный статус",
    titleEn: "Permanent Residence or Long-Term Status",
    categoryRu: "Долгосрочное проживание",
    categoryEn: "Long-term residence",
    descriptionRu: "Возможность постоянного проживания или статуса долгосрочного резидента ЕС зависит от истории пребывания и выполнения установленных условий.",
    descriptionEn: "Permanent residence or EU long-term resident status depends on residence history and meeting specific conditions.",
    requirementsRu: [
      "Как правило, требуется определённый период законного проживания.",
      "Могут применяться требования к доходу, основному месту жительства и интеграции.",
      "Условия зависят от типа разрешения и индивидуальной истории.",
    ],
    requirementsEn: [
      "A qualifying period of lawful residence is generally required.",
      "Income, main-residence and civic integration requirements may apply.",
      "Conditions depend on the permit type and individual history.",
    ],
    limitationsRu: [
      "Не все виды ВНЖ одинаково учитываются при расчёте периода проживания.",
      "Пять лет пребывания не означают автоматического получения постоянного статуса.",
    ],
    limitationsEn: [
      "Not all residence permits count in the same way towards the residence period.",
      "Five years of residence do not automatically guarantee permanent status.",
    ],
    officialUrl: "https://ind.nl/en/residence-permits/permanent-residence",
  },
  {
    id: "protection",
    titleRu: "Международная защита и убежище",
    titleEn: "International Protection and Asylum",
    categoryRu: "Защита",
    categoryEn: "Protection",
    descriptionRu: "Процедуры международной защиты оцениваются индивидуально компетентными органами. Этот инструмент не может определить право на убежище.",
    descriptionEn: "International protection procedures are assessed individually by the competent authorities. This tool cannot determine asylum eligibility.",
    requirementsRu: [
      "Обстоятельства оцениваются в рамках официальной процедуры.",
      "Могут потребоваться документы и подробное изложение обстоятельств.",
      "Для консультации можно обратиться к специализированной юридической или правозащитной организации.",
    ],
    requirementsEn: [
      "Circumstances are assessed through the official procedure.",
      "Documents and a detailed account of circumstances may be required.",
      "Specialist legal or refugee-support organisations may be able to advise.",
    ],
    limitationsRu: [
      "Баллы этого инструмента не оценивают обоснованность заявления.",
      "Если вы в опасности, обратитесь за срочной помощью к компетентным службам.",
    ],
    limitationsEn: [
      "This tool's score does not assess the merits of an application.",
      "If you are in danger, seek urgent help from the relevant services.",
    ],
    officialUrl: "https://ind.nl/en/asylum",
  },
];
const NL_EU_CITIZENSHIPS = new Set(["de", "fr", "eu"]);
const NL_MVV_EXEMPT = new Set(["us", "ca", "gb", "au", "nz", "jp", "kr"]);
const NL_VISA_FREE_90 = new Set([
  "us",
  "ca",
  "gb",
  "au",
  "nz",
  "jp",
  "kr",
  "br",
  "mx",
  "ua",
  "ge",
]);

function isEuNl(a: Answers): boolean {
  return NL_EU_CITIZENSHIPS.has(a.citizenship) || a.status === "eu-free";
}

function hasNlDegree(edu?: string): boolean {
  return ["bachelor", "master", "phd"].includes(edu ?? "");
}

function hasNlFunds(funds?: string): boolean {
  return funds === "yes" || funds === "sponsor";
}

function hasAdverseHistory(a: Answers): boolean {
  return ["refusal", "overstay", "deportation"].includes(a.immigrationHistory);
}

function finalize(
  score: number,
  met: string[],
  missing: string[],
  blockers: string[]
): RouteEvaluation {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  let status: RouteStatus = "conditional";
  if (blockers.length > 0 || clamped < 35) status = "low";
  else if (clamped >= 68 && missing.length <= 2) status = "strong";
  return { score: clamped, status, met, missing, blockers };
}

function evaluateNlRoute(
  id: string,
  a: Answers,
  isEnglish: boolean
): RouteEvaluation {
  const txt = (ru: string, en: string) => (isEnglish ? en : ru);
  const met: string[] = [];
  const missing: string[] = [];
  const blockers: string[] = [];
  let score = 0;

  const eu = isEuNl(a);
  const hasJob = a.jobOffer === "yes";
  const hasSponsor = a.sponsor === "yes";
  const degree = hasNlDegree(a.education);
  const fundsOk = hasNlFunds(a.funds);
  const under30 = a.age === "under18" || a.age === "18-29";
  const highSalary = ["high", "veryhigh"].includes(a.salary);
  const veryHighSalary = a.salary === "veryhigh";
  const midSalary = a.salary === "medium";
  const exp2Plus = ["2-5", "5plus"].includes(a.experience);
  const mvvExempt = NL_MVV_EXEMPT.has(a.citizenship);
  const visaFree90 = NL_VISA_FREE_90.has(a.citizenship);
  const adverse = hasAdverseHistory(a);

  if (a.status === "expired" && id !== "protection") {
    blockers.push(
      txt(
        "Срок действия ВНЖ истёк — срочно проверьте статус в IND.",
        "Your residence permit has expired — clarify your status urgently with the IND."
      )
    );
    score -= 24;
  }

  if (a.passport === "no" && id !== "protection") {
    blockers.push(
      txt("Требуется действующий паспорт.", "A valid passport is required.")
    );
    score -= 10;
  }

  if (adverse && id !== "protection") {
    missing.push(
      txt(
        "Предыдущие отказы, оверстей или запрет на въезд проверяются IND индивидуально.",
        "Previous refusals, overstays, or entry bans are reviewed individually by the IND."
      )
    );
    score -= 10;
  }

  if (eu && ["hsm", "bluecard", "work", "orientation"].includes(id)) {
    return finalize(
      14,
      [
        txt(
          "Гражданство ЕС/ЕЭЗ/Швейцарии даёт право жить и работать в Нидерландах без визы IND.",
          "EU/EEA/Swiss citizenship gives you freedom to live & work without an IND permit."
        ),
      ],
      [],
      [
        txt(
          "Рабочее разрешение IND обычно не требуется гражданам ЕС/ЕЭЗ.",
          "IND work residence permits are generally unnecessary for EU/EEA citizens."
        ),
      ]
    );
  }

  switch (id) {
    case "hsm": {
      if (["work", "settle"].includes(a.goal)) score += 18;
      if (hasJob) {
        score += 24;
        met.push(txt("Есть предложение работы в Нидерландах.", "Concrete Dutch job offer present."));
      } else {
        score -= 18;
        missing.push(txt("Для HSM обязательно предложение работы от признанного спонсора IND.", "HSM requires a job offer from an IND-recognised sponsor."));
      }
      if (hasSponsor) {
        score += 26;
        met.push(txt("Работодатель — признанный спонсор IND.", "Employer is an IND-recognised sponsor."));
      } else {
        score -= 14;
        missing.push(txt("Проверьте, есть ли работодатель в публичном реестре спонсоров IND (если нет — рассмотрите EU Blue Card).", "Confirm employer is on the IND public register (otherwise check EU Blue Card)."));
      }
      if (veryHighSalary || (under30 && highSalary)) {
        score += 20;
        met.push(txt("Ожидаемая зарплата соответствует ориентиру IND.", "Expected salary aligns with IND threshold."));
      } else if (midSalary && ["yes-nl", "yes-foreign"].includes(a.graduation)) {
        score += 18;
        met.push(txt("Сниженный порог HSM доступен после Orientation Year.", "Reduced HSM salary rate applies after Orientation Year."));
      } else {
        missing.push(
          txt(
            "Зарплата должна соответствовать порогу HSM (без 8% отпускных): ориентир ~€5 688+/мес (30+), ~€4 171+ (<30) или ~€2 989+ после Zoekjaar.",
            "Salary must meet the HSM threshold (excl. 8% holiday allowance): ~€5,688+/mo (30+), ~€4,171+ (<30), or ~€2,989+ reduced Zoekjaar rate."
          )
        );
      }
      if (["it", "engineering", "science", "finance", "health"].includes(a.occupation)) score += 5;
      return finalize(score, met, missing, blockers);
    }

    case "bluecard": {
      if (["work", "settle"].includes(a.goal)) score += 18;
      if (hasJob) {
        score += 24;
        met.push(txt("Есть предложение работы (проверьте длительность контракта от 6 мес.).", "Job offer present (contract must be 6+ months)."));
      } else {
        score -= 18;
        missing.push(txt("Требуется контракт от работодателя в Нидерландах (при этом спонсорство IND НЕ обязательно!).", "Requires a Dutch employment contract (IND-recognised sponsor NOT required!)."));
      }
      if (degree) {
        score += 22;
        met.push(txt("Высшее образование подходит под EU Blue Card.", "Higher education degree fits EU Blue Card rules."));
      } else if (a.occupation === "it" && exp2Plus) {
        score += 14;
        met.push(txt("IT-специалисты могут проверить трек по опыту (3+ года за 7 лет).", "IT specialists may check the experience track (3+ yrs in 7 yrs)."));
      } else {
        score -= 16;
        missing.push(txt("Обычно нужен диплом вуза (3+ года обучения) или релевантный IT-опыт.", "Normally requires a 3+ yr higher-education degree or qualifying IT experience."));
      }
      if (veryHighSalary || (highSalary && ["yes-nl", "yes-foreign"].includes(a.graduation))) {
        score += 18;
        met.push(txt("Зарплата близка к порогу EU Blue Card NL.", "Salary aligns with NL EU Blue Card threshold."));
      } else {
        missing.push(txt("Проверьте порог Blue Card (~€5 688+/мес стандартный или сниженный ~€4 551+ для выпускников последних 3 лет).", "Check Blue Card floor (~€5,688+/mo standard or ~€4,551+ recent-grad rate)."));
      }
      if (a.sponsor === "no") {
        met.push(txt("Плюс Blue Card: работодатель не обязан быть признанным спонсором IND.", "Blue Card advantage: employer does NOT need IND-recognised sponsor status."));
      }
      return finalize(score, met, missing, blockers);
    }

    case "work": {
      if (a.goal === "work") score += 16;
      if (hasJob) {
        score += 26;
        met.push(txt("Есть предложение работы.", "Job offer present."));
      } else {
        score -= 16;
        missing.push(txt("Нужно предложение работы от нидерландского работодателя.", "Requires a job offer from a Dutch employer."));
      }
      if (exp2Plus) score += 12;
      missing.push(
        txt(
          "Обычное разрешение (GVVA/TWV) требует проверки рынка труда ЕС (доказать, что нет кандидатов из ЕС/ЕЭЗ) — сложнее, чем HSM или Blue Card.",
          "Standard GVVA/TWV requires an EU labour-market test — substantially harder than HSM or Blue Card."
        )
      );
      return finalize(score, met, missing, blockers);
    }

    case "orientation": {
      if (a.goal === "orientation") score += 26;
      else if (["work", "settle"].includes(a.goal)) score += 12;
      if (a.graduation === "yes-nl") {
        score += 48;
        met.push(txt("Недавний выпускник вуза в Нидерландах — прямое право на Orientation Year (Zoekjaar, 1 год без оффера!).", "Recent Dutch university graduate — directly eligible for Orientation Year (1 yr, no job offer!)."));
        missing.push(txt("Подать можно в течение 3 лет после выпуска (даёт право работать без ограничений и сниженный порог HSM).", "Apply within 3 yrs of graduating (grants unrestricted work & reduced HSM salary floor)."));
      } else if (a.graduation === "yes-foreign") {
        score += 34;
        met.push(txt("Недавний зарубежный выпускник — возможно право на Zoekjaar.", "Recent foreign graduate — may qualify for Orientation Year."));
        missing.push(txt("Вуз должен входить в топ-200 мировых рейтингов (QS/THE/ARWU) для магистратуры/PhD/постдока (в течение 3 лет).", "University must be top-200 ranked (QS/THE/ARWU) for Master's/PhD/post-doc within last 3 yrs."));
      } else if (a.graduation === "current") {
        score += 18;
        missing.push(txt("Подача возможна только после завершения обучения и получения диплома.", "Can only apply once your qualifying degree is completed."));
      } else {
        score -= 32;
        blockers.push(txt("Orientation Year доступен только выпускникам голландских или топ-200 мировых вузов за последние 3 года.", "Orientation Year is strictly for Dutch or top-200 global graduates from the last 3 years."));
      }
      return finalize(score, met, missing, blockers);
    }

    case "student": {
      if (eu) {
        score += 86;
        met.push(txt("Гражданство ЕС/ЕЭЗ — учёба без студенческой визы IND.", "EU/EEA citizenship — study without an IND student permit."));
        return finalize(score, met, missing, blockers);
      }
      if (a.goal === "study") score += 26;
      else if (under30 && !degree && !hasJob) score += 10;
      if (a.studyOffer === "yes") {
        score += 28;
        met.push(txt("Есть зачисление от учебного заведения.", "Admission offer present."));
      } else {
        score -= 10;
        missing.push(txt("Нужно зачисление в нидерландский вуз (признанный спонсор IND).", "Requires admission to an IND-recognised Dutch institution."));
      }
      if (a.studySponsor === "yes") {
        score += 16;
        met.push(txt("Учебное заведение — признанный спонсор IND.", "Institution is an IND-recognised sponsor."));
      } else {
        missing.push(txt("Убедитесь, что вуз входит в реестр признанных образовательных спонсоров IND.", "Confirm the school is an IND-recognised educational sponsor."));
      }
      if (fundsOk) {
        score += 18;
        met.push(txt("Финансовое обеспечение (проживание + учёба) доступно.", "Living and tuition funds appear available."));
      } else {
        score -= 16;
        missing.push(txt("Требуется подтвердить средства на проживание (~€1 094+/мес) + оплату обучения.", "Requires proof of living funds (~€1,094+/mo) plus tuition."));
      }
      return finalize(score, met, missing, blockers);
    }

    case "family": {
      if (a.goal === "family") score += 22;
      if (["dutch", "eu", "resident", "protection"].includes(a.family)) {
        score += 42;
        met.push(txt("Есть близкий родственник/партнёр с законным статусом в Нидерландах.", "Close relative/partner has qualifying status in the Netherlands."));
      } else {
        return finalize(
          0,
          [],
          [],
          [txt("Не указан партнёр или близкий родственник в Нидерландах.", "No eligible partner or close relative in the Netherlands indicated.")]
        );
      }
      if (["married", "registered", "durable", "child"].includes(a.relationship)) {
        score += 18;
        met.push(txt("Тип отношений подходит под воссоединение.", "Relationship category fits reunification rules."));
      } else {
        missing.push(txt("Нужно документально подтвердить брак, зарегистрированное партнёрство или устойчивые отношения.", "Must document marriage, registered partnership, or durable exclusive relationship."));
      }
      if (!mvvExempt && a.family !== "eu") {
        missing.push(txt("Проверьте необходимость экзамена по интеграции за рубежом (MVV) — исключение для семей HSM/Blue Card и граждан US/CA/AU/NZ/JP/KR/UK.", "Check whether MVV + civic integration exam abroad applies (exempt for HSM/Blue Card families and US/CA/AU/NZ/JP/KR/UK nationals)."));
      }
      return finalize(score, met, missing, blockers);
    }

    case "startup": {
      if (eu) {
        score += 86;
        met.push(txt("Гражданство ЕС/ЕЭЗ — бизнес и фриланс без стартап-визы.", "EU/EEA citizenship — start a business or freelance without a startup permit."));
        return finalize(score, met, missing, blockers);
      }
      if (a.goal === "business") score += 22;
      if (a.citizenship === "us") {
        score += 44;
        met.push(txt("Гражданам США доступен договор DAFT — без балльной системы и фасилитатора (вклад от €4 500)!", "US citizens qualify for DAFT — bypasses points test and facilitator (€4,500 capital)!"));
      } else if (a.citizenship === "jp") {
        score += 40;
        met.push(txt("Гражданам Японии доступен аналогичный договор о дружбе с Нидерландами.", "Japanese citizens qualify under the Dutch-Japanese Friendship Treaty."));
      }
      if (a.business === "innovative") {
        score += 26;
        met.push(txt("Инновационный проект подходит под Startup Visa (1 год).", "Innovative product/service fits the 1-year Startup Visa."));
        missing.push(txt("Обязателен контракт с признанным IND фасилитатором и регистрация в KvK.", "Requires an agreement with an IND-recognised facilitator plus KvK registration."));
      } else if (a.business === "self-employed" || a.business === "existing") {
        score += 20;
        if (!["us", "jp"].includes(a.citizenship)) {
          missing.push(txt("Для самозанятых действует строгий балльный тест IND (опыт, бизнес-план и польза экономике Нидерландов).", "Non-treaty self-employment requires passing a strict IND points test (experience, plan, added value to NL)."));
        }
      } else if (!["us", "jp"].includes(a.citizenship)) {
        score -= 24;
        missing.push(txt("Нужен конкретный инновационный стартап или бизнес-план.", "Needs a concrete innovative startup or viable business plan."));
      }
      if (fundsOk) score += 12;
      else missing.push(txt("Нужны средства на запуск и проживание.", "Requires living and business startup capital."));
      return finalize(score, met, missing, blockers);
    }

    case "visitor": {
      if (eu) {
        score += 90;
        met.push(txt("Гражданство ЕС/ЕЭЗ — свободный въезд без лимита 90/180.", "EU/EEA citizenship — unrestricted entry without the 90/180 limit."));
        return finalize(score, met, missing, blockers);
      }
      if (a.goal === "visit") score += 28;
      if (a.visitDuration === "short") {
        score += 28;
        met.push(txt("Краткосрочная поездка до 90 дней.", "Short stay up to 90 days."));
      } else {
        score -= 32;
        blockers.push(txt("Шенгенская виза / безвиз до 90 дней НЕ подходят для работы или длительного переезда.", "Short-stay Schengen/visa-free entry CANNOT be used for employment or long-term relocation."));
      }
      if (visaFree90) {
        score += 22;
        met.push(txt("Безвизовый въезд в Шенген до 90/180 дней.", "Visa-free Schengen entry up to 90/180 days."));
      } else {
        missing.push(txt("Потребуется шенгенская виза C до поездки (работа запрещена).", "Requires a Schengen C visa applied for before travel (no work)."));
      }
      return finalize(score, met, missing, blockers);
    }

    case "settlement": {
      if (eu) {
        score += 86;
        met.push(txt("ЕС/ЕЭЗ: право проживания сразу; постоянный статус после 5 лет.", "EU/EEA: immediate residence right; permanent right after 5 years."));
        return finalize(score, met, missing, blockers);
      }
      if (a.goal === "settle") score += 14;
      if (a.residence === "netherlands" && a.status === "valid") {
        score += 36;
        met.push(txt("Вы уже законно проживаете в Нидерландах.", "Already lawfully residing in the Netherlands."));
      } else {
        score -= 36;
        blockers.push(
          txt(
            "ПМЖ и гражданство нельзя получить сразу из-за рубежа — обычно нужно 5 лет законного проживания в Нидерландах.",
            "PR/citizenship cannot be obtained directly from abroad — normally requires 5 yrs lawful residence in NL."
          )
        );
      }
      missing.push(txt("Потребуется экзамен по гражданской интеграции (Inburgering) и стабильный доход.", "Requires passing the civic integration exam (Inburgering) and stable independent income."));
      return finalize(score, met, missing, blockers);
    }

    case "protection": {
      if (a.protection === "yes") {
        score += 62;
        met.push(txt("Отмечена потребность в международной защите.", "Need for international protection indicated."));
      } else if (a.protection === "unsure" || a.goal === "protection") {
        score += 20;
      } else {
        return finalize(
          0,
          [],
          [],
          [txt("Убежище применимо только при реальном преследовании или опасности.", "Asylum applies only where persecution or serious danger exists.")]
        );
      }
      if (a.citizenship === "ua") {
        met.push(txt("Граждане Украины могут проверить актуальные правила временной защиты ЕС.", "Ukrainian nationals may check current EU temporary protection rules."));
      }
      if (a.residence !== "netherlands") {
        missing.push(txt("Заявление об убежище в Нидерландах подаётся физически на территории страны (обычно через Ter Apel).", "Asylum claims in NL must be lodged physically inside the country (typically at Ter Apel)."));
      }
      return finalize(score, met, missing, blockers);
    }

    default:
      return finalize(0, [], [], []);
  }
}

function getRouteScore(id: string, a: Answers): number {
  return evaluateNlRoute(id, a, false).score;
}

function getRouteWarning(
  id: string,
  a: Answers,
  isEnglish: boolean
): string | null {
  const evaluation = evaluateNlRoute(id, a, isEnglish);
  if (evaluation.blockers.length > 0) return evaluation.blockers[0];
  if (evaluation.missing.length > 0 && evaluation.status !== "strong") {
    return evaluation.missing[0];
  }
  return null;
}

const tRu: QuizCopy = {
  title: "Навигатор иммиграции в Нидерланды",
  subtitle: "Изучите возможные варианты проживания с учётом ваших целей, образования, работы, семьи и обстоятельств.",
  reset: "Сбросить ответы",
  progress: "Прогресс",
  of: "из",
  questions: "вопросов",
  allQuestions: "Ваша ситуация",
  answered: "Отвечено",
  notAnswered: "Не отвечено",
  choose: "Выберите ответ",
  showResults: "Подобрать возможные маршруты",
  results: "Возможные маршруты",
  resultsDescription: "Маршруты отсортированы по соответствию ваших ответов упрощённому набору критериев.",
  scoreDisclaimer: "Баллы — ориентир для навигации, а не вероятность одобрения или юридическое решение о соответствии требованиям.",
  noResults: "Пока нет подходящих результатов",
  noResultsDescription: "Попробуйте проверить цель и ответы. Для некоторых маршрутов необходимы предложение, спонсор или другие конкретные условия.",
  top: "Наиболее подходящий вариант",
  requirements: "Требования и ограничения",
  limitations: "Важные ограничения",
  official: "Официальная информация",
  showAll: "Показать все результаты",
  showFewer: "Свернуть список",
  noticeTitle: "Важная информация",
  noticeText: "Иммиграционные правила, пороги зарплаты и процедуры могут меняться. Перед подачей проверьте свою ситуацию в Службе иммиграции и натурализации Нидерландов (IND).",
  rulesLink: "Перейти на сайт IND",
  passportTitle: "Требования для краткосрочного въезда",
  passportText: "Необходимость визы зависит от гражданства и цели поездки. Перед поездкой проверьте действующие правила Шенгенской зоны.",
  historyTitle: "Предыдущие миграционные проблемы",
  historyText: "Предыдущий отказ, превышение срока пребывания или запрет на въезд могут повлиять на заявление. Указывайте достоверные сведения и при необходимости получите профессиональную консультацию.",
  expiredTitle: "Требуется проверить статус пребывания",
  expiredText: "Если срок действия ВНЖ истёк, своевременно проверьте официальные правила и получите квалифицированную консультацию по вашей ситуации.",
  protectionTitle: "Международная защита",
  protectionText: "Убежище — отдельная юридическая процедура, которую нельзя оценить с помощью этой анкеты. Изучите официальную информацию и обратитесь за квалифицированной помощью.",
  generalDisclaimer: "Этот инструмент предназначен для общей навигации и не является иммиграционной или юридической консультацией. Баллы не показывают вероятность одобрения и не определяют право на получение разрешения. Проверяйте актуальные правила в IND и других компетентных органах Нидерландов.",
  footer: "Назад к навигатору мира",
};

const tEn: QuizCopy = {
  title: "Netherlands Immigration Navigator",
  subtitle: "Explore possible residence routes based on your goals, education, work, family and circumstances.",
  reset: "Reset answers",
  progress: "Progress",
  of: "of",
  questions: "questions",
  allQuestions: "Your situation",
  answered: "Answered",
  notAnswered: "Not answered",
  choose: "Choose an answer",
  showResults: "Find possible routes",
  results: "Possible routes",
  resultsDescription: "Routes are ranked by how closely your answers match a simplified set of indicators.",
  scoreDisclaimer: "Scores are navigation indicators, not approval probabilities or legal eligibility decisions.",
  noResults: "No matching route yet",
  noResultsDescription: "Try reviewing your goal and answers. Some routes require an offer, sponsor or other specific conditions.",
  top: "Closest match",
  requirements: "Requirements and limitations",
  limitations: "Important limitations",
  official: "Official information",
  showAll: "Show all results",
  showFewer: "Show fewer",
  noticeTitle: "Important notice",
  noticeText: "Immigration rules, salary thresholds and procedures can change. Verify your situation with the Dutch Immigration and Naturalisation Service (IND) before applying.",
  rulesLink: "Visit the IND website",
  passportTitle: "Short-stay entry requirements",
  passportText: "Visa requirements depend on your nationality and travel purpose. Confirm the current Schengen rules before travelling.",
  historyTitle: "Previous immigration issues",
  historyText: "A previous refusal, overstay or entry ban may affect an application. Provide accurate information and seek qualified advice if needed.",
  expiredTitle: "Residence status needs attention",
  expiredText: "If your residence permit has expired, promptly check the official rules and seek qualified advice about your circumstances.",
  protectionTitle: "International protection",
  protectionText: "Asylum is a separate legal procedure and cannot be assessed by this questionnaire. Consult official information and qualified support.",
  generalDisclaimer: "This tool provides general navigation and is not immigration or legal advice. Scores do not represent the probability of approval or determine eligibility. Check current rules with the IND and other competent Dutch authorities.",
  footer: "Back to World Navigator",
};

export const nlQuizConfig: CountryQuizConfig = {
  id: "nl",
  flagCode: "NL",
  countryNameEn: "Netherlands",
  questions,
  routes: ROUTES,
  copy: {
    ru: tRu,
    en: tEn,
  },
  officialLinks: {
    noticeUrl: "https://ind.nl/en",
    visit: {
      url: "https://www.netherlandsworldwide.nl/visa-the-netherlands",
      labelEn: "Check official visa information",
      labelRu: "Проверить официальную информацию о визах",
    },
    history: {
      url: "https://ind.nl/en",
      labelEn: "Official IND information",
      labelRu: "Официальная информация IND",
    },
    expired: {
      url: "https://ind.nl/en",
      labelEn: "Check official status information",
      labelRu: "Проверить официальный статус",
    },
    protection: {
      url: "https://ind.nl/en/asylum",
      labelEn: "Official asylum information",
      labelRu: "Официальная информация об убежище",
    },
  },
  getRouteScore,
  getRouteWarning,
  evaluateRoute: evaluateNlRoute,
};