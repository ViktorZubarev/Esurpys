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
  opt("ca", "Канада", "Canada"),
  opt("us", "США", "United States"),
  opt("gb", "Великобритания", "United Kingdom"),
  opt("de", "Германия", "Germany"),
  opt("fr", "Франция", "France"),
  opt("in", "Индия", "India"),
  opt("cn", "Китай", "China"),
  opt("ph", "Филиппины", "Philippines"),
  opt("br", "Бразилия", "Brazil"),
  opt("mx", "Мексика", "Mexico"),
  opt("au", "Австралия", "Australia"),
  opt("nz", "Новая Зеландия", "New Zealand"),
  opt("jp", "Япония", "Japan"),
  opt("kr", "Южная Корея", "South Korea"),
  opt("other", "Другая страна", "Another country"),
  opt("unknown", "Не уверен(а)", "Not sure"),
];

const questions: QuizQuestion[] = [
  {
    id: "goal",
    title: "Какова ваша основная цель в Канаде?",
    en: "What is your main goal in Canada?",
    options: [
      opt("permanent", "Получить постоянное место жительства (PR)", "Obtain permanent residence (PR)"),
      opt("work", "Работать в Канаде", "Work in Canada"),
      opt("study", "Учиться в Канаде", "Study in Canada"),
      opt("visit", "Туризм или посещение семьи", "Tourism or visiting family"),
      opt("family", "Воссоединение с семьёй", "Family reunification"),
      opt("business", "Бизнес или предпринимательство", "Business or entrepreneurship"),
      opt("protection", "Получить защиту", "Seek protection"),
      opt("unsure", "Пока не определился(ась)", "Not sure yet"),
    ],
  },
  {
    id: "citizenship",
    title: "Какое у вас гражданство?",
    en: "What is your citizenship?",
    description: "Гражданство влияет на доступность отдельных разрешений, включая IEC.",
    descriptionEn: "Citizenship affects eligibility for certain permits, including IEC.",
    options: citizenshipOptions,
  },
  {
    id: "age",
    title: "Сколько вам лет?",
    en: "How old are you?",
    options: [
      opt("under18", "Младше 18 лет", "Under 18"),
      opt("18to29", "18–29 лет", "18–29"),
      opt("30to35", "30–35 лет", "30–35"),
      opt("36to44", "36–44 года", "36–44"),
      opt("45plus", "45 лет и старше", "45 or older"),
      opt("unknown", "Не хочу указывать", "Prefer not to say"),
    ],
  },
  {
    id: "residence",
    title: "Где вы сейчас проживаете?",
    en: "Where do you currently live?",
    options: [
      opt("citizenship", "В стране своего гражданства", "In my country of citizenship"),
      opt("temporary", "В другой стране временно", "Temporarily in another country"),
      opt("legal", "В другой стране на законных основаниях", "Legally in another country"),
      opt("canada", "Уже нахожусь в Канаде", "Already in Canada"),
      opt("unknown", "Другое / не уверен(а)", "Other / not sure"),
    ],
  },
  {
    id: "english",
    title: "Какой у вас уровень английского?",
    en: "What is your English level?",
    description: "Для иммиграции обычно нужны результаты признанного языкового теста.",
    descriptionEn: "Immigration programs generally require results from an accepted language test.",
    options: [
      opt("basic", "Начальный", "Basic"),
      opt("intermediate", "Средний", "Intermediate"),
      opt("fluent", "Продвинутый / свободный", "Advanced / fluent"),
      opt("test", "Есть действующий результат IELTS / CELPIP / другого теста", "I have a valid IELTS / CELPIP / other test result"),
      opt("unknown", "Не знаю свой уровень", "Not sure"),
    ],
  },
  {
    id: "french",
    title: "Какой у вас уровень французского?",
    en: "What is your French level?",
    options: [
      opt("none", "Не владею", "None"),
      opt("basic", "Начальный", "Basic"),
      opt("intermediate", "Средний", "Intermediate"),
      opt("fluent", "Продвинутый / свободный", "Advanced / fluent"),
      opt("test", "Есть результаты признанного теста", "I have results from an accepted test"),
      opt("unknown", "Не уверен(а)", "Not sure"),
    ],
  },
  {
    id: "education",
    title: "Какое у вас образование?",
    en: "What is your highest level of education?",
    options: [
      opt("secondary", "Среднее образование", "Secondary school"),
      opt("college", "Колледж / профессиональное образование", "College / vocational education"),
      opt("bachelor", "Бакалавриат", "Bachelor's degree"),
      opt("master", "Магистратура", "Master's degree"),
      opt("phd", "Докторская степень", "Doctoral degree"),
      opt("unknown", "Другое / не уверен(а)", "Other / not sure"),
    ],
  },
  {
    id: "workExperience",
    title: "Какой у вас общий профессиональный опыт?",
    en: "How much skilled work experience do you have?",
    options: [
      opt("none", "Нет опыта", "No experience"),
      opt("under1", "Менее одного года", "Less than one year"),
      opt("1to2", "1–2 года", "1–2 years"),
      opt("3plus", "3 года и более", "3 years or more"),
      opt("trades", "Квалифицированная рабочая профессия / trades", "Skilled trade"),
      opt("unknown", "Не уверен(а), подходит ли мой опыт", "Not sure whether my experience qualifies"),
    ],
  },
  {
    id: "canadianExperience",
    title: "Есть ли у вас опыт работы в Канаде?",
    en: "Do you have work experience in Canada?",
    options: [
      opt("none", "Нет", "No"),
      opt("under1", "Есть, но менее 12 месяцев", "Yes, but less than 12 months"),
      opt("1year", "Есть не менее 12 месяцев", "At least 12 months"),
      opt("2plus", "Есть 2 года или более", "Two years or more"),
      opt("unknown", "Не уверен(а)", "Not sure"),
    ],
  },
  {
    id: "jobOffer",
    title: "Есть ли у вас предложение работы в Канаде?",
    en: "Do you have a job offer in Canada?",
    options: [
      opt("yes", "Да, есть конкретное предложение", "Yes, a specific offer"),
      opt("lmia", "Есть предложение и LMIA или подтверждение освобождения от LMIA", "Offer with an LMIA or LMIA-exempt basis"),
      opt("applying", "Ищу работодателя", "Looking for an employer"),
      opt("no", "Нет", "No"),
      opt("unknown", "Не уверен(а)", "Not sure"),
    ],
  },
  {
    id: "province",
    title: "Есть ли у вас выбранная провинция или территория?",
    en: "Have you chosen a province or territory?",
    options: [
      opt("ontario", "Онтарио", "Ontario"),
      opt("bc", "Британская Колумбия", "British Columbia"),
      opt("alberta", "Альберта", "Alberta"),
      opt("atlantic", "Атлантическая Канада", "Atlantic Canada"),
      opt("quebec", "Квебек", "Quebec"),
      opt("other", "Другая провинция или территория", "Another province or territory"),
      opt("no", "Пока нет", "Not yet"),
    ],
  },
  {
    id: "provincialNomination",
    title: "Есть ли у вас номинация провинции?",
    en: "Do you have a provincial nomination?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("applying", "Подаю заявку / изучаю программы", "Applying / researching programs"),
      opt("no", "Нет", "No"),
      opt("unknown", "Не уверен(а)", "Not sure"),
    ],
  },
  {
    id: "studyOffer",
    title: "Есть ли у вас зачисление в канадское учебное заведение?",
    en: "Have you been accepted by a Canadian educational institution?",
    options: [
      opt("yes", "Да, есть письмо о зачислении", "Yes, I have a letter of acceptance"),
      opt("applying", "Подаю документы", "Applying"),
      opt("no", "Нет", "No"),
      opt("unknown", "Не уверен(а)", "Not sure"),
    ],
  },
  {
    id: "dli",
    title: "Проверили ли вы, имеет ли учебное заведение статус DLI?",
    en: "Have you checked whether the school is a Designated Learning Institution (DLI)?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("no", "Нет", "No"),
      opt("unknown", "Не знаю, что такое DLI", "I don't know what DLI means"),
    ],
  },
  {
    id: "family",
    title: "Есть ли у вас супруг(а) или близкие родственники в Канаде?",
    en: "Do you have a spouse or close relatives in Canada?",
    description: "Семейное спонсорство доступно только для определённых отношений и при выполнении требований.",
    descriptionEn: "Family sponsorship is limited to specific relationships and eligibility requirements.",
    options: [
      opt("spouse", "Супруг(а) или партнёр — гражданин или постоянный резидент Канады", "Spouse or partner is a Canadian citizen or permanent resident"),
      opt("parent", "Родитель или ребёнок, потенциально подходящий для спонсорства", "Parent or child who may qualify for sponsorship"),
      opt("other", "Другие родственники в Канаде", "Other relatives in Canada"),
      opt("none", "Нет", "No"),
      opt("unknown", "Не уверен(а)", "Not sure"),
    ],
  },
  {
    id: "funds",
    title: "Можете ли вы подтвердить наличие средств?",
    en: "Can you demonstrate sufficient funds?",
    description: "Требуемая сумма зависит от программы, состава семьи и обстоятельств.",
    descriptionEn: "Required funds depend on the program, family size and circumstances.",
    options: [
      opt("yes", "Да", "Yes"),
      opt("partial", "Частично / нужно дополнительное финансирование", "Partly / need additional funding"),
      opt("no", "Нет", "No"),
      opt("unknown", "Не уверен(а)", "Not sure"),
    ],
  },
  {
    id: "business",
    title: "Есть ли у вас бизнес или опыт предпринимательства?",
    en: "Do you have a business or entrepreneurial experience?",
    options: [
      opt("company", "Есть действующая компания", "I own or operate an existing company"),
      opt("experience", "Есть опыт управления бизнесом", "I have business management experience"),
      opt("startup", "Есть инновационная бизнес-идея или стартап", "I have an innovative business idea or startup"),
      opt("selfemployed", "Работаю на себя / фрилансер", "Self-employed / freelancer"),
      opt("none", "Нет", "No"),
      opt("unknown", "Не уверен(а)", "Not sure"),
    ],
  },
  {
    id: "visitDuration",
    title: "Как долго вы планируете находиться в Канаде?",
    en: "How long do you plan to stay in Canada?",
    options: [
      opt("short", "Краткая поездка — до нескольких месяцев", "Short visit — up to a few months"),
      opt("long", "Длительное пребывание", "Extended stay"),
      opt("permanent", "Постоянное проживание", "Permanent residence"),
      opt("unknown", "Пока не знаю", "Not sure"),
    ],
  },
  {
    id: "passport",
    title: "Есть ли у вас действующий паспорт?",
    en: "Do you have a valid passport?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("no", "Нет", "No"),
      opt("unknown", "Не уверен(а)", "Not sure"),
    ],
  },
  {
    id: "immigrationHistory",
    title: "Были ли у вас отказы или нарушения иммиграционных правил?",
    en: "Have you had immigration refusals or violations?",
    options: [
      opt("none", "Нет", "No"),
      opt("refusal", "Был отказ в визе или разрешении", "Visa or permit refusal"),
      opt("overstay", "Было превышение разрешённого срока пребывания", "Overstay"),
      opt("removal", "Был приказ о выезде / депортация / отказ во въезде", "Removal order / deportation / denial of entry"),
      opt("other", "Другая иммиграционная проблема", "Other immigration issue"),
      opt("unknown", "Не уверен(а)", "Not sure"),
    ],
  },
  {
    id: "status",
    title: "Если вы уже в Канаде, каков ваш текущий статус?",
    en: "If you are already in Canada, what is your current status?",
    options: [
      opt("outside", "Я нахожусь за пределами Канады", "I am outside Canada"),
      opt("visitor", "Посетитель", "Visitor"),
      opt("student", "Студент", "Student"),
      opt("worker", "Работник с разрешением", "Worker with a permit"),
      opt("pr", "Постоянный резидент", "Permanent resident"),
      opt("expired", "Статус или разрешение истекли", "Status or permit has expired"),
      opt("unknown", "Другое / не уверен(а)", "Other / not sure"),
    ],
  },
  {
    id: "protection",
    title: "Нуждаетесь ли вы в защите от преследования или серьёзной опасности?",
    en: "Do you need protection from persecution or serious danger?",
    description: "Ответы анкеты не определяют право на убежище или статус защищённого лица.",
    descriptionEn: "This questionnaire cannot determine eligibility for asylum or protected-person status.",
    options: [
      opt("yes", "Да, мне нужна индивидуальная оценка защиты", "Yes, I need an individual protection assessment"),
      opt("unsure", "Не уверен(а)", "Not sure"),
      opt("no", "Нет", "No"),
      opt("preferNot", "Предпочитаю не отвечать", "Prefer not to answer"),
    ],
  },
];
const ROUTES: QuizRoute[] = [
  {
    id: "expressEntry",
    title: "Express Entry",
    titleEn: "Express Entry",
    category: "Постоянное проживание",
    categoryEn: "Permanent residence",
    description:
      "Система управления заявками на некоторые программы экономической иммиграции. Приглашение зависит от соответствия программе и действующих критериев отбора.",
    descriptionEn:
      "A system managing applications for selected economic immigration programs. Invitations depend on program eligibility and current selection criteria.",
    requirements: [
      "Соответствие требованиям одной из программ Express Entry.",
      "Подтверждённые результаты языкового теста.",
      "Оценка иностранного образования, если требуется.",
      "Подходящий опыт работы и документы.",
    ],
    requirementsEn: [
      "Eligibility for an Express Entry program.",
      "Valid language test results.",
      "An educational credential assessment where required.",
      "Qualifying work experience and supporting documents.",
    ],
    limitations: [
      "Создание профиля не гарантирует приглашение.",
      "Баллы CRS и проходные значения меняются.",
      "Потребуются дополнительные проверки и документы.",
    ],
    limitationsEn: [
      "Creating a profile does not guarantee an invitation.",
      "CRS scores and cut-offs change.",
      "Additional checks and documents are required.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry.html",
  },
  {
    id: "fsw",
    title: "Federal Skilled Worker Program (FSW)",
    titleEn: "Federal Skilled Worker Program (FSW)",
    category: "Экономическая иммиграция",
    categoryEn: "Economic immigration",
    description:
      "Программа для квалифицированных работников с подходящим зарубежным опытом, образованием и языковыми результатами.",
    descriptionEn:
      "A program for skilled workers with qualifying foreign work experience, education and language results.",
    requirements: [
      "Как правило, не менее года непрерывного квалифицированного опыта в соответствующей категории за установленный период.",
      "Минимальные языковые результаты и оценка образования, если оно получено за рубежом.",
      "Соответствие отборочным критериям FSW.",
      "Подтверждение средств, если не действует исключение.",
    ],
    requirementsEn: [
      "Generally at least one continuous year of qualifying skilled work in the relevant period.",
      "Minimum language results and an assessment of foreign education where applicable.",
      "Meeting FSW selection criteria.",
      "Proof of funds unless an exemption applies.",
    ],
    limitations: [
      "Соответствие минимальным требованиям не гарантирует приглашение.",
      "Квалификация работы определяется официальной классификацией NOC/TEER.",
    ],
    limitationsEn: [
      "Meeting minimum requirements does not guarantee an invitation.",
      "Work eligibility depends on the official NOC/TEER classification.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/federal-skilled-workers.html",
  },
  {
    id: "cec",
    title: "Canadian Experience Class (CEC)",
    titleEn: "Canadian Experience Class (CEC)",
    category: "Опыт работы в Канаде",
    categoryEn: "Canadian work experience",
    description:
      "Программа Express Entry для кандидатов с подходящим квалифицированным опытом работы в Канаде.",
    descriptionEn:
      "An Express Entry program for candidates with qualifying skilled work experience in Canada.",
    requirements: [
      "Обычно не менее 12 месяцев квалифицированного оплачиваемого опыта работы в Канаде за последние 3 года.",
      "Опыт должен соответствовать требованиям программы и классификации NOC/TEER.",
      "Нужны результаты признанного языкового теста.",
      "Для CEC подтверждение средств обычно не требуется.",
    ],
    requirementsEn: [
      "Usually at least 12 months of qualifying paid skilled work in Canada in the last 3 years.",
      "Experience must meet program and NOC/TEER requirements.",
      "Results from an accepted language test are required.",
      "Proof of funds is generally not required for CEC.",
    ],
    limitations: [
      "Работа во время учёбы и некоторые виды самозанятости не засчитываются для минимального опыта CEC.",
      "Менее 12 месяцев подходящего опыта обычно недостаточно.",
    ],
    limitationsEn: [
      "Work while studying and some self-employment may not count toward the minimum CEC experience.",
      "Less than 12 months of qualifying experience is generally insufficient.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/canadian-experience-class.html",
  },
  {
    id: "trades",
    title: "Federal Skilled Trades Program",
    titleEn: "Federal Skilled Trades Program",
    category: "Квалифицированные рабочие профессии",
    categoryEn: "Skilled trades",
    description:
      "Федеральный маршрут для соответствующих специалистов рабочих профессий.",
    descriptionEn: "A federal pathway for eligible skilled trades workers.",
    requirements: [
      "Обычно требуется установленный объём опыта в квалифицированной рабочей профессии за предыдущие годы.",
      "Необходимо соответствовать требованиям конкретной группы профессий.",
      "Обычно требуется квалифицирующее предложение работы или канадский сертификат квалификации.",
      "Нужны языковые результаты.",
    ],
    requirementsEn: [
      "A specified amount of qualifying experience in an eligible trade in the relevant period is generally required.",
      "The occupation must fall within an eligible trade group.",
      "A qualifying job offer or Canadian certificate of qualification is generally required.",
      "Language results are required.",
    ],
    limitations: [
      "Не все профессии относятся к подходящим группам.",
      "Требования следует проверять по официальной классификации и действующим правилам.",
    ],
    limitationsEn: [
      "Not all occupations qualify.",
      "Check the official occupational classification and current rules.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/eligibility/skilled-trades.html",
  },
  {
    id: "pnp",
    title: "Provincial Nominee Program (PNP)",
    titleEn: "Provincial Nominee Program (PNP)",
    category: "Провинциальные программы",
    categoryEn: "Provincial programs",
    description:
      "Провинции и территории могут выдвигать кандидатов, отвечающих требованиям конкретного потока.",
    descriptionEn:
      "Provinces and territories may nominate candidates who meet the requirements of a specific stream.",
    requirements: [
      "Подходящий поток провинции или территории.",
      "Соответствие профессиональным, языковым и другим критериям потока.",
      "Намерение жить в соответствующей провинции или территории.",
      "При необходимости — предложение работы или профиль Express Entry.",
    ],
    requirementsEn: [
      "An eligible stream in a province or territory.",
      "Meeting the stream's occupational, language and other criteria.",
      "Intention to live in the nominating province or territory.",
      "A job offer or Express Entry profile where required.",
    ],
    limitations: [
      "Условия и приём заявок различаются между потоками и меняются.",
      "Номинация не означает автоматическое получение PR.",
    ],
    limitationsEn: [
      "Requirements and intake differ between streams and can change.",
      "A nomination does not automatically grant PR.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/provincial-nominees.html",
  },
  {
    id: "atlantic",
    title: "Atlantic Immigration Program",
    titleEn: "Atlantic Immigration Program",
    category: "Региональная иммиграция",
    categoryEn: "Regional immigration",
    description:
      "Маршрут для подходящих кандидатов с предложением работы от назначенного работодателя в атлантической Канаде.",
    descriptionEn:
      "A pathway for eligible candidates with a job offer from a designated employer in Atlantic Canada.",
    requirements: [
      "Предложение работы от назначенного работодателя.",
      "Соответствие требованиям опыта, образования и языка для применимого потока.",
      "Подтверждение средств, если не действует исключение.",
      "Выполнение требований по поселению и документам.",
    ],
    requirementsEn: [
      "A job offer from a designated employer.",
      "Meeting applicable work experience, education and language requirements.",
      "Proof of funds unless exempt.",
      "Meeting settlement and documentation requirements.",
    ],
    limitations: [
      "Не каждое предложение работы подходит.",
      "Нужно проверить статус работодателя и условия предложения.",
    ],
    limitationsEn: [
      "Not every job offer qualifies.",
      "The employer's designation and offer conditions must be checked.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/atlantic-immigration.html",
  },
  {
    id: "quebec",
    title: "Иммиграция в Квебек",
    titleEn: "Quebec immigration programs",
    category: "Квебек",
    categoryEn: "Quebec",
    description:
      "Квебек использует собственные программы отбора иммигрантов. Требования зависят от программы и могут включать французский язык.",
    descriptionEn:
      "Quebec has its own immigration selection programs. Requirements depend on the program and may include French-language ability.",
    requirements: [
      "Выбор действующей программы Квебека.",
      "Соответствие требованиям языка, образования, опыта и других критериев.",
      "Получение необходимого отбора Квебека и дальнейшее оформление федерального статуса, если применимо.",
    ],
    requirementsEn: [
      "Choosing an active Quebec program.",
      "Meeting language, education, work experience and other criteria.",
      "Obtaining Quebec selection and completing the federal process where applicable.",
    ],
    limitations: [
      "Правила Квебека отличаются от федеральных потоков Express Entry.",
      "Программы и периоды приёма могут меняться.",
    ],
    limitationsEn: [
      "Quebec rules differ from federal Express Entry pathways.",
      "Programs and intake periods can change.",
    ],
    officialUrl: "https://www.quebec.ca/en/immigration",
  },
  {
    id: "work",
    title: "Разрешение на работу (Work Permit)",
    titleEn: "Work permit",
    category: "Работа",
    categoryEn: "Work",
    description:
      "Разрешение на работу может требовать LMIA либо основываться на применимом освобождении от LMIA.",
    descriptionEn:
      "A work permit may require an LMIA or qualify for an applicable LMIA exemption.",
    requirements: [
      "Подходящая работа и выполнение условий соответствующей категории.",
      "При необходимости — LMIA работодателя или основание для освобождения.",
      "Соответствие требованиям к документам и допустимости.",
      "Выполнение специальных условий программы, если применимо.",
    ],
    requirementsEn: [
      "An eligible job and compliance with the relevant category's conditions.",
      "An employer LMIA or exemption basis where required.",
      "Meeting document and admissibility requirements.",
      "Meeting any program-specific conditions.",
    ],
    limitations: [
      "Предложение работы само по себе не гарантирует разрешение.",
      "Обычный work permit не равен постоянному резидентству.",
    ],
    limitationsEn: [
      "A job offer alone does not guarantee a permit.",
      "A regular work permit is not permanent residence.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada.html",
  },
  {
    id: "iec",
    title: "International Experience Canada (IEC)",
    titleEn: "International Experience Canada (IEC)",
    category: "Молодёжные программы",
    categoryEn: "Youth mobility",
    description:
      "Программы молодёжной мобильности, доступность которых зависит от гражданства, возраста и соглашений с Канадой.",
    descriptionEn:
      "Youth mobility programs whose availability depends on citizenship, age and Canada's agreements.",
    requirements: [
      "Гражданство страны, участвующей в IEC, и соответствие категории.",
      "Соответствие возрастным ограничениям конкретного соглашения.",
      "Выполнение требований к средствам, страховке и документам.",
      "При необходимости — приглашение или участие в пуле кандидатов.",
    ],
    requirementsEn: [
      "Citizenship of an IEC-participating country and eligibility for a category.",
      "Meeting the age limits under the relevant agreement.",
      "Meeting funds, insurance and document requirements.",
      "An invitation or pool participation where applicable.",
    ],
    limitations: [
      "IEC доступна не гражданам всех стран.",
      "Возрастные ограничения, квоты и доступные категории различаются.",
    ],
    limitationsEn: [
      "IEC is not available to citizens of every country.",
      "Age limits, quotas and categories vary.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/iec.html",
  },
  {
    id: "study",
    title: "Study Permit",
    titleEn: "Study permit",
    category: "Учёба",
    categoryEn: "Study",
    description:
      "Разрешение на обучение для подходящих иностранных студентов, зачисленных в соответствующее учебное заведение.",
    descriptionEn:
      "A study permit for eligible international students accepted by an appropriate educational institution.",
    requirements: [
      "Письмо о зачислении от Designated Learning Institution (DLI).",
      "Подтверждение средств на обучение и проживание.",
      "Необходимые документы и соответствие требованиям допустимости.",
      "Выполнение дополнительных требований, действующих для конкретного заявителя.",
    ],
    requirementsEn: [
      "A letter of acceptance from a Designated Learning Institution (DLI).",
      "Proof of funds for tuition and living expenses.",
      "Required documents and admissibility requirements.",
      "Any additional requirements applicable to the applicant.",
    ],
    limitations: [
      "Зачисление не гарантирует выдачу разрешения.",
      "Для ряда заявителей действуют дополнительные требования, включая возможное provincial attestation letter или исключения.",
    ],
    limitationsEn: [
      "Acceptance does not guarantee a permit.",
      "Additional requirements may apply, including a provincial attestation letter or an exemption.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html",
  },
  {
    id: "pgwp",
    title: "Post-Graduation Work Permit (PGWP)",
    titleEn: "Post-Graduation Work Permit (PGWP)",
    category: "После учёбы",
    categoryEn: "After study",
    description:
      "Разрешение на работу после окончания подходящей программы в соответствующем учебном заведении при соблюдении действующих условий.",
    descriptionEn:
      "A work permit after completing an eligible program at an eligible institution, subject to current rules.",
    requirements: [
      "Окончание подходящей программы в соответствующем учебном заведении.",
      "Соблюдение сроков и условий подачи.",
      "Выполнение действующих требований к программе обучения и языку, если они применимы.",
    ],
    requirementsEn: [
      "Completion of an eligible program at an eligible institution.",
      "Compliance with application deadlines and conditions.",
      "Meeting current program and language requirements where applicable.",
    ],
    limitations: [
      "Не все программы и учебные заведения дают право на PGWP.",
      "Правила зависят от типа программы, даты поступления и других обстоятельств.",
    ],
    limitationsEn: [
      "Not all programs or institutions qualify for a PGWP.",
      "Rules depend on program type, enrollment date and other circumstances.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation.html",
  },
  {
    id: "family",
    title: "Семейное спонсорство",
    titleEn: "Family sponsorship",
    category: "Семья",
    categoryEn: "Family",
    description:
      "Определённые граждане и постоянные резиденты Канады могут спонсировать соответствующих членов семьи.",
    descriptionEn:
      "Eligible Canadian citizens and permanent residents may sponsor certain family members.",
    requirements: [
      "Отношения должны относиться к подходящей категории.",
      "Спонсор должен соответствовать установленным требованиям.",
      "Необходимы доказательства отношений и документы.",
      "Применяются требования к допустимости и финансовые условия, если они предусмотрены.",
    ],
    requirementsEn: [
      "The relationship must fall within an eligible category.",
      "The sponsor must meet the applicable requirements.",
      "Evidence of the relationship and supporting documents are required.",
      "Admissibility and financial requirements apply where relevant.",
    ],
    limitations: [
      "Не все родственники могут быть спонсированы.",
      "Наличие родственника в Канаде само по себе не даёт права на PR.",
    ],
    limitationsEn: [
      "Not every relative can be sponsored.",
      "Having a relative in Canada alone does not confer PR eligibility.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/family-sponsorship.html",
  },
  {
    id: "business",
    title: "Бизнес-иммиграция и предпринимательство",
    titleEn: "Business immigration and entrepreneurship",
    category: "Бизнес",
    categoryEn: "Business",
    description:
      "Бизнес-маршруты зависят от федеральных и провинциальных программ, которые могут менять условия и приём заявок.",
    descriptionEn:
      "Business pathways depend on federal and provincial programs, which may change their requirements and intake.",
    requirements: [
      "Определение конкретной действующей программы.",
      "Подтверждение опыта, средств и бизнес-плана, если это требуется.",
      "Выполнение требований конкретной провинции или федеральной программы.",
    ],
    requirementsEn: [
      "Identify a specific active program.",
      "Provide experience, funds and a business plan where required.",
      "Meet the requirements of the relevant province or federal program.",
    ],
    limitations: [
      "Наличие капитала или компании не гарантирует иммиграционный статус.",
      "Статус федеральных стартап-программ и провинциальных потоков следует проверять непосредственно перед подачей.",
    ],
    limitationsEn: [
      "Capital or company ownership does not guarantee immigration status.",
      "Check the status of federal startup programs and provincial streams before applying.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada.html",
  },
  {
    id: "visitor",
    title: "Visitor Visa или eTA",
    titleEn: "Visitor visa or eTA",
    category: "Посещение",
    categoryEn: "Visit",
    description:
      "В зависимости от гражданства и способа прибытия для краткой поездки может требоваться visitor visa либо eTA.",
    descriptionEn:
      "Depending on citizenship and mode of travel, a short visit may require a visitor visa or an eTA.",
    requirements: [
      "Действующий паспорт и соответствующее разрешение на поездку.",
      "Временная цель поездки и намерение соблюдать условия пребывания.",
      "Достаточные средства и документы по обстоятельствам поездки.",
      "Выполнение требований допустимости.",
    ],
    requirementsEn: [
      "A valid passport and the appropriate travel authorization.",
      "A temporary purpose of travel and intention to comply with stay conditions.",
      "Sufficient funds and supporting documents for the trip.",
      "Meeting admissibility requirements.",
    ],
    limitations: [
      "eTA доступна только подходящим путешественникам и обычно связана с прибытием воздушным транспортом.",
      "Visitor status не разрешает обычную работу.",
      "Разрешение на поездку не гарантирует допуск на границе.",
    ],
    limitationsEn: [
      "An eTA is available only to eligible travellers and is generally associated with air travel.",
      "Visitor status does not authorize regular employment.",
      "Travel authorization does not guarantee entry at the border.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html",
  },
  {
    id: "protection",
    title: "Убежище и защита в Канаде",
    titleEn: "Asylum and protection in Canada",
    category: "Защита",
    categoryEn: "Protection",
    description:
      "Обращения за защитой рассматриваются по установленным юридическим критериям и с учётом индивидуальных обстоятельств.",
    descriptionEn:
      "Protection claims are assessed under legal criteria and in light of individual circumstances.",
    requirements: [
      "Индивидуальная оценка обстоятельств и применимого правового основания.",
      "Соблюдение процедурных требований и правил допустимости.",
      "Документы и доказательства, если они доступны.",
    ],
    requirementsEn: [
      "An individual assessment of circumstances and the applicable legal basis.",
      "Compliance with procedural requirements and eligibility rules.",
      "Supporting documents and evidence where available.",
    ],
    limitations: [
      "Анкета не устанавливает право на убежище.",
      "Могут действовать ограничения и специальные правила в зависимости от обстоятельств.",
      "При риске преследования рекомендуется обратиться к квалифицированному юристу или уполномоченной организации.",
    ],
    limitationsEn: [
      "This questionnaire cannot determine asylum eligibility.",
      "Restrictions and special rules may apply depending on the circumstances.",
      "If you fear persecution, contact a qualified lawyer or authorized support organization.",
    ],
    officialUrl:
      "https://www.canada.ca/en/immigration-refugees-citizenship/services/refugees.html",
  },
];

const tRu = {
  title: "Навигатор виз и иммиграции в Канаду",
  subtitle:
    "Ответьте на вопросы, чтобы найти возможные канадские иммиграционные маршруты для дальнейшей проверки.",
  progress: "Заполнено",
  of: "из",
  questions: "вопросов",
  allQuestions: "Анкета",
  choose: "Выберите ответ",
  answered: "Отвечено",
  notAnswered: "Не отвечено",
  results: "Предварительные варианты",
  resultsDescription:
    "Варианты отсортированы по условному соответствию вашим ответам.",
  noResults: "Пока нет подходящих вариантов по вашим ответам.",
  noResultsDescription:
    "Уточните ответы или выберите цель. Отсутствие результата не означает, что законного пути нет.",
  scoreDisclaimer:
    "Баллы — условная оценка совпадения с вашими ответами, а не вероятность одобрения. Это не официальный расчёт CRS и не юридическая оценка.",
  requirements: "Основные требования для проверки",
  limitations: "Важные ограничения",
  official: "Официальный источник",
  reset: "Сбросить ответы",
  showResults: "Показать результаты",
  showAll: "Показать все варианты",
  showFewer: "Показать меньше вариантов",
  top: "Лучшее совпадение",
  noticeTitle: "Важно перед подачей",
  noticeText:
    "Иммиграционные правила, списки подходящих профессий, квоты и приём заявок меняются. Анкета не проверяет в реальном времени право на участие, актуальные лимиты или индивидуальную допустимость. Проверьте требования на официальном сайте IRCC.",
  rulesLink: "Официальный сайт иммиграции Канады",
  historyTitle: "Нужна индивидуальная проверка иммиграционной истории",
  historyText:
    "Предыдущий отказ, нарушение условий пребывания, приказ о выезде или отказ во въезде могут повлиять на варианты. Результат анкеты не заменяет индивидуальную проверку.",
  expiredTitle: "Проверьте последствия истечения статуса",
  expiredText:
    "Если срок разрешённого пребывания или разрешения истёк, возможные действия зависят от дат и обстоятельств. Проверьте официальные правила восстановления статуса и получите квалифицированную консультацию.",
  protectionTitle: "Защита требует индивидуальной оценки",
  protectionText:
    "Если вы опасаетесь возвращения в свою страну, обратитесь к квалифицированному иммиграционному юристу или уполномоченной организации. Не публикуйте здесь подробности, которые могут подвергнуть вас риску.",
  passportTitle: "Проверьте паспорт и разрешение на поездку",
  passportText:
    "Для поездки обычно нужен действующий паспорт и, в зависимости от гражданства и способа прибытия, visitor visa или eTA.",
  generalDisclaimer:
    "Информация носит общий справочный характер и не является юридической консультацией. Решение принимает уполномоченный государственный орган.",
  footer: "Вернуться к World Navigator",
};

const tEn = {
  title: "Canada Visa & Immigration Navigator",
  subtitle:
    "Answer the questions to explore possible Canadian immigration pathways for further review.",
  progress: "Completed",
  of: "of",
  questions: "questions",
  allQuestions: "Questionnaire",
  choose: "Choose an answer",
  answered: "Answered",
  notAnswered: "Not answered",
  results: "Preliminary options",
  resultsDescription:
    "Options are ranked by a heuristic match to your answers.",
  noResults: "No matching options based on your answers yet.",
  noResultsDescription:
    "Review your answers or choose a goal. No result does not mean that no lawful pathway exists.",
  scoreDisclaimer:
    "Scores are heuristic matches to your answers, not approval probabilities. They are not an official CRS calculation or a legal assessment.",
  requirements: "Key requirements to review",
  limitations: "Important limitations",
  official: "Official source",
  reset: "Reset answers",
  showResults: "Show results",
  showAll: "Show all options",
  showFewer: "Show fewer options",
  top: "Top match",
  noticeTitle: "Important before applying",
  noticeText:
    "Immigration rules, eligible occupations, quotas and application intake change. This questionnaire does not verify eligibility, current limits or individual admissibility in real time. Check the requirements on the official IRCC website.",
  rulesLink: "Official Canada immigration website",
  historyTitle: "Your immigration history needs individual review",
  historyText:
    "A previous refusal, breach of stay conditions, removal order or denial of entry may affect your options. This questionnaire is not an individual assessment.",
  expiredTitle: "Review the consequences of expired status",
  expiredText:
    "If your authorized stay or permit has expired, available steps depend on dates and circumstances. Check the official restoration rules and seek qualified advice.",
  protectionTitle: "Protection claims require individual assessment",
  protectionText:
    "If you fear returning to your country, contact a qualified immigration lawyer or authorized support organization. Avoid sharing details here that could put you at risk.",
  passportTitle: "Check your passport and travel authorization",
  passportText:
    "Travel generally requires a valid passport and, depending on citizenship and mode of arrival, a visitor visa or eTA.",
  generalDisclaimer:
    "This is general information, not legal advice. Decisions are made by the relevant government authorities.",
  footer: "Back to World Navigator",
};

const CA_ETA_CITIZENSHIPS = new Set(["gb", "de", "fr", "au", "nz", "jp", "kr"]);
const CA_IEC_35 = new Set(["au", "nz", "fr", "de", "gb", "kr"]);
const CA_IEC_30 = new Set(["jp"]);

function isStrongLang(lvl?: string): boolean {
  return lvl === "fluent" || lvl === "test";
}

function isMidOrHighLang(lvl?: string): boolean {
  return lvl === "intermediate" || lvl === "fluent" || lvl === "test";
}

function hasPostSecondary(edu?: string): boolean {
  return ["college", "bachelor", "master", "phd"].includes(edu ?? "");
}

function hasUniDegree(edu?: string): boolean {
  return ["bachelor", "master", "phd"].includes(edu ?? "");
}

function hasAdverseHistory(a: Answers): boolean {
  return ["refusal", "overstay", "removal", "other"].includes(
    a.immigrationHistory
  );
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

function evaluateCaRoute(
  id: string,
  a: Answers,
  isEnglish: boolean
): RouteEvaluation {
  const txt = (ru: string, en: string) => (isEnglish ? en : ru);
  const met: string[] = [];
  const missing: string[] = [];
  const blockers: string[] = [];
  let score = 0;

  const isCitizen = a.citizenship === "ca";
  const isPr = a.status === "pr";
  const strongEn = isStrongLang(a.english);
  const midEn = isMidOrHighLang(a.english);
  const strongFr = isStrongLang(a.french);
  const midFr = isMidOrHighLang(a.french);
  const hasCanExp = ["1year", "2plus"].includes(a.canadianExperience);
  const hasSkilledExp = ["1to2", "3plus", "trades"].includes(a.workExperience);
  const hasOffer = a.jobOffer === "yes" || a.jobOffer === "lmia";
  const fundsOk = a.funds === "yes";
  const adverse = hasAdverseHistory(a);

  if (isCitizen && id !== "protection") {
    return finalize(
      100,
      [txt("Вы уже указали гражданство Канады.", "You already indicated Canadian citizenship.")],
      [],
      []
    );
  }

  if (a.status === "expired" && id !== "protection") {
    blockers.push(
      txt(
        "Статус в Канаде истёк — сначала проверьте правила восстановления статуса (restoration).",
        "Canadian status has expired — verify restoration rules promptly first."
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

  if (
    adverse &&
    ["expressEntry", "fsw", "cec", "work", "iec", "study", "visitor", "family"].includes(id)
  ) {
    missing.push(
      txt(
        "Отказы, оверстей или приказы о выезде проверяются индивидуально (возможен риск недопуска).",
        "Previous refusals, overstays, or removal orders require individual admissibility review."
      )
    );
    score -= 10;
  }

  if (isPr && !["protection", "family"].includes(id)) {
    return finalize(
      18,
      [txt("У вас уже есть статус постоянного резидента Канады (PR).", "You already hold Canadian Permanent Resident status.")],
      [],
      [txt("Временные визы и Express Entry для действующих PR не нужны.", "Temporary visas and Express Entry are not needed for current PRs.")]
    );
  }

  switch (id) {
    case "expressEntry": {
      if (a.goal === "permanent") score += 22;
      else if (a.goal === "unsure" || a.goal === "work") score += 10;

      if (hasUniDegree(a.education)) {
        score += 18;
        met.push(txt("Высшее образование усиливает баллы CRS.", "University degree boosts CRS points."));
      } else if (a.education === "college") {
        score += 10;
        met.push(txt("Диплом колледжа засчитывается в Express Entry.", "College credential counts in Express Entry."));
      } else {
        score -= 10;
        missing.push(txt("Без диплома сложнее набрать конкурентный CRS (проверьте рабочие/провинциальные пути).", "Harder to hit competitive CRS without a post-secondary credential."));
      }

      if (strongEn) {
        score += 18;
        met.push(txt("Сильный английский подходит под порог CLB 7+.", "Strong English supports CLB 7+ requirements."));
      } else if (strongFr) {
        score += 16;
      } else {
        score -= 12;
        missing.push(txt("Нужен официальный тест (IELTS/CELPIP/TEF/TCF) уровня CLB 7+.", "Requires official test results (IELTS/CELPIP/TEF/TCF) at CLB 7+."));
      }

      if (strongFr) {
        score += 16;
        met.push(txt("Сильный французский даёт крупный бонус CRS и доступ к франкоязычным отборам!", "Strong French unlocks major CRS bonus points & French-category draws!"));
      } else if (midFr) {
        score += 6;
        met.push(txt("Средний французский — перспективный рычаг для повышения CRS.", "Intermediate French is a strong lever to boost CRS."));
      }

      if (hasCanExp) {
        score += 14;
        met.push(txt("Опыт работы в Канаде (12+ мес.) существенно повышает шансы.", "12+ mo Canadian work experience strongly boosts eligibility."));
      } else if (hasSkilledExp) {
        score += 10;
        met.push(txt("Есть квалифицированный зарубежный опыт работы.", "Skilled foreign work experience present."));
      } else {
        score -= 16;
        missing.push(txt("Нужен минимум 1 год квалифицированного опыта (TEER 0/1/2/3).", "Minimum 1 year of skilled work experience (TEER 0/1/2/3) required."));
      }

      if (a.provincialNomination === "yes") {
        score += 22;
        met.push(txt("Номинация провинции даёт +600 баллов CRS.", "Provincial nomination adds +600 CRS points."));
      }
      if (["18to29", "30to35"].includes(a.age)) {
        score += 6;
        met.push(txt("Оптимальный возраст для максимальных баллов CRS.", "Optimal age band for CRS points."));
      } else if (a.age === "45plus") {
        missing.push(txt("После 45 лет возрастные баллы в CRS равны 0 — критичны французский или PNP.", "Age CRS points drop to 0 at 45+ — French or PNP becomes critical."));
      }
      if (hasOffer) {
        missing.push(
          txt(
            "Важно: с марта 2025 IRCC отменил дополнительные баллы CRS за job offer (LMIA помогает для разрешения на работу, но не добавляет CRS).",
            "Note: IRCC removed CRS job-offer points in March 2025 (an offer aids work permits, not CRS points)."
          )
        );
      }
      return finalize(score, met, missing, blockers);
    }

    case "fsw": {
      if (a.goal === "permanent") score += 20;
      else if (a.goal === "unsure") score += 8;

      if (["1to2", "3plus"].includes(a.workExperience)) {
        score += 22;
        met.push(txt("Есть 1+ год квалифицированного опыта для FSW.", "1+ year of skilled work experience fits FSW."));
      } else {
        score -= 26;
        blockers.push(txt("FSW требует минимум 1 год непрерывного квалифицированного опыта за последние 10 лет.", "FSW requires at least 1 year of continuous skilled work in the last 10 years."));
      }

      if (strongEn || strongFr) {
        score += 20;
        met.push(txt("Языковой уровень близок к минимуму CLB 7.", "Language level aligns with the CLB 7 minimum."));
      } else {
        score -= 14;
        missing.push(txt("Требуется официальный тест минимум CLB 7 по всем 4 навыкам.", "Requires official language test at CLB 7 across all 4 abilities."));
      }

      if (hasUniDegree(a.education)) {
        score += 14;
        met.push(txt("Высшее образование (потребуется оценка ECA, если диплом не канадский).", "University degree (foreign degrees require an ECA)."));
      } else if (a.education === "college") {
        score += 8;
      } else {
        missing.push(txt("Низкие баллы образования в сетке FSW (67/100) и CRS.", "Limited education points on the FSW 67/100 grid and CRS."));
      }

      if (fundsOk) {
        score += 12;
        met.push(txt("Подтверждение средств на переезд (proof of funds) возможно.", "Proof of settlement funds appears available."));
      } else if (!hasCanExp && a.jobOffer !== "lmia") {
        score -= 12;
        missing.push(txt("Для FSW обязательно подтвердить средства на переезд (если нет действующего work permit + оффера).", "Mandatory settlement funds required (unless exempt with valid work permit + job offer)."));
      }
      if (["18to29", "30to35"].includes(a.age)) score += 6;
      return finalize(score, met, missing, blockers);
    }

    case "cec": {
      if (a.goal === "permanent") score += 20;
      else if (a.goal === "unsure") score += 8;

      if (hasCanExp) {
        score += 40;
        met.push(txt("Есть от 12 месяцев квалифицированного опыта в Канаде.", "Has 12+ months of skilled Canadian work experience."));
        met.push(txt("Для CEC не требуется подтверждать средства на переезд.", "No settlement funds proof required for CEC."));
      } else {
        score -= 38;
        blockers.push(
          txt(
            "CEC требует минимум 12 месяцев оплачиваемого квалифицированного опыта внутри Канады за последние 3 года.",
            "CEC requires at least 12 months of paid skilled work inside Canada in the last 3 years."
          )
        );
      }
      if (strongEn || strongFr) {
        score += 20;
        met.push(txt("Языковой уровень соответствует CLB 7 (TEER 0/1).", "Language fits CLB 7 (TEER 0/1)."));
      } else if (midEn || midFr) {
        score += 10;
        missing.push(txt("Нужно подтвердить CLB 7 (TEER 0/1) или CLB 5 (TEER 2/3).", "Verify CLB 7 (TEER 0/1) or CLB 5 (TEER 2/3) with an official test."));
      } else {
        missing.push(txt("Обязателен официальный языковой тест.", "Valid language test is mandatory."));
      }
      if (hasPostSecondary(a.education)) score += 8;
      return finalize(score, met, missing, blockers);
    }

    case "trades": {
      if (["permanent", "work"].includes(a.goal)) score += 16;
      if (a.workExperience === "trades") {
        score += 38;
        met.push(txt("Профильный опыт в рабочей профессии (trades).", "Skilled trade experience matches FST."));
      } else {
        score -= 30;
        blockers.push(txt("Программа требует от 2 лет опыта в квалифицированной рабочей профессии (trades).", "Requires 2+ years of full-time skilled trade experience in the last 5 years."));
      }
      if (hasOffer) {
        score += 22;
        met.push(txt("Есть предложение работы от работодателя.", "Job offer present."));
      } else {
        missing.push(txt("Требуется годовой оффер на работу ИЛИ канадский сертификат квалификации.", "Requires a 1-year job offer OR a Canadian certificate of qualification."));
      }
      if (midEn || midFr) {
        score += 10;
        met.push(txt("Языковой уровень соответствует ориентирам FST (CLB 5/4).", "Language aligns with FST minimums (CLB 5/4)."));
      } else {
        missing.push(txt("Нужен тест уровня CLB 5 (говорение/аудирование) и CLB 4 (чтение/письмо).", "Requires CLB 5 speaking/listening and CLB 4 reading/writing."));
      }
      return finalize(score, met, missing, blockers);
    }

    case "pnp": {
      if (a.province === "quebec") {
        return finalize(
          10,
          [],
          [],
          [txt("Квебек не участвует в PNP — у него отдельная система иммиграции.", "Quebec does not participate in PNP — use Quebec's separate system.")]
        );
      }
      if (["permanent", "work"].includes(a.goal)) score += 18;
      if (a.provincialNomination === "yes") {
        score += 48;
        met.push(txt("Есть провинциальная номинация (+600 баллов CRS для Express Entry!).", "Provincial nomination present (+600 CRS for Express Entry-aligned streams!)."));
      } else if (a.provincialNomination === "applying") {
        score += 22;
        missing.push(txt("Дождитесь одобрения номинации — квоты провинций ограничены.", "Await nomination decision — provincial quotas are capped."));
      } else {
        missing.push(txt("Нужно пройти отбор конкретной провинции (часто помогает местный оффер, учёба или дефицитная профессия).", "Requires selection under a province's specific stream (job offer, study, or priority NOC helps)."));
      }
      if (hasOffer) {
        score += 18;
        met.push(txt("Наличие оффера открывает больше провинциальных потоков.", "A job offer unlocks more provincial streams."));
      }
      if (a.province && a.province !== "no") {
        score += 8;
        met.push(txt("Выбрана целевая провинция.", "Target province selected."));
      }
      return finalize(score, met, missing, blockers);
    }

    case "atlantic": {
      if (["permanent", "work"].includes(a.goal)) score += 16;
      if (a.province === "atlantic") {
        score += 18;
        met.push(txt("Цель — Атлантическая Канада (NB, NS, PE, NL).", "Targeting Atlantic Canada (NB, NS, PE, NL)."));
      }
      if (hasOffer) {
        score += 34;
        met.push(txt("Есть предложение работы (проверьте, что работодатель входит в список designated).", "Job offer present (confirm employer is designated by the province)."));
      } else {
        score -= 22;
        blockers.push(txt("AIP невозможен без предложения работы от назначенного (designated) работодателя в Атлантической Канаде.", "AIP requires a job offer from a designated Atlantic employer."));
      }
      if (midEn || midFr) {
        score += 10;
        met.push(txt("Язык соответствует базовым требованиям AIP (CLB 4–5).", "Language aligns with AIP minimums (CLB 4–5)."));
      } else {
        missing.push(txt("Нужен официальный тест (CLB 4–5 в зависимости от TEER).", "Requires official language test (CLB 4–5 depending on TEER)."));
      }
      if (fundsOk) score += 8;
      return finalize(score, met, missing, blockers);
    }

    case "quebec": {
      if (["permanent", "work", "study"].includes(a.goal)) score += 14;
      if (a.province === "quebec") {
        score += 24;
        met.push(txt("Вы выбрали Квебек как целевую провинцию.", "Quebec selected as target province."));
      }
      if (strongFr) {
        score += 36;
        met.push(txt("Сильный французский — главное преимущество для программ Квебека!", "Strong French is the decisive advantage for Quebec programs!"));
      } else if (midFr) {
        score += 14;
        missing.push(txt("Для большинства потоков Квебека нужен уверенный французский (обычно от B2 / уровень 7).", "Most Quebec streams require strong French (often B2 / level 7+)."));
      } else {
        score -= 18;
        missing.push(txt("Без французского языка иммиграция в Квебек крайне затруднена.", "Without French, immigrating to Quebec is very difficult."));
      }
      if (hasPostSecondary(a.education)) score += 10;
      if (hasSkilledExp) score += 10;
      missing.push(txt("Квебек регулярно меняет квоты и приостанавливает потоки (проверяйте актуальный статус PSTQ/PEQ).", "Quebec updates quotas and pauses streams frequently — verify current intake."));
      return finalize(score, met, missing, blockers);
    }

    case "work": {
      if (a.goal === "work") score += 20;
      else if (a.goal === "unsure") score += 8;
      if (a.jobOffer === "lmia") {
        score += 46;
        met.push(txt("Оффер с LMIA / освобождением от LMIA — готовая основа для разрешения на работу.", "Offer with LMIA / LMIA-exemption is a strong work-permit foundation."));
      } else if (a.jobOffer === "yes") {
        score += 28;
        met.push(txt("Есть предложение работы от канадской компании.", "Concrete job offer present."));
        missing.push(txt("Работодателю нужно оформить LMIA (или подтвердить освобождение, например по программе mobilité francophone / ICT).", "Employer must obtain an LMIA (or prove LMIA exemption, e.g. Francophone Mobility / ICT)."));
      } else {
        score -= 20;
        missing.push(txt("Для закрытого work permit нужен канадский работодатель и LMIA (или основание для open work permit).", "Requires a Canadian employer + LMIA (or an eligible open work permit basis)."));
      }
      if (hasSkilledExp) score += 14;
      if (strongFr && a.province !== "quebec") {
        met.push(txt("С французским можно проверить освобождение от LMIA (Francophone Mobility) вне Квебека.", "French may unlock LMIA-exempt Francophone Mobility outside Quebec."));
      }
      return finalize(score, met, missing, blockers);
    }

    case "iec": {
      if (a.goal === "work") score += 16;
      const is35 = CA_IEC_35.has(a.citizenship);
      const is30 = CA_IEC_30.has(a.citizenship);
      if (!is35 && !is30) {
        return finalize(
          5,
          [],
          [],
          [
            txt(
              "Гражданство не входит в список типовых двусторонних стран IEC (Working Holiday). Россия/СНГ/США обычно не имеют прямого договора.",
              "Citizenship is not in the standard bilateral IEC Working Holiday list (RU/CIS/US generally lack direct bilateral agreements)."
            ),
          ]
        );
      }
      if (a.age === "18to29" || (is35 && a.age === "30to35")) {
        score += 56;
        met.push(txt("Гражданство и возраст подходят под квоты IEC.", "Citizenship and age match IEC treaty brackets."));
      } else {
        return finalize(
          10,
          [],
          [],
          [
            txt(
              is35
                ? "Возраст превышает лимит 35 лет для вашей страны IEC."
                : "Возраст превышает лимит 30 лет для вашей страны IEC.",
              is35
                ? "Age exceeds the 35-year limit for your IEC country."
                : "Age exceeds the 30-year limit for your IEC country."
            ),
          ]
        );
      }
      if (fundsOk) {
        score += 14;
        met.push(txt("Средства на въезд (~CAD $2,500) доступны.", "Arrival funds (~CAD $2,500) appear available."));
      } else {
        missing.push(txt("На въезде потребуются CAD $2,500 и страховка на весь срок IEC.", "Requires CAD $2,500 on arrival plus health insurance for the full stay."));
      }
      return finalize(score, met, missing, blockers);
    }

    case "study": {
      if (a.goal === "study") score += 28;
      else if (a.age === "18to29" && !hasUniDegree(a.education) && !hasOffer) score += 12;

      if (a.studyOffer === "yes") {
        score += 32;
        met.push(txt("Есть письмо о зачислении (LOA).", "Letter of Acceptance (LOA) present."));
      } else if (a.studyOffer === "applying") {
        score += 12;
        missing.push(txt("Нужно официальное письмо о зачислении от DLI.", "Requires an official Letter of Acceptance from a DLI."));
      } else {
        score -= 10;
        missing.push(txt("Сначала нужно зачисление в учебное заведение со статусом DLI.", "Must first be accepted by a Designated Learning Institution (DLI)."));
      }
      if (a.dli === "yes") {
        score += 10;
        met.push(txt("Проверен статус DLI учебного заведения.", "DLI status verified."));
      } else {
        missing.push(txt("Проверьте, что вуз/колледж имеет статус DLI и даёт право на PGWP.", "Confirm the school is a DLI and check whether the program is PGWP-eligible."));
      }
      if (fundsOk) {
        score += 18;
        met.push(txt("Подтверждение средств на учёбу и проживание возможно.", "Proof of tuition and living funds appears available."));
      } else {
        score -= 16;
        missing.push(
          txt(
            "Обязательно подтвердить оплату 1 года обучения + от ~CAD $20,635+ на проживание (вне Квебека) и письмо PAL/TAL для большинства программ.",
            "Must show year-1 tuition + ~CAD $20,635+ living funds (outside Quebec), plus a PAL/TAL for most non-graduate programs."
          )
        );
      }
      return finalize(score, met, missing, blockers);
    }

    case "pgwp": {
      if (a.status === "student" && a.residence === "canada") {
        score += 62;
        met.push(txt("Вы уже учитесь в Канаде — целевая группа для PGWP.", "Currently studying in Canada — target profile for PGWP."));
        missing.push(txt("Проверьте языковой тест (CLB 7 для вуза / CLB 5 для колледжа) и список eligible fields для не-университетских программ.", "Check language test (CLB 7 uni / CLB 5 college) and eligible field-of-study rules for college programs."));
      } else {
        score -= 32;
        blockers.push(
          txt(
            "PGWP нельзя получить напрямую из-за рубежа — нужно сначала окончить подходящую программу DLI в Канаде.",
            "PGWP cannot be obtained directly from abroad — you must first complete an eligible DLI program in Canada."
          )
        );
      }
      return finalize(score, met, missing, blockers);
    }

    case "family": {
      if (a.goal === "family") score += 22;
      if (a.family === "spouse") {
        score += 62;
        met.push(txt("Супруг(а)/партнёр — гражданин или PR Канады (приоритетное спонсорство).", "Spouse/partner is a Canadian citizen or PR (core sponsorship class)."));
      } else if (a.family === "parent") {
        score += 36;
        met.push(txt("Спонсорство родителей/детей возможно при выполнении условий.", "Parent/child sponsorship possible subject to rules."));
        missing.push(txt("Квоты Parents & Grandparents сильно ограничены — часто используют Super Visa.", "Parents & Grandparents Program is heavily capped — Super Visa is a common alternative."));
      } else if (a.family === "other") {
        score -= 12;
        missing.push(txt("Другие родственники спонсируются только в очень редких исключениях.", "Other relatives qualify only in narrow exceptional circumstances."));
      } else {
        score -= 35;
        blockers.push(txt("Не указан подходящий близкий родственник в Канаде.", "No eligible close relative in Canada indicated."));
      }
      return finalize(score, met, missing, blockers);
    }

    case "business": {
      if (a.goal === "business") score += 20;
      if (a.business === "startup") {
        score += 34;
        met.push(txt("Инновационный стартап подходит под профиль Start-Up Visa.", "Innovative startup aligns with Start-Up Visa profile."));
        missing.push(txt("Обязательно Letter of Support от аккредитованного фонда/инкубатора (проверяйте лимиты и паузы программы!).", "Requires a Letter of Support from a designated VC/angel/incubator (check current caps!)."));
      } else if (a.business === "company" || a.business === "experience") {
        score += 28;
        met.push(txt("Опыт управления бизнесом подходит для провинциальных потоков (PNP Entrepreneur).", "Management experience suits provincial entrepreneur streams."));
      } else if (a.business === "selfemployed") {
        score += 8;
        missing.push(txt("Федеральная программа Self-Employed Persons ПРИОСТАНОВЛЕНА (проверяйте статус приёма IRCC).", "Federal Self-Employed Persons Program is PAUSED — check IRCC intake status."));
      } else {
        score -= 24;
        blockers.push(txt("Не указан бизнес или предпринимательский опыт.", "No business or entrepreneurial background indicated."));
      }
      if (fundsOk) score += 14;
      else missing.push(txt("Большинство бизнес-потоков требуют крупный капитал и подтверждённый net worth.", "Most business streams require substantial capital and verified net worth."));
      return finalize(score, met, missing, blockers);
    }

    case "visitor": {
      if (a.goal === "visit") score += 26;
      if (a.visitDuration === "permanent") {
        score -= 35;
        blockers.push(txt("Гостевая виза / eTA НЕ предназначены для переезда на ПМЖ или работы (политика смены на work permit внутри Канады закрыта).", "Visitor visa / eTA CANNOT be used for PR relocation or work (in-Canada visitor-to-work policy ended)."));
      } else if (a.visitDuration === "short") {
        score += 28;
        met.push(txt("Краткосрочная поездка соответствует правилам визита.", "Short visit matches visitor rules."));
      }
      if (a.citizenship === "us") {
        score += 28;
        met.push(txt("Гражданам США не нужны ни TRV, ни eTA.", "US citizens are exempt from both TRV and eTA."));
      } else if (CA_ETA_CITIZENSHIPS.has(a.citizenship)) {
        score += 24;
        met.push(txt("При прилёте обычно достаточно электронного разрешения eTA.", "Typically eligible for eTA when flying to Canada."));
      } else if (a.citizenship === "mx" || a.citizenship === "br") {
        score += 12;
        missing.push(txt("eTA доступна только при наличии визы США или прошлой канадской визы за 10 лет — иначе нужна TRV.", "eTA only applies with a valid US non-immigrant visa or prior CA visa in 10 yrs — otherwise TRV required."));
      } else {
        missing.push(txt("Потребуется виза посетителя TRV заранее (работа запрещена).", "Requires a Visitor Visa (TRV) in advance (no work permitted)."));
      }
      if (fundsOk) score += 12;
      else missing.push(txt("Нужно доказать средства на поездку и связи со страной проживания.", "Must demonstrate trip funds and strong ties to home country."));
      return finalize(score, met, missing, blockers);
    }

    case "protection": {
      if (a.protection === "yes") {
        score += 62;
        met.push(txt("Вы указали риск преследования или серьёзной опасности.", "You indicated persecution or serious danger."));
      } else if (a.protection === "unsure" || a.goal === "protection") {
        score += 22;
      } else {
        return finalize(
          0,
          [],
          [],
          [txt("Защита применима только при угрозе жизни или преследовании.", "Protection applies only where persecution or serious risk exists.")]
        );
      }
      if (a.residence !== "canada") {
        missing.push(txt("Подать на убежище обычно можно только внутри Канады (действует соглашение STCA с США) либо через направление ООН/спонсоров.", "Asylum claims are normally made inside Canada (note Safe Third Country Agreement with US) or via UNHCR/private sponsorship."));
      }
      return finalize(score, met, missing, blockers);
    }

    default:
      return finalize(0, [], [], []);
  }
}

function getRouteScore(id: string, a: Answers): number {
  return evaluateCaRoute(id, a, false).score;
}

function getRouteWarning(
  id: string,
  a: Answers,
  isEnglish: boolean
): string | null {
  const evaluation = evaluateCaRoute(id, a, isEnglish);
  if (evaluation.blockers.length > 0) return evaluation.blockers[0];
  if (evaluation.missing.length > 0 && evaluation.status !== "strong") {
    return evaluation.missing[0];
  }
  return null;
}

export const caQuizConfig: CountryQuizConfig = {
  id: "ca",
  flagCode: "CA",
  countryNameEn: "Canada",
  questions,
  routes: ROUTES,
  copy: { ru: tRu, en: tEn },
  getRouteScore,
  getRouteWarning,
  evaluateRoute: evaluateCaRoute,
  officialLinks: {
    noticeUrl: "https://www.canada.ca/en/immigration-refugees-citizenship.html",
    visit: {
      url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/entry-requirements-country.html",
      labelEn: "Check official entry requirements",
      labelRu: "Проверить официальные требования для въезда",
    },
    history: {
      url: "https://www.canada.ca/en/immigration-refugees-citizenship.html",
      labelEn: "Official IRCC website",
      labelRu: "Официальный сайт IRCC",
    },
    expired: {
      url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/extend-stay.html",
      labelEn: "Check official status information",
      labelRu: "Проверить официальную информацию о статусе",
    },
    protection: {
      url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/refugees.html",
      labelEn: "Official protection information",
      labelRu: "Официальная информация о защите",
    },
  },
};