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

const citizenshipOptions: QuizOption[] = [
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
  opt("eu", "Другая страна ЕС/ЕЭЗ или Швейцария", "Another EU/EEA country or Switzerland"),
  opt("de", "Германия", "Germany"),
  opt("fr", "Франция", "France"),
  opt("other", "Другое гражданство", "Other citizenship"),
  opt("unknown", "Не уверен(а)", "Not sure"),
];

const questions: QuizQuestion[] = [
  {
    id: "goal",
    title: "Какова ваша главная цель в Германии?",
    en: "What is your main goal in Germany?",
    description: "Выберите основную цель предполагаемого пребывания.",
    descriptionEn: "Select the main purpose of your intended stay.",
    options: [
      opt("work", "Работа по найму", "Employment"),
      opt("bluecard", "EU Blue Card для квалифицированного специалиста", "EU Blue Card for highly qualified employment"),
      opt("jobsearch", "Поиск работы без предложения работодателя", "Job search without a job offer"),
      opt("study", "Учёба в университете", "University studies"),
      opt("ausbildung", "Профессиональное обучение Ausbildung", "Vocational training (Ausbildung)"),
      opt("family", "Воссоединение семьи", "Family reunification"),
      opt("business", "Собственный бизнес или фриланс", "Self-employment or freelancing"),
      opt("visit", "Туризм или краткосрочный визит", "Tourism or short visit"),
      opt("permanent", "Постоянное проживание", "Permanent residence"),
      opt("citizenship", "Получение немецкого гражданства", "German citizenship"),
      opt("protection", "Убежище или гуманитарная защита", "Asylum or humanitarian protection"),
      opt("recognition", "Признание квалификации", "Recognition of qualifications"),
      opt("unsure", "Пока не определился", "Not sure yet"),
    ],
  },
  {
    id: "citizenship",
    title: "Какое у вас гражданство?",
    en: "What is your citizenship?",
    description: "Граждане ЕС/ЕЭЗ и Швейцарии пользуются другими правилами передвижения и проживания.",
    descriptionEn: "EU/EEA and Swiss citizens benefit from different residence and mobility rules.",
    options: citizenshipOptions,
  },
  {
    id: "age",
    title: "Сколько вам лет?",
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
    title: "Где вы сейчас проживаете?",
    en: "Where do you currently live?",
    options: [
      opt("outside", "За пределами Германии", "Outside Germany"),
      opt("germany", "В Германии на законных основаниях", "In Germany with lawful status"),
      opt("eu", "В другой стране ЕС/ЕЭЗ или Швейцарии", "In another EU/EEA country or Switzerland"),
      opt("uncertain", "Статус проживания неясен", "Residence status is uncertain"),
    ],
  },
  {
    id: "german",
    title: "Какой у вас уровень немецкого языка?",
    en: "What is your German language level?",
    description: "Требуемый уровень зависит от визового маршрута, профессии и программы.",
    descriptionEn: "The required level depends on the immigration route, profession and programme.",
    options: [
      opt("none", "Нет подтверждённого уровня", "No certified level"),
      opt("a1", "A1 — начальный", "A1 — beginner"),
      opt("a2", "A2 — базовый", "A2 — elementary"),
      opt("b1", "B1 — средний", "B1 — intermediate"),
      opt("b2", "B2 — выше среднего", "B2 — upper intermediate"),
      opt("c1", "C1 или выше", "C1 or higher"),
    ],
  },
  {
    id: "english",
    title: "Какой у вас уровень английского?",
    en: "What is your English language level?",
    options: [
      opt("none", "Не владею или начальный", "None or beginner"),
      opt("basic", "Базовый", "Basic"),
      opt("b1", "B1", "B1"),
      opt("b2", "B2", "B2"),
      opt("c1", "C1 или выше", "C1 or higher"),
    ],
  },
  {
    id: "education",
    title: "Какое у вас образование или профессиональная квалификация?",
    en: "What education or professional qualification do you have?",
    options: [
      opt("none", "Нет завершённого профессионального образования", "No completed professional qualification"),
      opt("school", "Среднее образование", "Secondary education"),
      opt("vocational", "Профессиональное образование / диплом колледжа", "Vocational qualification"),
      opt("bachelor", "Степень бакалавра или эквивалент", "Bachelor's degree or equivalent"),
      opt("master", "Магистратура или выше", "Master's degree or higher"),
      opt("regulated", "Квалификация в регулируемой профессии", "Qualification in a regulated profession"),
    ],
  },
  {
    id: "workExperience",
    title: "Каков ваш профессиональный опыт?",
    en: "How much professional experience do you have?",
    options: [
      opt("none", "Нет опыта", "No experience"),
      opt("under2", "Менее 2 лет", "Less than 2 years"),
      opt("2-5", "2–5 лет", "2–5 years"),
      opt("5plus", "Более 5 лет", "More than 5 years"),
    ],
  },
  {
    id: "germanyExperience",
    title: "Есть ли у вас опыт работы или обучения в Германии?",
    en: "Do you have work or study experience in Germany?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("no", "Нет", "No"),
      opt("current", "Сейчас работаю или учусь в Германии", "Currently working or studying in Germany"),
    ],
  },
  {
    id: "jobOffer",
    title: "Есть ли у вас предложение работы от немецкого работодателя?",
    en: "Do you have a job offer from a German employer?",
    options: [
      opt("yes", "Да, есть конкретное предложение или договор", "Yes, I have a concrete offer or contract"),
      opt("interview", "Есть переговоры или собеседования", "I have interviews or ongoing discussions"),
      opt("no", "Нет", "No"),
      opt("self", "Планирую работать на себя", "I plan to be self-employed"),
    ],
  },
  {
    id: "profession",
    title: "В какой сфере вы планируете работать?",
    en: "In which field do you plan to work?",
    options: [
      opt("it", "IT, технологии или цифровые профессии", "IT, technology or digital professions"),
      opt("engineering", "Инженерия или технические специальности", "Engineering or technical occupations"),
      opt("health", "Медицина или уход", "Healthcare or nursing"),
      opt("craft", "Ремесло, производство или строительство", "Trades, manufacturing or construction"),
      opt("business", "Бизнес, финансы или управление", "Business, finance or management"),
      opt("education", "Образование или наука", "Education or research"),
      opt("other", "Другая сфера", "Other field"),
      opt("none", "Пока не планирую работать", "I do not plan to work yet"),
    ],
  },
  {
    id: "recognition",
    title: "Как обстоят дела с признанием вашей квалификации в Германии?",
    en: "What is the status of recognition of your qualifications in Germany?",
    description: "Для некоторых профессий признание диплома или лицензия обязательны.",
    descriptionEn: "Recognition of qualifications or a licence is mandatory for some professions.",
    options: [
      opt("recognized", "Квалификация признана или сопоставима", "Recognised or comparable"),
      opt("pending", "Процесс признания начат", "Recognition process has started"),
      opt("notstarted", "Ещё не обращался за признанием", "Not yet applied for recognition"),
      opt("notneeded", "Для моей профессии признание не требуется", "Recognition is not required for my occupation"),
      opt("unknown", "Не знаю", "Not sure"),
    ],
  },
  {
    id: "state",
    title: "В какой федеральной земле Германии вы планируете жить?",
    en: "In which German federal state do you plan to live?",
    options: [
      opt("berlin", "Берлин", "Berlin"),
      opt("bavaria", "Бавария", "Bavaria"),
      opt("baden", "Баден-Вюртемберг", "Baden-Württemberg"),
      opt("nrw", "Северный Рейн — Вестфалия", "North Rhine-Westphalia"),
      opt("hesse", "Гессен", "Hesse"),
      opt("hamburg", "Гамбург", "Hamburg"),
      opt("other", "Другая земля", "Another state"),
      opt("unknown", "Пока не знаю", "Not decided yet"),
    ],
  },
  {
    id: "studyOffer",
    title: "Есть ли у вас подтверждение о зачислении в немецкое учебное заведение?",
    en: "Have you been admitted to a German educational institution?",
    options: [
      opt("yes", "Да, университет или вуз подтвердил зачисление", "Yes, a university has admitted me"),
      opt("conditional", "Есть условное зачисление или подготовительная программа", "Conditional admission or preparatory programme"),
      opt("training", "Есть предложение места Ausbildung", "I have an Ausbildung offer"),
      opt("no", "Нет", "No"),
      opt("planning", "Пока выбираю программу", "I am still choosing a programme"),
    ],
  },
  {
    id: "institution",
    title: "Проверяли ли вы требования к учебному заведению и вашему аттестату?",
    en: "Have you checked the institution and school-leaving qualification requirements?",
    options: [
      opt("yes", "Да, требования проверены", "Yes, I have checked the requirements"),
      opt("partial", "Проверил частично", "Partially checked"),
      opt("no", "Нет", "No"),
      opt("na", "Не относится к моей ситуации", "Not applicable to me"),
    ],
  },
  {
    id: "family",
    title: "Есть ли у вас близкий родственник, проживающий в Германии?",
    en: "Do you have a close family member living in Germany?",
    description: "Возможность воссоединения зависит от родства и статуса родственника.",
    descriptionEn: "Family reunification depends on the relationship and the relative's residence status.",
    options: [
      opt("spouse", "Супруг или зарегистрированный партнёр", "Spouse or registered partner"),
      opt("child", "Несовершеннолетний ребёнок", "Minor child"),
      opt("parent", "Родитель ребёнка, проживающего в Германии", "Parent of a child living in Germany"),
      opt("other", "Другой родственник", "Another relative"),
      opt("no", "Нет", "No"),
    ],
  },
  {
    id: "familyStatus",
    title: "Каков статус родственника в Германии?",
    en: "What is your relative's status in Germany?",
    options: [
      opt("citizen", "Гражданин Германии", "German citizen"),
      opt("eu", "Гражданин другой страны ЕС/ЕЭЗ", "Citizen of another EU/EEA country"),
      opt("permanent", "Постоянный вид на жительство", "Permanent residence permit"),
      opt("work", "Временный ВНЖ для работы", "Temporary work residence permit"),
      opt("study", "ВНЖ для учёбы", "Student residence permit"),
      opt("protection", "Статус защиты или убежища", "Protection or asylum status"),
      opt("unknown", "Не знаю", "Not sure"),
      opt("na", "Нет родственника в Германии", "No relative in Germany"),
    ],
  },
  {
    id: "funds",
    title: "Можете ли вы подтвердить наличие средств на проживание?",
    en: "Can you prove that you have sufficient funds for living expenses?",
    description: "Способы подтверждения зависят от типа визы: например, блокированный счёт, стипендия или обязательство спонсора.",
    descriptionEn: "Accepted proof depends on the visa type and may include a blocked account, scholarship or formal sponsorship.",
    options: [
      opt("yes", "Да, средства или подтверждение финансирования есть", "Yes, funds or financial proof are available"),
      opt("partial", "Есть часть средств", "I have some funds"),
      opt("sponsor", "Есть спонсор или стипендия", "I have a sponsor or scholarship"),
      opt("no", "Пока нет", "Not yet"),
      opt("unknown", "Не знаю, сколько требуется", "I do not know the required amount"),
    ],
  },
  {
    id: "business",
    title: "Планируете ли вы открыть бизнес или работать как фрилансер?",
    en: "Do you plan to start a business or work as a freelancer?",
    options: [
      opt("business", "Открыть компанию или коммерческий бизнес", "Start a company or commercial business"),
      opt("freelance", "Работать как фрилансер", "Work as a freelancer"),
      opt("existing", "У меня уже есть бизнес", "I already have a business"),
      opt("no", "Нет", "No"),
      opt("considering", "Рассматриваю такую возможность", "I am considering it"),
    ],
  },
  {
    id: "visitDuration",
    title: "Как долго вы планируете находиться в Германии?",
    en: "How long do you plan to stay in Germany?",
    options: [
      opt("short", "До 90 дней", "Up to 90 days"),
      opt("long", "Более 90 дней", "More than 90 days"),
      opt("permanent", "Переезд на постоянной основе", "Long-term relocation"),
      opt("unknown", "Пока не знаю", "Not sure yet"),
    ],
  },
  {
    id: "passport",
    title: "Есть ли у вас действующий паспорт?",
    en: "Do you have a valid passport?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("expiring", "Скоро истекает срок действия", "It expires soon"),
      opt("no", "Нет", "No"),
      opt("refugee", "У меня особые документы или документ беженца", "I have special travel documents or a refugee travel document"),
    ],
  },
  {
    id: "immigrationHistory",
    title: "Были ли у вас отказы в визе, нарушения или проблемы с миграционным статусом?",
    en: "Have you had visa refusals, violations or immigration status issues?",
    options: [
      opt("no", "Нет", "No"),
      opt("refusal", "Был отказ в визе или ВНЖ", "I had a visa or residence permit refusal"),
      opt("overstay", "Было превышение разрешённого срока пребывания", "I overstayed a permitted period"),
      opt("violation", "Было другое нарушение миграционных правил", "Another immigration violation"),
      opt("pending", "Есть незавершённое дело или апелляция", "A case or appeal is pending"),
      opt("prefer", "Предпочитаю обсудить это с юристом", "I prefer to discuss this with a lawyer"),
    ],
  },
  {
    id: "status",
    title: "Если вы уже в Германии, какой у вас текущий статус?",
    en: "If you are already in Germany, what is your current status?",
    options: [
      opt("none", "Я за пределами Германии", "I am outside Germany"),
      opt("visa", "Действующая национальная виза D", "Valid national D visa"),
      opt("permit", "Действующий вид на жительство", "Valid residence permit"),
      opt("eu", "Гражданство ЕС/ЕЭЗ или Швейцарии", "EU/EEA or Swiss citizenship"),
      opt("temporary", "Временная защита или другой специальный статус", "Temporary protection or another special status"),
      opt("expired", "Срок действия визы или ВНЖ истёк", "My visa or residence permit has expired"),
      opt("uncertain", "Не уверен в своём статусе", "I am unsure of my status"),
    ],
  },
  {
    id: "protection",
    title: "Связана ли ваша ситуация с преследованием, войной или угрозой безопасности?",
    en: "Is your situation related to persecution, war or a safety threat?",
    description: "Убежище и гуманитарная защита рассматриваются индивидуально компетентными органами.",
    descriptionEn: "Asylum and humanitarian protection are assessed individually by the competent authorities.",
    options: [
      opt("yes", "Да, мне может требоваться защита", "Yes, I may need protection"),
      opt("temporary", "Возможно, мне подходит временная защита", "Temporary protection may be relevant"),
      opt("no", "Нет", "No"),
      opt("unsure", "Не уверен", "Not sure"),
    ],
  },
];
const ROUTES: QuizRoute[] = [
  {
    id: "work",
    title: "Виза для квалифицированных специалистов",
    titleEn: "Visa for qualified professionals",
    category: "Работа",
    categoryEn: "Employment",
    description: "Маршрут для квалифицированных специалистов с признанным или сопоставимым профессиональным образованием и подходящим предложением работы.",
    descriptionEn: "A route for qualified professionals with a recognised or comparable qualification and suitable employment.",
    requirements: [
      "Подходящая квалификация: профессиональное образование или высшее образование в соответствии с правилами конкретного разрешения.",
      "Для многих случаев требуется конкретное предложение квалифицированной работы в Германии.",
      "Для регулируемых профессий может понадобиться признание квалификации и разрешение на профессиональную деятельность.",
      "Для граждан стран вне ЕС/ЕЭЗ обычно необходимо заранее проверить визовые требования.",
    ],
    requirementsEn: [
      "A suitable qualification, depending on the specific residence permit.",
      "A concrete offer of qualified employment is required in many cases.",
      "Regulated professions may require recognition and a professional licence.",
      "Nationals of countries outside the EU/EEA generally need to check visa requirements before travelling.",
    ],
    limitations: [
      "Одного трудового договора может быть недостаточно: проверяются квалификация, условия работы и применимые нормы.",
      "Для отдельных категорий действуют дополнительные требования, включая возрастные или финансовые.",
      "Разрешение на работу не следует считать автоматическим правом на постоянное проживание.",
    ],
    limitationsEn: [
      "An employment contract alone may not be sufficient; qualifications and employment conditions are assessed.",
      "Additional age or financial requirements may apply to certain categories.",
      "A work permit does not automatically grant permanent residence.",
    ],
    officialUrl: "https://www.make-it-in-germany.com/en/visa-residence/types/work-qualified-professionals",
  },
  {
    id: "bluecard",
    title: "Голубая карта ЕС (EU Blue Card)",
    titleEn: "EU Blue Card",
    category: "Квалифицированная работа",
    categoryEn: "Qualified employment",
    description: "Специальный вариант для подходящих специалистов с высшим образованием или соответствующей квалификацией, отвечающих требованиям к работе и заработной плате.",
    descriptionEn: "A route for eligible professionals who meet the qualification, employment and salary requirements.",
    requirements: [
      "Подходящее предложение работы в Германии.",
      "Высшее образование или другая допустимая квалификационная основа согласно действующим правилам.",
      "Зарплата должна соответствовать установленному порогу; он зависит от категории и ежегодно может меняться.",
      "Для регулируемых профессий могут потребоваться признание и лицензия.",
    ],
    requirementsEn: [
      "A suitable job offer in Germany.",
      "A qualifying higher education degree or another permitted qualification basis.",
      "The salary must meet the applicable threshold, which can vary by category and year.",
      "Recognition and a licence may be required for regulated professions.",
    ],
    limitations: [
      "Не каждое рабочее предложение подходит для Голубой карты.",
      "Порог заработной платы и правила для дефицитных профессий необходимо проверять на дату подачи.",
      "Срок получения постоянного проживания зависит от выполнения дополнительных условий, в том числе требований к немецкому языку.",
    ],
    limitationsEn: [
      "Not every job offer qualifies for an EU Blue Card.",
      "Salary thresholds and shortage-occupation rules must be checked at the time of application.",
      "Permanent residence depends on additional conditions, including German language requirements.",
    ],
    officialUrl: "https://www.make-it-in-germany.com/en/visa-residence/types/eu-blue-card",
  },
  {
    id: "opportunity",
    title: "Карта возможностей (Chancenkarte)",
    titleEn: "Opportunity Card (Chancenkarte)",
    category: "Поиск работы",
    categoryEn: "Job search",
    description: "Возможность приехать для поиска работы без заранее оформленного трудового договора, если выполнены соответствующие квалификационные, языковые и финансовые условия.",
    descriptionEn: "A route to come to Germany to search for work without a prior job offer if the qualification, language and financial conditions are met.",
    requirements: [
      "Нужно соответствовать одному из оснований получения карты возможностей.",
      "В зависимости от основания могут учитываться признание квалификации либо баллы за образование, опыт, язык и другие факторы.",
      "Необходимо подтвердить обеспечение средств на проживание.",
      "Следует проверить допустимость работы во время поиска и ограничения конкретного разрешения.",
    ],
    requirementsEn: [
      "You must qualify under one of the Opportunity Card pathways.",
      "Depending on the pathway, recognised qualifications or points for education, experience, language and other factors may apply.",
      "You must demonstrate sufficient funds for living expenses.",
      "Check the permitted work and restrictions of the specific residence title.",
    ],
    limitations: [
      "Это не гарантия трудоустройства и не автоматическое разрешение на любую работу.",
      "Балльный вариант предполагает соблюдение минимальных условий и требуемого количества баллов.",
      "Финансовые требования и допустимые виды занятости необходимо перепроверить перед подачей.",
    ],
    limitationsEn: [
      "It does not guarantee employment or unrestricted permission to work.",
      "The points-based pathway has minimum eligibility requirements and a required points total.",
      "Financial requirements and permitted work must be checked before applying.",
    ],
    officialUrl: "https://www.make-it-in-germany.com/en/visa-recognition/opportunity-card",
  },
  {
    id: "study",
    title: "Виза для учёбы в Германии",
    titleEn: "Visa for studying in Germany",
    category: "Образование",
    categoryEn: "Education",
    description: "Маршрут для поступления в признанное немецкое высшее учебное заведение или для соответствующей подготовительной программы.",
    descriptionEn: "A route for admission to a recognised German higher education institution or an eligible preparatory programme.",
    requirements: [
      "Подтверждение зачисления или подходящего подготовительного этапа.",
      "Документы об образовании, соответствующие условиям поступления.",
      "Подтверждение средств на проживание и требуемая медицинская страховка.",
      "Подтверждение языковых навыков, если этого требует программа.",
    ],
    requirementsEn: [
      "Proof of admission or an eligible preparatory measure.",
      "Educational documents that meet admission requirements.",
      "Proof of sufficient living funds and required health insurance.",
      "Proof of language proficiency where required by the programme.",
    ],
    limitations: [
      "Поступление и получение визы — отдельные процессы.",
      "Финансовые нормативы меняются; проверяйте актуальные суммы перед подачей.",
      "Правила работы студентов ограничены условиями разрешения на проживание.",
    ],
    limitationsEn: [
      "Admission and visa approval are separate processes.",
      "Financial thresholds change and must be checked before applying.",
      "Student work is subject to the applicable residence permit rules.",
    ],
    officialUrl: "https://www.make-it-in-germany.com/en/visa-recognition/visa-types/studying",
  },
  {
    id: "ausbildung",
    title: "Профессиональное обучение (Ausbildung)",
    titleEn: "Vocational training (Ausbildung)",
    category: "Образование и профессия",
    categoryEn: "Training",
    description: "Маршрут для прохождения профессионального обучения в Германии, в том числе дуального обучения в компании и профессиональной школе.",
    descriptionEn: "A route for vocational training in Germany, including dual training in a company and vocational school.",
    requirements: [
      "Как правило, необходимо подтверждение места обучения.",
      "Обычно требуется немецкий язык, часто на уровне B1, если не применимо исключение.",
      "Нужно подтвердить возможность финансировать проживание.",
      "В зависимости от программы могут требоваться документы об образовании и дополнительные согласования.",
    ],
    requirementsEn: [
      "A confirmed training place is generally required.",
      "German language skills are usually required, often at B1 unless an exception applies.",
      "You must demonstrate sufficient funds for living expenses.",
      "Educational documents and additional approvals may be required depending on the programme.",
    ],
    limitations: [
      "Требования различаются между школьным и дуальным профессиональным обучением.",
      "Наличие места обучения не гарантирует выдачу визы.",
      "Если места ещё нет, проверьте отдельные правила въезда для поиска места Ausbildung.",
    ],
    limitationsEn: [
      "Requirements differ between school-based and dual vocational training.",
      "A training offer does not guarantee visa approval.",
      "If you do not yet have a place, check the separate rules for seeking vocational training.",
    ],
    officialUrl: "https://www.make-it-in-germany.com/en/visa-recognition/visa-types/training",
  },
  {
    id: "family",
    title: "Воссоединение семьи",
    titleEn: "Family reunification",
    category: "Семья",
    categoryEn: "Family",
    description: "Возможный маршрут для определённых членов семьи человека, который живёт в Германии. Требования зависят от статуса родственника и конкретного родства.",
    descriptionEn: "A possible route for eligible family members of a person living in Germany. Requirements depend on the sponsor's status and the family relationship.",
    requirements: [
      "Документальное подтверждение семейной связи.",
      "Проверка вида на жительство или гражданства принимающего родственника.",
      "Могут требоваться документы о жилье, средствах и знании языка; существуют исключения.",
      "Для несовершеннолетних детей и отдельных категорий действуют специальные правила.",
    ],
    requirementsEn: [
      "Documentary proof of the family relationship.",
      "Verification of the sponsor's citizenship or residence permit.",
      "Housing, financial or language evidence may be required, subject to exceptions.",
      "Special rules apply to minor children and certain categories.",
    ],
    limitations: [
      "Не каждый родственник имеет право на воссоединение по стандартной процедуре.",
      "Требования зависят от статуса принимающего лица и обстоятельств дела.",
      "Необходимо проверить документы и процедуру в компетентном немецком представительстве.",
    ],
    limitationsEn: [
      "Not every relative qualifies under the standard family reunification procedure.",
      "Requirements depend on the sponsor's status and individual circumstances.",
      "Check documents and procedures with the competent German mission.",
    ],
    officialUrl: "https://www.make-it-in-germany.com/en/visa-residence/types/family-reunification",
  },
  {
    id: "business",
    title: "Предпринимательство или самостоятельная деятельность",
    titleEn: "Self-employment or freelancing",
    category: "Бизнес",
    categoryEn: "Business",
    description: "Вариант для предпринимателей и фрилансеров, если деятельность соответствует немецким требованиям и есть основания для соответствующего разрешения.",
    descriptionEn: "A route for entrepreneurs and freelancers whose planned activity meets the German requirements for the relevant residence permit.",
    requirements: [
      "Описание деятельности и подходящий бизнес-план, если он необходим.",
      "Подтверждение финансирования и способности обеспечивать собственное проживание.",
      "Для коммерческого бизнеса могут оцениваться экономический интерес и региональная потребность.",
      "Для регулируемой деятельности могут потребоваться разрешения или профессиональная лицензия.",
    ],
    requirementsEn: [
      "A description of the activity and a suitable business plan where required.",
      "Proof of financing and ability to support yourself.",
      "Commercial businesses may be assessed for economic interest and regional demand.",
      "Regulated activities may require permits or professional licences.",
    ],
    limitations: [
      "Регистрация компании сама по себе не предоставляет право на проживание.",
      "Правила для Freiberufler и Gewerbe различаются.",
      "Планируемый доход и финансовые доказательства оцениваются индивидуально.",
    ],
    limitationsEn: [
      "Registering a company alone does not grant residence rights.",
      "Rules for freelancers and commercial businesses differ.",
      "Projected income and financial evidence are assessed individually.",
    ],
    officialUrl: "https://www.make-it-in-germany.com/en/working-in-germany/starting-business/visa/visa-for-self-employed-business",
  },
  {
    id: "recognition",
    title: "Признание иностранной квалификации",
    titleEn: "Recognition of foreign qualifications",
    category: "Квалификация",
    categoryEn: "Qualifications",
    description: "Если для вашей профессии требуется признание диплома или дополнительная квалификация, стоит проверить процедуру до выбора рабочего маршрута.",
    descriptionEn: "If your profession requires qualification recognition or additional training, check the process before choosing a work route.",
    requirements: [
      "Документы об образовании и профессиональном опыте.",
      "Определение компетентного органа для конкретной профессии.",
      "Для регулируемых профессий могут требоваться лицензия, языковые экзамены или адаптационные мероприятия.",
      "В зависимости от результата могут быть доступны дополнительные визовые варианты.",
    ],
    requirementsEn: [
      "Educational documents and professional experience evidence.",
      "Identification of the competent authority for your profession.",
      "Regulated professions may require a licence, language exams or adaptation measures.",
      "Additional visa routes may be available depending on the result.",
    ],
    limitations: [
      "Признание не является единым процессом для всех профессий.",
      "Процедура может занять время и потребовать перевода документов.",
      "Результат зависит от конкретной квалификации и регулирующих правил.",
    ],
    limitationsEn: [
      "Recognition is not a single process for every occupation.",
      "The process can take time and may require translated documents.",
      "The outcome depends on the qualification and applicable rules.",
    ],
    officialUrl: "https://www.make-it-in-germany.com/en/visa-residence/recognition",
  },
  {
    id: "visitor",
    title: "Краткосрочная поездка в Германию",
    titleEn: "Short stay in Germany",
    category: "Визит",
    categoryEn: "Visit",
    description: "Для краткосрочного туризма, посещения семьи или деловой поездки может подойти безвизовый режим либо шенгенская виза — в зависимости от гражданства и цели поездки.",
    descriptionEn: "For short tourism, family visits or business trips, visa-free entry or a Schengen visa may apply depending on nationality and purpose.",
    requirements: [
      "Проверка визовых требований по гражданству и документу для поездки.",
      "Действительный проездной документ и соблюдение допустимого срока пребывания.",
      "При необходимости — подтверждение цели поездки, средств и условий размещения.",
      "Для работы или длительного проживания обычно нужен другой правовой маршрут.",
    ],
    requirementsEn: [
      "Check visa requirements based on nationality and travel document.",
      "A valid travel document and compliance with the permitted stay period.",
      "Where required, evidence of purpose, funds and accommodation.",
      "Work or long-term residence usually requires a different legal route.",
    ],
    limitations: [
      "Краткосрочный визит обычно не даёт права работать.",
      "Безвизовый въезд зависит от гражданства и других условий.",
      "Правило 90 дней из 180 дней применяется к соответствующим краткосрочным поездкам в Шенгенской зоне.",
    ],
    limitationsEn: [
      "A short-stay visit generally does not authorise employment.",
      "Visa-free entry depends on nationality and other conditions.",
      "The 90-days-in-any-180-day-period rule applies to relevant short stays in the Schengen Area.",
    ],
    officialUrl: "https://www.auswaertiges-amt.de/en/visa-service",
  },
  {
    id: "permanent",
    title: "Постоянный вид на жительство (Niederlassungserlaubnis)",
    titleEn: "Settlement permit (Niederlassungserlaubnis)",
    category: "Постоянное проживание",
    categoryEn: "Permanent residence",
    description: "Постоянное разрешение на проживание может быть доступно после выполнения требований, которые зависят от вашего текущего статуса и истории проживания.",
    descriptionEn: "A settlement permit may be available after meeting requirements that depend on your current status and residence history.",
    requirements: [
      "Подходящий текущий вид на жительство и необходимый период проживания, если он предусмотрен соответствующей нормой.",
      "Как правило, учитываются средства к существованию и пенсионные взносы в применимых случаях.",
      "Могут требоваться немецкий язык, базовые знания правового и общественного устройства, жильё.",
      "Для отдельных категорий, включая некоторых обладателей Голубой карты, предусмотрены специальные условия.",
    ],
    requirementsEn: [
      "An eligible current residence permit and the required residence period where applicable.",
      "Livelihood and pension contributions are generally assessed where required.",
      "German language, knowledge of the legal and social system, and housing may be required.",
      "Special rules apply to certain categories, including some EU Blue Card holders.",
    ],
    limitations: [
      "Единого срока для всех категорий нет.",
      "Временная защита и некоторые специальные статусы регулируются отдельно.",
      "Перед подачей необходимо проверить условия для вашего конкретного разрешения.",
    ],
    limitationsEn: [
      "There is no single qualifying period for every category.",
      "Temporary protection and certain special statuses are subject to separate rules.",
      "Check the requirements for your specific residence permit before applying.",
    ],
    officialUrl: "https://www.make-it-in-germany.com/en/visa-residence/living-permanently-in-germany",
  },
  {
    id: "citizenship",
    title: "Натурализация и гражданство Германии",
    titleEn: "German naturalisation and citizenship",
    category: "Гражданство",
    categoryEn: "Citizenship",
    description: "Натурализация возможна при соблюдении требований немецкого законодательства к сроку проживания, статусу, языку и другим условиям.",
    descriptionEn: "Naturalisation may be possible if you meet German legal requirements for residence, status, language and other conditions.",
    requirements: [
      "Необходимый срок законного обычного проживания; стандартные сроки и исключения нужно проверять по действующему закону.",
      "Подходящий статус проживания и подтверждение личности и гражданства.",
      "Как правило, требуется немецкий язык на уровне B1 и знание правового и общественного устройства, если не применяется исключение.",
      "Обычно проверяются способность обеспечивать себя, отсутствие определённых судимостей и другие законные условия.",
    ],
    requirementsEn: [
      "The required period of lawful habitual residence; standard periods and exceptions must be checked under current law.",
      "Eligible residence status and proof of identity and nationality.",
      "German at B1 and knowledge of the legal and social system are generally required unless an exception applies.",
      "Livelihood, certain criminal convictions and other statutory conditions are generally assessed.",
    ],
    limitations: [
      "Заполнение анкеты не подтверждает право на гражданство.",
      "Срок проживания сам по себе не гарантирует положительное решение.",
      "Правила могут меняться; решение принимает компетентный орган по гражданству.",
    ],
    limitationsEn: [
      "Completing this questionnaire does not establish eligibility for citizenship.",
      "The residence period alone does not guarantee approval.",
      "Rules can change; the competent naturalisation authority makes the decision.",
    ],
    officialUrl: "https://www.einbuergerung.de/",
  },
  {
    id: "protection",
    title: "Убежище и международная защита",
    titleEn: "Asylum and international protection",
    category: "Защита",
    categoryEn: "Protection",
    description: "Если вы опасаетесь преследования или серьёзного вреда при возвращении, изучите официальную процедуру убежища и доступные консультационные службы.",
    descriptionEn: "If you fear persecution or serious harm upon return, review the official asylum process and available advice services.",
    requirements: [
      "Рассмотрение проводится компетентными органами на основании индивидуальных обстоятельств.",
      "Важно сообщать правдивую информацию и по возможности сохранять относящиеся к делу документы.",
      "Для людей с временной защитой могут действовать отдельные правила.",
      "При необходимости следует получить квалифицированную правовую консультацию.",
    ],
    requirementsEn: [
      "The competent authorities assess each case based on individual circumstances.",
      "Provide truthful information and preserve relevant documents where possible.",
      "Separate rules may apply to people covered by temporary protection.",
      "Seek qualified legal advice where necessary.",
    ],
    limitations: [
      "Нельзя заранее гарантировать предоставление убежища или определённого статуса.",
      "Процедура зависит от обстоятельств, применимого права и компетенции органов.",
      "Не следует выбирать этот маршрут только как альтернативу обычной миграции.",
    ],
    limitationsEn: [
      "Asylum or a particular protection status cannot be guaranteed in advance.",
      "The process depends on the circumstances, applicable law and competent authorities.",
      "This route should not be used merely as an alternative to ordinary immigration.",
    ],
    officialUrl: "https://www.bamf.de/EN/Themen/AsylFluechtlingsschutz/asylfluechtlingsschutz-node.html",
  },
];
const tRu = {
  title: "Навигатор иммиграции в Германию",
  subtitle:
    "Ответьте на вопросы, чтобы предварительно определить подходящие визовые маршруты, варианты проживания, учёбы, работы и натурализации в Германии.",
  reset: "Сбросить ответы",
  progress: "Заполнено",
  of: "из",
  questions: "вопросов",
  allQuestions: "Ваша ситуация",
  answered: "Заполнено",
  notAnswered: "Не заполнено",
  choose: "Выберите ответ",
  showResults: "Подобрать варианты",
  results: "Возможные маршруты",
  resultsDescription:
    "Результаты ранжированы по совпадению ваших ответов с общими признаками маршрутов.",
  scoreDisclaimer:
    "Баллы показывают ориентировочное совпадение ответов, а не вероятность одобрения, юридическое заключение или подтверждение права на визу.",
  noResults: "Пока недостаточно данных",
  noResultsDescription:
    "Ответьте на несколько вопросов, чтобы получить предварительный список маршрутов.",
  top: "Наиболее подходящий",
  requirements: "Основные требования",
  limitations: "Ограничения и что проверить",
  official: "Официальный источник",
  showAll: "Показать все варианты",
  showFewer: "Свернуть список",
  noticeTitle: "Важная информация",
  noticeText:
    "Навигатор предназначен для первичной ориентации. Требования зависят от гражданства, цели въезда, индивидуальных обстоятельств и действующего законодательства Германии. Перед подачей документов сверяйтесь с официальными источниками и компетентным ведомством.",
  rulesLink: "Официальный портал миграции",
  passportTitle: "Проверьте требования для въезда",
  passportText:
    "Необходимость визы зависит от гражданства, проездного документа, цели поездки и продолжительности пребывания. Правила краткосрочного въезда отличаются от правил работы и долгосрочного проживания.",
  historyTitle: "Предыдущие миграционные решения",
  historyText:
    "Отказы, нарушения сроков пребывания и незавершённые дела могут влиять на дальнейшие действия. В сложной ситуации полезна консультация квалифицированного миграционного юриста.",
  expiredTitle: "Истёкший статус пребывания",
  expiredText:
    "Если срок визы или вида на жительство истёк, не полагайтесь на общий результат анкеты. Незамедлительно уточните ситуацию в компетентной Ausländerbehörde и при необходимости получите юридическую консультацию.",
  protectionTitle: "Вопросы защиты и убежища",
  protectionText:
    "Если вам угрожает опасность, обратитесь за официальной информацией и квалифицированной консультацией. Не отправляйте через эту анкету документы, содержащие чувствительные сведения.",
  generalDisclaimer:
    "Информация предоставляется только для общей ориентации и не является юридической консультацией. Миграционные правила Германии могут меняться. Решение о визе, разрешении на проживание, натурализации или защите принимает компетентный государственный орган.",
  footer: "Вернуться к мировому навигатору",
};

const tEn = {
  title: "Germany Immigration Navigator",
  subtitle:
    "Answer a few questions to identify potentially relevant German visa routes, residence options, work, study and naturalisation pathways.",
  reset: "Reset answers",
  progress: "Completed",
  of: "of",
  questions: "questions",
  allQuestions: "Your situation",
  answered: "Answered",
  notAnswered: "Not answered",
  choose: "Choose an answer",
  showResults: "Find possible routes",
  results: "Possible routes",
  resultsDescription:
    "Results are ranked according to how closely your answers match general route characteristics.",
  scoreDisclaimer:
    "Scores indicate approximate alignment with your answers. They are not approval probabilities, legal advice or confirmation of visa eligibility.",
  noResults: "Not enough information yet",
  noResultsDescription:
    "Answer a few questions to see a preliminary list of routes.",
  top: "Best match",
  requirements: "Main requirements",
  limitations: "Limitations and items to check",
  official: "Official source",
  showAll: "Show all routes",
  showFewer: "Show fewer",
  noticeTitle: "Important information",
  noticeText:
    "This navigator is for initial orientation only. Requirements depend on nationality, purpose of entry, individual circumstances and current German law. Check official sources and the competent authority before applying.",
  rulesLink: "Official immigration portal",
  passportTitle: "Check entry requirements",
  passportText:
    "Visa requirements depend on nationality, travel document, purpose and length of stay. Short visits are subject to different rules from employment and long-term residence.",
  historyTitle: "Previous immigration decisions",
  historyText:
    "Refusals, overstays and pending cases may affect your next steps. In complex situations, consider consulting a qualified immigration lawyer.",
  expiredTitle: "Expired residence status",
  expiredText:
    "If your visa or residence permit has expired, do not rely on this questionnaire. Contact the competent Ausländerbehörde promptly and obtain legal advice if necessary.",
  protectionTitle: "Protection and asylum",
  protectionText:
    "If you face danger, seek official information and qualified advice. Do not submit sensitive personal documents through this questionnaire.",
  generalDisclaimer:
    "This information is for general orientation only and is not legal advice. German immigration rules can change. Decisions on visas, residence permits, naturalisation and protection are made by the competent public authority.",
  footer: "Back to the world navigator",
};

const DE_EU_CITIZENSHIPS = new Set(["de", "fr", "eu"]);
const DE_VISA_FREE_CITIZENSHIPS = new Set([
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
const DE_PRIVILEGED_41 = new Set(["us", "ca", "gb", "au", "nz", "jp", "kr"]);

const GERMAN_RANK: Record<string, number> = {
  none: 0,
  a1: 1,
  a2: 2,
  b1: 3,
  b2: 4,
  c1: 5,
};

const ENGLISH_RANK: Record<string, number> = {
  none: 0,
  basic: 1,
  b1: 2,
  b2: 3,
  c1: 4,
};

function isEuCitizen(a: Answers): boolean {
  return DE_EU_CITIZENSHIPS.has(a.citizenship) || a.status === "eu";
}

function hasQualifiedEdu(a: Answers): boolean {
  return ["vocational", "bachelor", "master", "regulated"].includes(
    a.education
  );
}

function hasUniDegree(a: Answers): boolean {
  return ["bachelor", "master", "regulated"].includes(a.education);
}

function hasFundsProof(a: Answers): boolean {
  return a.funds === "yes" || a.funds === "sponsor";
}

function hasAdverseHistory(a: Answers): boolean {
  return ["refusal", "overstay", "violation", "pending", "prefer"].includes(
    a.immigrationHistory
  );
}

function calcChancenkartePoints(a: Answers): {
  points: number;
  meetsGate: boolean;
  directTrack: boolean;
  breakdown: string[];
} {
  const de = GERMAN_RANK[a.german] ?? 0;
  const en = ENGLISH_RANK[a.english] ?? 0;
  const qualified = hasQualifiedEdu(a);
  const directTrack = qualified && a.recognition === "recognized";
  const meetsGate = qualified && (de >= 1 || en >= 3);

  let points = 0;
  const breakdown: string[] = [];

  if (a.recognition === "pending") {
    points += 4;
    breakdown.push("+4 partial recognition");
  }
  if (
    ["it", "engineering", "health", "craft", "education"].includes(a.profession)
  ) {
    points += 1;
    breakdown.push("+1 shortage field");
  }
  if (qualified && a.workExperience === "5plus") {
    points += 3;
    breakdown.push("+3 5y+ exp");
  } else if (qualified && a.workExperience === "2-5") {
    points += 2;
    breakdown.push("+2 2-5y exp");
  }
  if (de >= 4) {
    points += 3;
    breakdown.push("+3 German B2+");
  } else if (de === 3) {
    points += 2;
    breakdown.push("+2 German B1");
  } else if (de === 2) {
    points += 1;
    breakdown.push("+1 German A2");
  }
  if (en >= 4) {
    points += 1;
    breakdown.push("+1 English C1+");
  }
  if (["under18", "18-29", "30-34"].includes(a.age)) {
    points += 2;
    breakdown.push("+2 age ≤35");
  } else if (a.age === "35-44") {
    points += 1;
    breakdown.push("+1 age 36–40 (verify exact age)");
  }
  if (["yes", "current"].includes(a.germanyExperience)) {
    points += 1;
    breakdown.push("+1 prior DE stay");
  }

  return { points, meetsGate, directTrack, breakdown };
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

function evaluateDeRoute(
  id: string,
  a: Answers,
  isEnglish: boolean
): RouteEvaluation {
  const txt = (ru: string, en: string) => (isEnglish ? en : ru);
  const met: string[] = [];
  const missing: string[] = [];
  const blockers: string[] = [];
  let score = 0;

  const eu = isEuCitizen(a);
  const de = GERMAN_RANK[a.german] ?? 0;
  const en = ENGLISH_RANK[a.english] ?? 0;
  const qualified = hasQualifiedEdu(a);
  const degree = hasUniDegree(a);
  const fundsOk = hasFundsProof(a);
  const adverse = hasAdverseHistory(a);
  const visaFree = DE_VISA_FREE_CITIZENSHIPS.has(a.citizenship);
  const privileged41 = DE_PRIVILEGED_41.has(a.citizenship);

  if (a.status === "expired" || a.status === "uncertain") {
    if (id !== "protection") {
      blockers.push(
        txt(
          "Истёкший или неясный статус пребывания — сначала уточните в Ausländerbehörde.",
          "Expired or uncertain residence status — clarify with the Ausländerbehörde first."
        )
      );
      score -= 22;
    }
  }
  if (a.passport === "no" && id !== "protection") {
    blockers.push(
      txt(
        "Нет действующего паспорта — потребуется проездной документ.",
        "No valid passport — a valid travel document is required."
      )
    );
    score -= 10;
  }
  if (
    adverse &&
    ["work", "bluecard", "opportunity", "study", "ausbildung", "family", "visitor"].includes(id)
  ) {
    missing.push(
      txt(
        "Предыдущие отказы или нарушения проверяются индивидуально.",
        "Previous refusals or immigration issues are reviewed individually."
      )
    );
    score -= 10;
  }

  if (eu && ["bluecard", "opportunity", "recognition"].includes(id)) {
    return finalize(
      12,
      [
        txt(
          "Гражданство ЕС/ЕЭЗ/Швейцарии даёт право жить и работать в Германии без визы.",
          "EU/EEA/Swiss citizenship gives you freedom of movement without a visa."
        ),
      ],
      [],
      [
        txt(
          "Эта визовая категория обычно не требуется гражданам ЕС/ЕЭЗ.",
          "This visa category is generally unnecessary for EU/EEA citizens."
        ),
      ]
    );
  }

  switch (id) {
    case "work": {
      if (eu) {
        score += 88;
        met.push(
          txt(
            "Гражданство ЕС/ЕЭЗ — разрешение на работу в Германии не требуется.",
            "EU/EEA citizenship — no German work permit required."
          )
        );
        return finalize(score, met, missing, blockers);
      }
      if (a.goal === "work") score += 28;
      else if (a.goal === "bluecard") score += 16;

      if (a.jobOffer === "yes") {
        score += 28;
        met.push(
          txt("Есть предложение работы от работодателя.", "You have a concrete job offer.")
        );
      } else if (a.jobOffer === "interview") {
        score += 10;
        missing.push(
          txt("Нужен подписанный трудовой договор (оффер).", "A signed job contract/offer is still needed.")
        );
      } else {
        score -= 14;
        missing.push(
          txt(
            "Требуется конкретное предложение работы в Германии (без оффера рассмотрите Chancenkarte).",
            "Requires a concrete job offer in Germany (without an offer, check the Opportunity Card)."
          )
        );
      }

      if (qualified) {
        score += 18;
        met.push(
          txt("Есть профессиональная или высшая квалификация.", "You have a vocational or higher qualification.")
        );
      } else if (["2-5", "5plus"].includes(a.workExperience)) {
        score += 8;
        missing.push(
          txt(
            "Без диплома проверьте трек с 2+ годами практического опыта (§19c(2)) и порогом зарплаты.",
            "Without a formal degree, check the 2+ yr practical experience track (§19c(2)) and salary floor."
          )
        );
      } else {
        score -= 15;
        missing.push(
          txt(
            "Не хватает признанной квалификации или 2+ лет профильного опыта.",
            "Missing a recognised qualification or 2+ years of relevant experience."
          )
        );
      }

      if (["recognized", "notneeded"].includes(a.recognition)) {
        score += 12;
        met.push(
          txt("Признание диплома уже есть или не требуется.", "Recognition is complete or not required.")
        );
      } else {
        missing.push(
          txt(
            "Нужно проверить признание квалификации (anabin / ZAB / IHK) или разрешение на профессию.",
            "Verify qualification recognition (anabin / ZAB / IHK) or licensing for regulated roles."
          )
        );
      }

      if (["health", "craft"].includes(a.profession) && de < 3) {
        missing.push(
          txt(
            "Для медицины/ремесла часто требуется немецкий язык от B1–B2.",
            "Healthcare/trades typically require German B1–B2."
          )
        );
      }
      if (privileged41) {
        met.push(
          txt(
            "Привилегированное гражданство (§41 AufenthV): подача на ВНЖ возможна внутри Германии.",
            "Privileged nationality (§41 AufenthV): may apply for the permit inside Germany."
          )
        );
      }
      return finalize(score, met, missing, blockers);
    }

    case "bluecard": {
      if (a.goal === "bluecard") score += 30;
      else if (a.goal === "work") score += 20;

      const itExperienceTrack =
        !degree &&
        a.profession === "it" &&
        ["2-5", "5plus"].includes(a.workExperience);

      if (degree) {
        score += 24;
        met.push(
          txt("Есть высшее образование (подходит под Blue Card).", "Higher education degree fits EU Blue Card rules.")
        );
      } else if (itExperienceTrack) {
        score += 18;
        met.push(
          txt(
            "IT-специалист с опытом — доступен специальный IT-трек без высшего образования.",
            "IT specialist with experience — eligible for the non-degree IT Blue Card track."
          )
        );
        missing.push(
          txt(
            "Нужно документально подтвердить от 3 лет сопоставимого IT-опыта за последние 7 лет.",
            "Must document 3+ years of comparable IT experience within the last 7 years."
          )
        );
      } else {
        score -= 18;
        missing.push(
          txt(
            "Обычно требуется высшее образование (исключение: IT с 3+ годами опыта за 7 лет).",
            "Normally requires a university degree (exception: IT specialists with 3+ yrs experience in 7 yrs)."
          )
        );
      }

      if (a.jobOffer === "yes") {
        score += 28;
        met.push(
          txt("Есть конкретное предложение работы в Германии.", "Concrete German job offer present.")
        );
      } else if (a.jobOffer === "interview") {
        score += 8;
        missing.push(
          txt("Для Blue Card нужен подписанный контракт (минимум 6 мес.).", "Requires a signed employment contract (6+ mo).")
        );
      } else {
        score -= 18;
        missing.push(
          txt("Нет предложения работы — подача на Blue Card без оффера невозможна.", "No job offer — EU Blue Card cannot be filed without one.")
        );
      }

      if (["recognized", "notneeded"].includes(a.recognition)) {
        score += 10;
        met.push(
          txt("Диплом признан/сопоставим (anabin/ZAB).", "Qualification is recognised or comparable.")
        );
      } else if (degree) {
        missing.push(
          txt("Проверьте статус вуза и диплома в anabin (H+) или через ZAB.", "Check degree comparability in anabin (H+) or via ZAB.")
        );
      }

      missing.push(
        txt(
          "Зарплата должна достигать актуального порога Blue Card (общий или сниженный для IT/дефицитных профессий).",
          "Salary must meet the current annual Blue Card threshold (general or reduced shortage/IT/recent-grad rate)."
        )
      );
      if (a.profession === "it" || a.profession === "engineering" || a.profession === "health") {
        met.push(
          txt("Профессия может подпадать под сниженный порог зарплаты.", "Occupation may qualify for the lower shortage salary threshold.")
        );
      }
      return finalize(score, met, missing, blockers);
    }

    case "opportunity": {
      const ck = calcChancenkartePoints(a);
      if (a.goal === "jobsearch") score += 28;
      else if (a.jobOffer === "no" && ["work", "bluecard", "unsure"].includes(a.goal)) score += 16;

      if (ck.directTrack) {
        score += 36;
        met.push(
          txt(
            "Прямой трек Chancenkarte: полное признание квалификации — баллы не нужны.",
            "Direct Chancenkarte track: fully recognised qualification — no points threshold needed."
          )
        );
      } else if (ck.meetsGate && ck.points >= 6) {
        score += 34;
        met.push(
          txt(
            `Балльный трек: ~${ck.points} баллов (порог 6): ${ck.breakdown.join(", ")}.`,
            `Points track: ~${ck.points} pts (6 needed): ${ck.breakdown.join(", ")}.`
          )
        );
      } else if (ck.meetsGate) {
        score += 12;
        missing.push(
          txt(
            `Сейчас предварительно ~${ck.points} из 6 баллов (${ck.breakdown.join(", ") || "нет баллов"}). Не хватает опыта, языка или частичного признания.`,
            `Estimated ~${ck.points}/6 points so far (${ck.breakdown.join(", ") || "none"}). Add experience, language, or partial recognition.`
          )
        );
      } else {
        score -= 18;
        if (!qualified) {
          missing.push(
            txt(
              "Минимальный порог Chancenkarte: 2+ года профобразования или диплом вуза.",
              "Minimum gate: 2+ year vocational qualification or university degree."
            )
          );
        }
        if (de < 1 && en < 3) {
          missing.push(
            txt(
              "Нужен сертификат немецкого не ниже A1 ИЛИ английского не ниже B2.",
              "Requires certified German A1+ OR English B2+."
            )
          );
        }
      }

      if (fundsOk) {
        score += 18;
        met.push(
          txt(
            "Подтверждение средств на проживание доступно.",
            "Proof of living funds appears available."
          )
        );
      } else {
        score -= 14;
        missing.push(
          txt(
            "Обязателен блокированный счёт (~€1 091/мес / ~€13 092 в год), поручительство или контракт на подработку.",
            "Requires a blocked account (~€1,091/mo / ~€13,092/yr), formal sponsorship, or qualifying part-time offer."
          )
        );
      }
      if (a.jobOffer === "yes") {
        missing.push(
          txt(
            "У вас уже есть оффер — лучше сразу идти по Blue Card или рабочей визе (§18a/§18b).",
            "You already have an offer — apply directly for EU Blue Card or Skilled Worker instead."
          )
        );
        score -= 12;
      }
      return finalize(score, met, missing, blockers);
    }

    case "study": {
      if (eu) {
        score += 82;
        met.push(
          txt("Гражданство ЕС/ЕЭЗ — учёба без студенческой визы.", "EU/EEA citizenship — study without a student visa.")
        );
        return finalize(score, met, missing, blockers);
      }
      if (a.goal === "study") score += 32;
      else if (["18-29", "under18"].includes(a.age) && !degree && !a.jobOffer) score += 12;

      if (a.studyOffer === "yes" || a.studyOffer === "conditional") {
        score += 28;
        met.push(
          txt(
            "Есть зачисление или условное приглашение / Studienkolleg.",
            "Admission or conditional/Studienkolleg offer present."
          )
        );
      } else {
        score -= 10;
        missing.push(
          txt(
            "Нужно зачисление в признанный немецкий вуз или Studienkolleg.",
            "Requires admission to a recognised German university or Studienkolleg."
          )
        );
      }

      if (fundsOk) {
        score += 18;
        met.push(txt("Финансовое обеспечение (блокированный счёт / спонсор) возможно.", "Living funds / sponsor appears available."));
      } else {
        score -= 14;
        missing.push(
          txt(
            "Обязателен блокированный счёт (~€11 904/год), стипендия или поручительство.",
            "Mandatory blocked account (~€11,904/yr), scholarship, or formal obligation (Verpflichtungserklärung)."
          )
        );
      }

      if (de >= 4 || en >= 3) {
        score += 10;
        met.push(txt("Языковой уровень подходит для программ на немецком или английском.", "Language level suits German- or English-taught programmes."));
      } else {
        missing.push(
          txt("Проверьте язык обучения: обычно нужен немецкий B2/C1 или английский B2/C1.", "Check language requirement: typically German B2/C1 or English B2/C1.")
        );
      }
      return finalize(score, met, missing, blockers);
    }

    case "ausbildung": {
      if (eu) {
        score += 72;
        met.push(txt("Гражданство ЕС/ЕЭЗ — Ausbildung без визы.", "EU/EEA citizenship — Ausbildung without a visa."));
        return finalize(score, met, missing, blockers);
      }
      if (a.goal === "ausbildung") score += 32;
      else if (["18-29", "under18", "30-34"].includes(a.age) && !degree) score += 14;

      if (a.studyOffer === "training") {
        score += 30;
        met.push(txt("Есть подтверждённое место обучения Ausbildung.", "Confirmed Ausbildung training place."));
      } else {
        score -= 8;
        missing.push(
          txt(
            "Нужно место обучения от компании/школы (при отсутствии места — отдельная виза для поиска Ausbildung).",
            "Needs a training contract from a company/school (or check the separate Ausbildung-seeker visa)."
          )
        );
      }

      if (!degree) {
        met.push(
          txt(
            "Диплом вуза НЕ требуется — достаточно школьного аттестата.",
            "No university degree required — a school-leaving certificate is usually enough."
          )
        );
      }

      if (de >= 3) {
        score += 16;
        met.push(txt("Немецкий B1+ соответствует типичным требованиям Ausbildung.", "German B1+ matches typical Ausbildung requirements."));
      } else if (de === 2) {
        score += 6;
        missing.push(txt("Немецкий A2 иногда допустим, но обычно требуют B1.", "German A2 can work in some shortages, though B1 is standard."));
      } else {
        score -= 12;
        missing.push(
          txt(
            "Критически важен немецкий язык — обычно нужен уровень B1.",
            "German language is critical — level B1 is typically required."
          )
        );
      }

      if (fundsOk) {
        score += 8;
        met.push(txt("Финансовая подушка есть (дуальный Ausbildung обычно оплачивается).", "Backup funds available (dual Ausbildung is normally paid)."));
      } else {
        missing.push(
          txt(
            "Проверьте размер стипендии: если ниже прожиточного минимума, потребуется доплата на блокированный счёт.",
            "Check training pay: if below the living-cost minimum, top-up proof of funds is needed."
          )
        );
      }
      return finalize(score, met, missing, blockers);
    }

    case "family": {
      if (eu && ["spouse", "child", "parent"].includes(a.family)) {
        score += 80;
        met.push(txt("ЕС/ЕЭЗ: упрощённое право на проживание с семьёй.", "EU/EEA: streamlined family residence rights."));
        return finalize(score, met, missing, blockers);
      }
      if (a.goal === "family") score += 30;
      if (["spouse", "child", "parent"].includes(a.family)) {
        score += 26;
        met.push(txt("Близкое родство соответствует типовым категориям воссоединения.", "Close relationship matches eligible family categories."));
      } else if (a.family === "other") {
        score -= 10;
        missing.push(
          txt("Другие родственники воссоединяются только в исключительных случаях.", "Other relatives qualify only in exceptional hardship cases.")
        );
      } else {
        score -= 35;
        blockers.push(
          txt("Не указан близкий родственник, проживающий в Германии.", "No qualifying close relative in Germany indicated.")
        );
      }

      if (["citizen", "eu", "permanent", "work", "protection"].includes(a.familyStatus)) {
        score += 18;
        met.push(txt("Статус родственника в Германии допускает воссоединение.", "Sponsor's status in Germany generally permits reunification."));
      } else if (a.familyStatus === "study") {
        missing.push(txt("При студенческом ВНЖ действуют строгие лимиты и требования по доходу.", "Strict income and eligibility rules apply when joining a student permit holder."));
      } else if (["spouse", "child", "parent"].includes(a.family)) {
        missing.push(txt("Уточните статус проживания родственника в Германии.", "Confirm your relative's residence status in Germany."));
      }

      if (a.family === "spouse" && de < 1 && !privileged41) {
        missing.push(
          txt(
            "Супругу обычно нужен сертификат немецкого A1 (исключения: супруги владельцев Blue Card, граждан ЕС и ряда стран).",
            "Spouses typically need German A1 (exemptions: Blue Card/EU spouses and privileged nationalities)."
          )
        );
      }
      return finalize(score, met, missing, blockers);
    }

    case "business": {
      if (eu) {
        score += 82;
        met.push(txt("Гражданство ЕС/ЕЭЗ — бизнес и фриланс без визы §21.", "EU/EEA citizenship — start a business or freelance without a §21 visa."));
        return finalize(score, met, missing, blockers);
      }
      if (a.goal === "business") score += 30;
      if (["business", "freelance", "existing"].includes(a.business)) {
        score += 24;
        met.push(txt("Есть план бизнеса, действующий бизнес или фриланс-профиль.", "Clear business, existing company, or freelance plan."));
      } else if (a.business === "considering") {
        score += 8;
        missing.push(txt("Сформируйте конкретный бизнес-план или договоры с клиентами.", "Prepare a concrete business plan or German client letters."));
      } else {
        score -= 22;
        missing.push(txt("Нет намерения вести бизнес или фриланс в Германии.", "No stated business or freelancing plan in Germany."));
      }

      if (fundsOk) {
        score += 18;
        met.push(txt("Финансирование проекта/проживания подтверждаемо.", "Project/living financing appears available."));
      } else {
        score -= 14;
        missing.push(txt("Нужно подтверждённое финансирование, капитал или устойчивые контракты.", "Requires secured capital, financing, or viable client contracts."));
      }

      if (a.business === "freelance") {
        met.push(txt("Формат Freiberufler (§21(5)) обычно быстрее и проще, чем открытие GmbH.", "Freiberufler (§21(5)) is typically simpler and faster than commercial self-employment."));
      }
      if (a.age === "45plus") {
        missing.push(txt("После 45 лет для §21 обязательно подтверждение пенсионного обеспечения.", "Applicants aged 45+ must prove adequate pension provision for §21."));
      }
      return finalize(score, met, missing, blockers);
    }

    case "recognition": {
      if (a.goal === "recognition") score += 28;
      if (a.recognition === "pending") {
        score += 24;
        met.push(txt("Процесс признания квалификации уже запущен.", "Qualification recognition process is already underway."));
      } else if (a.recognition === "notstarted") {
        score += 14;
        missing.push(txt("Нужно получить уведомление о частичном признании (Defizitbescheid) или найти работодателя под Recognition Partnership.", "Obtain a deficit notice (Defizitbescheid) or an employer for a Recognition Partnership."));
      }
      if (a.education === "regulated" || a.profession === "health") {
        score += 20;
        met.push(txt("Регулируемая профессия/медицина — целевой профиль для §16d.", "Regulated/healthcare occupation fits the §16d recognition route."));
      }
      if (a.recognition === "recognized" || a.recognition === "notneeded") {
        score -= 22;
        missing.push(txt("Если признание уже есть или не нужно, выбирайте Blue Card или рабочую визу.", "If recognition is complete or unnecessary, go directly to Blue Card or Skilled Worker."));
      }
      if (!fundsOk && a.jobOffer !== "yes") {
        missing.push(txt("Для адаптации в Германии нужны средства или контракт с работодателем (Anerkennungspartnerschaft).", "Need living funds or an employer contract (Recognition Partnership)."));
      }
      return finalize(score, met, missing, blockers);
    }

    case "visitor": {
      if (eu) {
        score += 80;
        met.push(txt("Гражданство ЕС/ЕЭЗ — свободный въезд без лимита 90/180.", "EU/EEA citizenship — unrestricted entry without the 90/180 cap."));
        return finalize(score, met, missing, blockers);
      }
      if (a.goal === "visit") score += 32;
      if (a.visitDuration === "short") {
        score += 28;
        met.push(txt("Краткосрочная поездка до 90 дней.", "Short stay up to 90 days."));
      } else if (a.visitDuration === "long" || a.visitDuration === "permanent") {
        score -= 30;
        blockers.push(
          txt(
            "Шенгенская виза / безвиз до 90 дней НЕ подходят для работы или длительного переезда.",
            "Short-stay Schengen/visa-free entry CANNOT be used for employment or long-term relocation."
          )
        );
      }

      if (visaFree) {
        score += 18;
        met.push(txt("Безвизовый въезд до 90/180 дней (для UA/GE — биометрический паспорт).", "Visa-free entry up to 90/180 days (biometric passport for UA/GE)."));
      } else {
        missing.push(txt("Потребуется краткосрочная шенгенская виза C до поездки.", "Requires a Schengen C visa applied for before travel."));
      }
      if (!fundsOk) {
        missing.push(txt("Нужно подтвердить средства на поездку, бронь и медстраховку (€30 000+).", "Requires proof of trip funds, accommodation, and travel health insurance (€30k+)."));
      }
      return finalize(score, met, missing, blockers);
    }

    case "permanent": {
      if (eu) {
        score += 85;
        met.push(txt("ЕС/ЕЭЗ: право проживания есть сразу; постоянный статус — через 5 лет.", "EU/EEA: immediate residence right; permanent right follows after 5 years."));
        return finalize(score, met, missing, blockers);
      }
      if (a.goal === "permanent") score += 16;
      if (a.residence === "germany" && a.status === "permit") {
        score += 38;
        met.push(txt("Вы уже законно проживаете в Германии по ВНЖ.", "You already hold a valid German residence permit."));
      } else if (a.residence === "outside" || a.status === "none") {
        score -= 35;
        blockers.push(
          txt(
            "Постоянный ВНЖ (Niederlassungserlaubnis) нельзя получить сразу из-за рубежа — сначала нужен временный ВНЖ.",
            "Permanent residence (Niederlassungserlaubnis) cannot be obtained directly from abroad — complete a temporary permit first."
          )
        );
      }
      if (de >= 3) {
        score += 16;
        met.push(txt("Немецкий B1+ соответствует типичному требованию для ПМЖ.", "German B1+ satisfies the standard PR language requirement."));
      } else {
        missing.push(txt("Обычно нужен немецкий B1 (для Blue Card возможно A1 через 27 мес. или B1 через 21 мес.).", "Typically requires German B1 (Blue Card allows 27 mo with A1 or 21 mo with B1)."));
      }
      missing.push(
        txt(
          "Требуется срок проживания и пенсионные взносы (обычно 5 лет; 3 года для специалистов; 21–27 мес. для Blue Card).",
          "Requires qualifying residence & pension contributions (typically 5 yrs; 3 yrs skilled; 21–27 mo Blue Card)."
        )
      );
      return finalize(score, met, missing, blockers);
    }

    case "citizenship": {
      if (a.citizenship === "de") {
        return finalize(
          100,
          [txt("Вы уже указали гражданство Германии.", "You already selected German citizenship.")],
          [],
          []
        );
      }
      if (a.goal === "citizenship") score += 14;
      if (a.residence === "germany" && a.status === "permit") {
        score += 32;
        met.push(txt("Вы уже проживаете в Германии по ВНЖ.", "You currently reside in Germany with a valid permit."));
      } else if (a.residence === "outside" || a.status === "none") {
        score -= 38;
        blockers.push(
          txt(
            "Натурализация требует законного проживания в Германии (исключение: отдельные программы по происхождению/реституции).",
            "Naturalisation requires lawful residence in Germany (unless applying via descent/restoration)."
          )
        );
      }
      if (de >= 3) {
        score += 18;
        met.push(txt("Немецкий B1+ закрывает языковое требование для гражданства.", "German B1+ meets the language requirement for citizenship."));
      } else {
        missing.push(txt("Требуется сертификат немецкого не ниже B1.", "Requires certified German language at B1 or higher."));
      }
      missing.push(
        txt(
          "Обычно нужно ~5 лет проживания в Германии (проверьте актуальный закон), тест Einbürgerungstest и финансовая самостоятельность.",
          "Typically requires ~5 years lawful residence (verify current law), Einbürgerungstest, and financial self-sufficiency."
        )
      );
      return finalize(score, met, missing, blockers);
    }

    case "protection": {
      if (a.protection === "yes") {
        score += 62;
        met.push(txt("Вы отметили риск преследования или угрозы безопасности.", "You indicated persecution or a safety threat."));
      } else if (a.protection === "temporary") {
        score += 46;
        met.push(txt("Временная защита (§24) оценивается индивидуально.", "Temporary protection (§24) is assessed individually."));
      } else if (a.protection === "unsure") {
        score += 16;
      } else {
        return finalize(
          0,
          [],
          [],
          [txt("Защита применима только при реальной угрозе безопасности или преследовании.", "Protection applies only where persecution, war, or serious safety risk exists.")]
        );
      }
      if (a.citizenship === "ua") {
        met.push(txt("Граждане Украины могут проверить актуальные правила временной защиты §24.", "Ukrainian nationals may check current §24 temporary protection rules."));
      }
      if (a.residence === "outside" || a.status === "none") {
        missing.push(txt("Прошение об убежище в BAMF подаётся физически на территории Германии.", "Asylum applications with BAMF must be submitted physically inside Germany."));
      }
      return finalize(score, met, missing, blockers);
    }

    default:
      return finalize(0, [], [], []);
  }
}

function getRouteScore(id: string, a: Answers): number {
  return evaluateDeRoute(id, a, false).score;
}

function getRouteWarning(
  id: string,
  a: Answers,
  isEnglish: boolean
): string | null {
  const evaluation = evaluateDeRoute(id, a, isEnglish);
  if (evaluation.blockers.length > 0) return evaluation.blockers[0];
  if (evaluation.missing.length > 0 && evaluation.status !== "strong") {
    return evaluation.missing[0];
  }
  return null;
}

export const deQuizConfig: CountryQuizConfig = {
  id: "de",
  flagCode: "DE",
  countryNameEn: "Germany",
  questions,
  routes: ROUTES,
  copy: { ru: tRu, en: tEn },
  getRouteScore,
  getRouteWarning,
  evaluateRoute: evaluateDeRoute,
  officialLinks: {
    noticeUrl: "https://www.make-it-in-germany.com/en/",
    visit: {
      url: "https://www.auswaertiges-amt.de/en/visa-service",
      labelEn: "Check official entry requirements",
      labelRu: "Проверить официальные требования для въезда",
    },
    history: {
      url: "https://www.bamf.de/EN/Startseite/startseite_node.html",
      labelEn: "Official BAMF website",
      labelRu: "Официальный сайт BAMF",
    },
    expired: {
      url: "https://www.make-it-in-germany.com/en/visa-residence",
      labelEn: "Check official residence information",
      labelRu: "Проверить официальную информацию о проживании",
    },
    protection: {
      url: "https://www.bamf.de/EN/Themen/AsylFluechtlingsschutz/asylfluechtlingsschutz-node.html",
      labelEn: "Official protection information",
      labelRu: "Официальная информация о защите",
    },
  },
  conditions: {
    hasImmigrationHistory: (answers) =>
      ["refusal", "overstay", "violation", "pending", "prefer"].includes(
        answers.immigrationHistory
      ),
    hasExpiredStatus: (answers) =>
      ["expired", "uncertain"].includes(answers.status),
    protectionRelevant: (answers) =>
      ["yes", "temporary", "unsure"].includes(answers.protection),
    visitRelevant: (answers) =>
      answers.goal === "visit" || answers.visitDuration === "short",
  },
};