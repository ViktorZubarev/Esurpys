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
  opt("gb", "Великобритания", "United Kingdom"),
  opt("de", "Германия", "Germany"),
  opt("fr", "Франция", "France"),
  opt("other", "Другое гражданство", "Other citizenship"),
  opt("unknown", "Не уверен(а)", "Not sure"),
];

const questions: QuizQuestion[] = [
  {
    id: "goal",
    title: "Какова ваша основная цель?",
    en: "What is your main goal?",
    options: [
      opt("work", "Работа в Великобритании", "Work in the UK"),
      opt("study", "Учёба", "Study"),
      opt("family", "Воссоединение с семьёй", "Join family"),
      opt("visit", "Туризм или краткий визит", "Tourism or short visit"),
      opt("business", "Открыть или развивать бизнес", "Start or develop a business"),
      opt("talent", "Научная, творческая или профессиональная карьера", "Academic, creative or professional career"),
      opt("settle", "Переехать на постоянное проживание", "Settle permanently"),
      opt("protection", "Нужна международная защита", "I need international protection"),
    ],
  },
  {
    id: "citizenship",
    title: "Какое у вас гражданство?",
    en: "What is your citizenship?",
    description: "Гражданство влияет на визовые требования, ETA и доступные специальные маршруты.",
    descriptionEn: "Citizenship affects visa requirements, ETA and access to special routes.",
    options: citizenshipOptions,
  },
  {
    id: "age",
    title: "Сколько вам лет?",
    en: "How old are you?",
    options: [
      opt("under18", "Меньше 18 лет", "Under 18"),
      opt("18-25", "18–25 лет", "18–25"),
      opt("26-30", "26–30 лет", "26–30"),
      opt("31-35", "31–35 лет", "31–35"),
      opt("36-49", "36–49 лет", "36–49"),
      opt("50plus", "50 лет или старше", "50 or older"),
    ],
  },
  {
    id: "residence",
    title: "Где вы сейчас проживаете?",
    en: "Where do you currently live?",
    options: [
      opt("outside", "За пределами Великобритании", "Outside the UK"),
      opt("uk", "В Великобритании", "In the UK"),
      opt("ireland", "В Ирландии", "In Ireland"),
      opt("other", "В другой стране, но статус временный", "Another country, temporary status"),
    ],
  },
  {
    id: "english",
    title: "Какой у вас уровень английского?",
    en: "What is your English level?",
    options: [
      opt("none", "Начальный или практически отсутствует", "Beginner or very limited"),
      opt("basic", "Базовый", "Basic"),
      opt("intermediate", "Средний", "Intermediate"),
      opt("good", "Хороший", "Good"),
      opt("fluent", "Свободный", "Fluent"),
      opt("exempt", "Возможно, есть основание для освобождения от теста", "I may qualify for an exemption"),
    ],
  },
  {
    id: "education",
    title: "Какое у вас образование?",
    en: "What is your highest education level?",
    options: [
      opt("school", "Школа или ниже", "Secondary school or below"),
      opt("vocational", "Профессиональное или колледж", "Vocational qualification or college"),
      opt("bachelor", "Бакалавриат", "Bachelor's degree"),
      opt("master", "Магистратура", "Master's degree"),
      opt("phd", "Докторантура / PhD", "Doctorate / PhD"),
    ],
  },
  {
    id: "workExperience",
    title: "Сколько у вас профессионального опыта?",
    en: "How much professional work experience do you have?",
    options: [
      opt("none", "Нет опыта", "No experience"),
      opt("under2", "Меньше 2 лет", "Less than 2 years"),
      opt("2-5", "2–5 лет", "2–5 years"),
      opt("5plus", "Более 5 лет", "More than 5 years"),
    ],
  },
  {
    id: "ukExperience",
    title: "Есть ли у вас опыт работы в Великобритании?",
    en: "Do you have UK work experience?",
    options: [
      opt("none", "Нет", "No"),
      opt("under1", "Меньше года", "Less than a year"),
      opt("1year", "Один год или больше", "One year or more"),
      opt("graduate", "Учился(ась) в Великобритании и имею право проверить Graduate visa", "I studied in the UK and may qualify for a Graduate visa"),
    ],
  },
  {
    id: "jobOffer",
    title: "Есть ли у вас предложение работы от работодателя в Великобритании?",
    en: "Do you have a job offer from a UK employer?",
    description: "Для Skilled Worker обычно необходим работодатель с лицензией спонсора и Certificate of Sponsorship.",
    descriptionEn: "Skilled Worker normally requires a licensed sponsor and a Certificate of Sponsorship.",
    options: [
      opt("yes", "Да, предложение уже есть", "Yes, I have an offer"),
      opt("interview", "Прохожу собеседования", "I am interviewing"),
      opt("searching", "Пока ищу работу", "I am still looking"),
      opt("no", "Нет и не планирую работать по найму", "No, and I do not plan to take an employed job"),
    ],
  },
  {
    id: "sponsor",
    title: "Есть ли у работодателя лицензия спонсора?",
    en: "Does the employer have a sponsor licence?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("no", "Нет", "No"),
      opt("unknown", "Не знаю", "I do not know"),
      opt("na", "Нет предложения работы", "I do not have a job offer"),
    ],
  },
  {
    id: "occupation",
    title: "К какой сфере относится ваша работа?",
    en: "Which field is your occupation in?",
    options: [
      opt("health", "Медицина и здравоохранение", "Healthcare and medicine"),
      opt("care", "Социальный уход", "Social care"),
      opt("it", "IT, инженерия или технологии", "IT, engineering or technology"),
      opt("science", "Наука и исследования", "Science and research"),
      opt("education", "Образование", "Education"),
      opt("finance", "Финансы, бизнес или управление", "Finance, business or management"),
      opt("creative", "Искусство, культура или креативные индустрии", "Arts, culture or creative industries"),
      opt("trade", "Строительство, производство или техническая специальность", "Construction, manufacturing or skilled trade"),
      opt("other", "Другая сфера", "Other field"),
    ],
  },
  {
    id: "salary",
    title: "Какова предполагаемая годовая зарплата в Великобритании?",
    en: "What is the expected annual salary in the UK?",
    description: "Для рабочих виз важны применимый порог, ставка для профессии и конкретные правила маршрута.",
    descriptionEn: "Work visas depend on the applicable salary threshold, going rate and route-specific rules.",
    options: [
      opt("unknown", "Пока неизвестно", "Not known yet"),
      opt("under25", "Менее £25 000", "Under £25,000"),
      opt("25-35", "£25 000–£34 999", "£25,000–£34,999"),
      opt("35-41700", "£35 000–£41 699", "£35,000–£41,699"),
      opt("41700plus", "£41 700 или больше", "£41,700 or more"),
    ],
  },
  {
    id: "province",
    title: "В какой части Великобритании планируете жить?",
    en: "Where in the UK would you like to live?",
    options: [
      opt("england", "Англия", "England"),
      opt("scotland", "Шотландия", "Scotland"),
      opt("wales", "Уэльс", "Wales"),
      opt("ni", "Северная Ирландия", "Northern Ireland"),
      opt("any", "Пока не определился(ась)", "Not decided"),
    ],
  },
  {
    id: "studyOffer",
    title: "Есть ли предложение о зачислении в британское учебное заведение?",
    en: "Do you have an offer from a UK educational institution?",
    options: [
      opt("yes", "Да, зачисление подтверждено", "Yes, my place is confirmed"),
      opt("conditional", "Есть условное предложение", "I have a conditional offer"),
      opt("searching", "Пока выбираю учебное заведение", "I am still choosing a school"),
      opt("no", "Нет", "No"),
    ],
  },
  {
    id: "cas",
    title: "Выдан ли вам CAS (Confirmation of Acceptance for Studies)?",
    en: "Have you received a CAS (Confirmation of Acceptance for Studies)?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("no", "Нет", "No"),
      opt("unknown", "Не знаю, что это", "I am not sure what it is"),
      opt("na", "Пока нет предложения о зачислении", "I do not have an offer yet"),
    ],
  },
  {
    id: "funds",
    title: "Есть ли у вас средства на переезд и проживание?",
    en: "Do you have funds for relocation and living costs?",
    options: [
      opt("yes", "Да, достаточно средств", "Yes, sufficient funds"),
      opt("some", "Есть часть суммы", "I have some of the funds"),
      opt("sponsor", "Расходы покроет спонсор или стипендия", "A sponsor or scholarship will cover costs"),
      opt("no", "Пока нет", "Not yet"),
    ],
  },
  {
    id: "family",
    title: "Есть ли у вас близкий член семьи в Великобритании?",
    en: "Do you have a close family member in the UK?",
    options: [
      opt("british", "Супруг или партнёр — гражданин Великобритании", "My spouse or partner is a British citizen"),
      opt("settled", "Супруг или партнёр имеет settled status / ILR", "My spouse or partner has settled status / ILR"),
      opt("visa", "Родственник находится по рабочей или учебной визе", "A relative has a work or study visa"),
      opt("child", "В Великобритании живёт мой ребёнок", "My child lives in the UK"),
      opt("other", "Другие родственники", "Other relatives"),
      opt("none", "Нет", "No"),
    ],
  },
  {
    id: "relationship",
    title: "Как долго длится ваше партнёрство, если оно относится к заявке?",
    en: "How long have you been in the relevant partnership?",
    options: [
      opt("married", "Мы официально женаты / состоим в civil partnership", "We are married / in a civil partnership"),
      opt("2plus", "Не менее двух лет в отношениях, как у партнёров", "At least two years in a relationship akin to partners"),
      opt("under2", "Менее двух лет", "Less than two years"),
      opt("na", "Не относится к моей ситуации", "Not applicable"),
    ],
  },
  {
    id: "business",
    title: "Есть ли у вас бизнес-идея или предпринимательский проект?",
    en: "Do you have a business idea or entrepreneurial project?",
    options: [
      opt("innovative", "Да, инновационный проект с потенциалом роста", "Yes, an innovative project with growth potential"),
      opt("existing", "Есть действующий бизнес", "I have an existing business"),
      opt("invest", "Есть капитал для инвестиций", "I have capital to invest"),
      opt("no", "Нет", "No"),
    ],
  },
  {
    id: "talent",
    title: "Есть ли у вас выдающиеся достижения в своей области?",
    en: "Do you have exceptional achievements in your field?",
    options: [
      opt("yes", "Да, международное признание или значимые достижения", "Yes, international recognition or significant achievements"),
      opt("research", "Есть научные публикации или исследовательская карьера", "I have research publications or an academic career"),
      opt("potential", "Есть потенциал, но пока мало подтверждений", "I have potential but limited evidence so far"),
      opt("no", "Нет", "No"),
    ],
  },
  {
    id: "passport",
    title: "Есть ли у вас действующий загранпаспорт?",
    en: "Do you have a valid passport?",
    options: [
      opt("yes", "Да", "Yes"),
      opt("no", "Нет", "No"),
      opt("renew", "Нужно продлить или заменить", "I need to renew or replace it"),
    ],
  },
  {
    id: "visitDuration",
    title: "На какой срок вы хотите приехать?",
    en: "How long do you intend to stay?",
    options: [
      opt("short", "До 6 месяцев", "Up to 6 months"),
      opt("long", "Более 6 месяцев", "More than 6 months"),
      opt("permanent", "Постоянно", "Permanently"),
    ],
  },
  {
    id: "immigrationHistory",
    title: "Были ли отказы в визах или нарушения иммиграционных правил?",
    en: "Have you had visa refusals or immigration breaches?",
    options: [
      opt("none", "Нет", "No"),
      opt("refusal", "Был отказ в визе", "I have had a visa refusal"),
      opt("overstay", "Было превышение срока пребывания", "I have overstayed"),
      opt("deportation", "Было выдворение или депортация", "I have been removed or deported"),
      opt("unknown", "Не уверен(а)", "Not sure"),
    ],
  },
  {
    id: "status",
    title: "Если вы уже в Великобритании, какой у вас статус?",
    en: "If you are already in the UK, what is your status?",
    options: [
      opt("none", "Я нахожусь за пределами Великобритании", "I am outside the UK"),
      opt("valid", "Есть действующая виза или разрешение", "I have valid permission"),
      opt("expired", "Виза или разрешение истекли", "My visa or permission has expired"),
      opt("euss", "Есть settled / pre-settled status", "I have settled / pre-settled status"),
      opt("unknown", "Не знаю", "Not sure"),
    ],
  },
  {
    id: "protection",
    title: "Нуждаетесь ли вы в убежище или защите от преследования?",
    en: "Do you need asylum or protection from persecution?",
    description: "Убежище зависит от индивидуальных обстоятельств и не определяется одним ответом анкеты.",
    descriptionEn: "Asylum depends on individual circumstances and cannot be determined by a questionnaire.",
    options: [
      opt("yes", "Да", "Yes"),
      opt("unsure", "Не уверен(а), нужна консультация", "I am unsure and need advice"),
      opt("no", "Нет", "No"),
    ],
  },
];
const ROUTES: QuizRoute[] = [
  {
    id: "skilled",
    title: "Skilled Worker visa",
    titleEn: "Skilled Worker visa",
    category: "Работа",
    categoryEn: "Work",
    description: "Маршрут для квалифицированной работы у работодателя, одобренного Home Office.",
    descriptionEn: "A route for eligible skilled work with a Home Office-approved employer.",
    requirements: [
      "Подтверждённое предложение подходящей работы от лицензированного работодателя.",
      "Certificate of Sponsorship от работодателя.",
      "Профессия должна соответствовать правилам маршрута.",
      "Необходимо соответствовать применимому зарплатному порогу и ставке для профессии.",
      "Требуется знание английского на установленном уровне, если не применяется исключение.",
      "Могут потребоваться средства на содержание и дополнительные документы.",
    ],
    requirementsEn: [
      "A confirmed offer for eligible work from a licensed sponsor.",
      "A Certificate of Sponsorship from the employer.",
      "The occupation must meet the route requirements.",
      "The applicable salary threshold and going rate must be met.",
      "English language requirements apply unless an exemption is available.",
      "Maintenance funds and additional documents may be required.",
    ],
    limitations: [
      "Самостоятельный поиск работы не даёт права на эту визу без подходящего спонсора.",
      "Порог зарплаты и допустимость профессии нужно проверять по действующим правилам.",
      "Возможность привезти членов семьи зависит от профессии и условий маршрута.",
    ],
    limitationsEn: [
      "Job searching alone does not qualify you without an eligible sponsor.",
      "Salary thresholds and eligible occupations must be checked against current rules.",
      "Dependant eligibility depends on the occupation and route conditions.",
    ],
    officialUrl: "https://www.gov.uk/skilled-worker-visa",
  },
  {
    id: "health",
    title: "Health and Care Worker visa",
    titleEn: "Health and Care Worker visa",
    category: "Работа в здравоохранении",
    categoryEn: "Healthcare work",
    description: "Специальный рабочий маршрут для определённых медицинских и социальных профессий.",
    descriptionEn: "A dedicated work route for eligible health and certain care professionals.",
    requirements: [
      "Предложение подходящей работы от одобренного работодателя.",
      "Профессия и работодатель должны соответствовать условиям маршрута.",
      "Нужен Certificate of Sponsorship и выполнение применимых требований к зарплате.",
      "Нужно подтвердить английский и другие требования, если они применяются.",
    ],
    requirementsEn: [
      "An eligible job offer from an approved employer.",
      "The occupation and employer must qualify under the route.",
      "A Certificate of Sponsorship and applicable salary requirements are needed.",
      "English and other applicable requirements must be met.",
    ],
    limitations: [
      "Не каждая работа в сфере ухода или медицины подходит под этот маршрут.",
      "Правила для новых заявителей, профессий и dependants могут различаться.",
    ],
    limitationsEn: [
      "Not every healthcare or care job qualifies for this route.",
      "Rules for new applicants, occupations and dependants may differ.",
    ],
    officialUrl: "https://www.gov.uk/health-care-worker-visa",
  },
  {
    id: "graduate",
    title: "Graduate visa",
    titleEn: "Graduate visa",
    category: "После учёбы",
    categoryEn: "Post-study",
    description: "Возможность остаться в Великобритании после подходящей программы обучения.",
    descriptionEn: "A route to remain in the UK after completing an eligible course.",
    requirements: [
      "Нужно находиться в Великобритании на подходящем Student visa.",
      "Учебное заведение должно сообщить Home Office об успешном завершении курса.",
      "Заявка подаётся до окончания действующего разрешения.",
    ],
    requirementsEn: [
      "You must be in the UK on an eligible Student visa.",
      "Your education provider must notify the Home Office that you completed the course.",
      "You must apply before your current permission expires.",
    ],
    limitations: [
      "Необходимо проверить продолжительность разрешения по дате подачи и действующим правилам.",
      "Graduate visa не является автоматическим постоянным статусом.",
    ],
    limitationsEn: [
      "Check the duration applicable to your application date and current rules.",
      "A Graduate visa does not automatically grant permanent residence.",
    ],
    officialUrl: "https://www.gov.uk/graduate-visa",
  },
  {
    id: "globaltalent",
    title: "Global Talent visa",
    titleEn: "Global Talent visa",
    category: "Таланты",
    categoryEn: "Talent",
    description: "Маршрут для лидеров и потенциальных лидеров в академической сфере, исследованиях, искусстве и цифровых технологиях.",
    descriptionEn: "A route for leaders and potential leaders in academia, research, arts and digital technology.",
    requirements: [
      "Нужно соответствовать требованиям выбранной области.",
      "В большинстве случаев необходимо одобрение уполномоченного endorsing body либо подходящая престижная награда.",
      "Потребуются доказательства достижений и профессиональной репутации.",
    ],
    requirementsEn: [
      "You must qualify under the requirements for your field.",
      "Most applicants need endorsement from an authorised body or an eligible prestigious award.",
      "Evidence of achievements and professional standing may be required.",
    ],
    limitations: [
      "Высокая квалификация сама по себе не гарантирует одобрение.",
      "Критерии доказательств отличаются в зависимости от области.",
    ],
    limitationsEn: [
      "High qualifications alone do not guarantee endorsement.",
      "Evidence criteria differ by field.",
    ],
    officialUrl: "https://www.gov.uk/global-talent",
  },
  {
    id: "hpi",
    title: "High Potential Individual visa",
    titleEn: "High Potential Individual visa",
    category: "Квалифицированные выпускники",
    categoryEn: "Graduate talent",
    description: "Маршрут для выпускников определённых зарубежных университетов из актуального списка.",
    descriptionEn: "A route for graduates of eligible overseas universities on the current list.",
    requirements: [
      "Нужна квалификация подходящего уровня, полученная в университете из действующего списка.",
      "Квалификация должна отвечать правилам по дате присуждения и признанию.",
      "Нужно выполнить финансовые, документальные и другие условия.",
    ],
    requirementsEn: [
      "You need an eligible qualification from a university on the current list.",
      "The qualification must meet award-date and recognition rules.",
      "Financial, documentary and other requirements apply.",
    ],
    limitations: [
      "Не каждый университет или диплом даёт право на этот маршрут.",
      "Маршрут имеет ограниченную продолжительность и не гарантирует settlement.",
    ],
    limitationsEn: [
      "Not every university or degree qualifies.",
      "The route is time-limited and does not guarantee settlement.",
    ],
    officialUrl: "https://www.gov.uk/high-potential-individual-visa",
  },
  {
    id: "yms",
    title: "Youth Mobility Scheme",
    titleEn: "Youth Mobility Scheme",
    category: "Молодёжь",
    categoryEn: "Youth mobility",
    description: "Временный маршрут для молодых граждан определённых стран и территорий.",
    descriptionEn: "A temporary route for young nationals of eligible countries and territories.",
    requirements: [
      "Гражданство должно входить в список стран, участвующих в схеме.",
      "Применяются возрастные ограничения, зависящие от гражданства.",
      "Нужно выполнить требования к средствам и документам.",
    ],
    requirementsEn: [
      "Your nationality must be eligible under the scheme.",
      "Age limits depend on nationality.",
      "Financial and documentary requirements apply.",
    ],
    limitations: [
      "Маршрут доступен не всем гражданствам.",
      "Для отдельных стран могут применяться квоты или система приглашений.",
    ],
    limitationsEn: [
      "The route is not available to all nationalities.",
      "Some countries have quotas or invitation arrangements.",
    ],
    officialUrl: "https://www.gov.uk/youth-mobility",
  },
  {
    id: "student",
    title: "Student visa",
    titleEn: "Student visa",
    category: "Учёба",
    categoryEn: "Study",
    description: "Основной маршрут для обучения на подходящем курсе в Великобритании.",
    descriptionEn: "The main route for eligible study at a UK education provider.",
    requirements: [
      "Предложение от лицензированного Student sponsor.",
      "CAS — Confirmation of Acceptance for Studies.",
      "Доказательства финансовых средств, если не применяется исключение.",
      "Выполнение требований по английскому языку и документам.",
    ],
    requirementsEn: [
      "An offer from a licensed Student sponsor.",
      "A CAS — Confirmation of Acceptance for Studies.",
      "Evidence of funds unless an exemption applies.",
      "English language and documentary requirements must be met.",
    ],
    limitations: [
      "Право на работу ограничено условиями визы.",
      "Право привезти партнёра и детей есть только в определённых случаях.",
      "Для Graduate visa потребуется отдельно выполнить её требования.",
    ],
    limitationsEn: [
      "Work rights are restricted by visa conditions.",
      "Bringing a partner and children is allowed only in specific circumstances.",
      "A separate set of requirements applies to the Graduate visa.",
    ],
    officialUrl: "https://www.gov.uk/student-visa",
  },
  {
    id: "family",
    title: "Family visa: partner / spouse",
    titleEn: "Family visa: partner / spouse",
    category: "Семья",
    categoryEn: "Family",
    description: "Возможный маршрут для проживания с супругом, партнёром или определённым членом семьи в Великобритании.",
    descriptionEn: "A possible route to live with a spouse, partner or eligible family member in the UK.",
    requirements: [
      "Спонсирующий член семьи должен соответствовать правилам маршрута.",
      "Нужно доказать подлинность отношений и соблюдение требований к партнёрству.",
      "Обычно применяются финансовые требования и требования к жилью.",
      "Может потребоваться подтверждение английского языка.",
    ],
    requirementsEn: [
      "The sponsoring family member must meet the route requirements.",
      "You must prove the relationship is genuine and meets the partner rules.",
      "Financial and accommodation requirements normally apply.",
      "English language evidence may be required.",
    ],
    limitations: [
      "Наличие родственника в Великобритании само по себе не даёт права на Family visa.",
      "Требования зависят от статуса спонсора и конкретной категории родственника.",
    ],
    limitationsEn: [
      "Having a relative in the UK does not automatically qualify you for a Family visa.",
      "Requirements depend on the sponsor's status and the family category.",
    ],
    officialUrl: "https://www.gov.uk/uk-family-visa",
  },
  {
    id: "innovator",
    title: "Innovator Founder visa",
    titleEn: "Innovator Founder visa",
    category: "Предпринимательство",
    categoryEn: "Entrepreneurship",
    description: "Маршрут для запуска инновационного бизнеса в Великобритании при выполнении условий одобрения.",
    descriptionEn: "A route to establish an innovative business in the UK, subject to endorsement requirements.",
    requirements: [
      "Бизнес-идея должна отвечать требованиям инновационности, жизнеспособности и масштабируемости.",
      "Как правило, требуется одобрение уполномоченной организации.",
      "Нужно выполнить требования к английскому и документам.",
    ],
    requirementsEn: [
      "The business idea must meet innovation, viability and scalability criteria.",
      "Endorsement from an authorised body is generally required.",
      "English language and documentary requirements apply.",
    ],
    limitations: [
      "Обычная регистрация компании или наличие капитала не гарантирует право на визу.",
      "Нужны доказательства соответствия именно критериям Innovator Founder.",
    ],
    limitationsEn: [
      "Registering a company or having capital does not automatically qualify you.",
      "You must demonstrate that the proposal meets Innovator Founder criteria.",
    ],
    officialUrl: "https://www.gov.uk/innovator-founder-visa",
  },
  {
    id: "visitor",
    title: "Standard Visitor",
    titleEn: "Standard Visitor",
    category: "Визит",
    categoryEn: "Visit",
    description: "Краткосрочный визит с целью туризма, определённых деловых мероприятий или посещения близких.",
    descriptionEn: "A short visit for tourism, certain business activities or visiting family and friends.",
    requirements: [
      "Нужно соответствовать требованиям посетителя и показать цель визита.",
      "Нужно иметь средства на поездку и намерение покинуть Великобританию по окончании визита.",
      "В зависимости от гражданства нужна виза либо ETA; некоторым путешественникам требуется иной документ.",
    ],
    requirementsEn: [
      "You must meet visitor requirements and demonstrate the purpose of your trip.",
      "You need funds for the visit and must intend to leave the UK at the end of your stay.",
      "Depending on nationality, you may need a visa or ETA; some travellers need another document.",
    ],
    limitations: [
      "Standard Visitor обычно не разрешает работать на работодателя в Великобритании.",
      "Нельзя использовать частые визиты для фактического проживания в стране.",
      "Необходимо проверить требования именно для вашего паспорта.",
    ],
    limitationsEn: [
      "A Standard Visitor visa normally does not permit employment for a UK employer.",
      "You cannot use frequent visits to effectively live in the UK.",
      "Check the requirements for your specific passport.",
    ],
    officialUrl: "https://www.gov.uk/standard-visitor",
  },
  {
    id: "settlement",
    title: "Settlement / Indefinite Leave to Remain",
    titleEn: "Settlement / Indefinite Leave to Remain",
    category: "Постоянное проживание",
    categoryEn: "Settlement",
    description: "Постоянное проживание обычно доступно только после подходящего периода проживания и при соблюдении правил конкретного маршрута.",
    descriptionEn: "Settlement is generally available only after a qualifying period and subject to route-specific rules.",
    requirements: [
      "Нужно иметь иммиграционный маршрут, который ведёт к settlement.",
      "Требуется соответствовать срокам проживания и правилам непрерывного проживания.",
      "Могут применяться требования к английскому языку, Life in the UK Test и другим условиям.",
    ],
    requirementsEn: [
      "You need an immigration route that leads to settlement.",
      "Qualifying residence periods and continuous residence rules apply.",
      "English language, Life in the UK Test and other requirements may apply.",
    ],
    limitations: [
      "Не все визы ведут к постоянному проживанию.",
      "Время по некоторым временным маршрутам может не засчитываться в обычный пятилетний срок.",
      "Нельзя определить право на settlement только по общему стажу пребывания.",
    ],
    limitationsEn: [
      "Not all visas lead to settlement.",
      "Time on some temporary routes may not count towards the usual five-year period.",
      "Eligibility cannot be determined by total time in the UK alone.",
    ],
    officialUrl: "https://www.gov.uk/indefinite-leave-to-remain",
  },
  {
    id: "protection",
    title: "Asylum and protection",
    titleEn: "Asylum and protection",
    category: "Защита",
    categoryEn: "Protection",
    description: "Процедура для людей, которые опасаются преследования или серьёзного вреда при возвращении в свою страну.",
    descriptionEn: "A process for people who fear persecution or serious harm if returned to their country.",
    requirements: [
      "Обстоятельства рассматриваются индивидуально.",
      "Важно подробно изложить причины опасения и предоставить доступные доказательства.",
      "Следует получить специализированную юридическую консультацию.",
    ],
    requirementsEn: [
      "Each case is assessed individually.",
      "You should explain the reasons for your fear and provide available evidence.",
      "Specialist legal advice is recommended.",
    ],
    limitations: [
      "Анкета не устанавливает право на убежище и не заменяет юридическую оценку.",
      "Процедура зависит от обстоятельств, применимых правил и этапа дела.",
    ],
    limitationsEn: [
      "This questionnaire does not determine asylum eligibility or replace legal assessment.",
      "The process depends on circumstances, applicable rules and the stage of the case.",
    ],
    officialUrl: "https://www.gov.uk/claim-asylum",
  },
];

const tRu = {
  title: "Навигатор иммиграции в Великобританию",
  subtitle:
    "Ответьте на вопросы, чтобы увидеть возможные визовые маршруты, основные условия и официальные источники для дальнейшей проверки.",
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
    "Баллы — это ориентир для навигации, а не вероятность одобрения и не юридическое заключение. Окончательные требования определяет GOV.UK.",
  noResults: "Пока нет подходящих результатов",
  noResultsDescription:
    "Попробуйте ответить на вопросы о цели поездки, работе, учёбе и семье. Не все визовые маршруты можно определить по краткой анкете.",
  top: "Наиболее подходящий",
  requirements: "Основные требования",
  limitations: "Ограничения и что проверить",
  official: "Официальные требования",
  showAll: "Показать все маршруты",
  showFewer: "Показать меньше",
  noticeTitle: "Важная информация",
  noticeText:
    "Иммиграционные правила Великобритании меняются. Перед подачей заявления проверяйте актуальные требования, стоимость, сроки и право на dependants на официальном сайте.",
  rulesLink: "Официальный каталог виз GOV.UK",
  passportTitle: "Проверка въезда",
  passportText:
    "Необходимость визы или Electronic Travel Authorisation (ETA) зависит от гражданства и цели поездки. Проверяйте требования для своего паспорта до покупки билетов.",
  historyTitle: "Предыдущие отказы или нарушения",
  historyText:
    "Отказы, превышение срока пребывания и другие иммиграционные обстоятельства могут повлиять на заявление. Важно раскрывать информацию честно и проверить, какие документы потребуются.",
  expiredTitle: "Истёкший статус",
  expiredText:
    "Если ваше разрешение уже истекло, не полагайтесь на общие рекомендации анкеты. Срочно проверьте официальные правила и при необходимости получите консультацию специалиста.",
  protectionTitle: "Защита и убежище",
  protectionText:
    "Если вы опасаетесь преследования или серьёзного вреда при возвращении, обратитесь к официальной информации и квалифицированному специалисту. Этот инструмент не оценивает обоснованность заявления.",
  generalDisclaimer:
    "Информация предназначена для общей навигации и не является иммиграционной или юридической консультацией. Баллы не отражают вероятность одобрения. Проверяйте актуальные правила на GOV.UK.",
  footer: "Вернуться к World Navigator",
};

const tEn = {
  title: "UK Immigration Navigator",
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
    "Scores are navigation aids, not approval probabilities or legal advice. GOV.UK sets the definitive requirements.",
  noResults: "No matching results yet",
  noResultsDescription:
    "Try answering questions about your visit, work, study and family. Not every visa route can be assessed by a short questionnaire.",
  top: "Best match",
  requirements: "Main requirements",
  limitations: "Limitations and checks",
  official: "Official requirements",
  showAll: "Show all routes",
  showFewer: "Show fewer",
  noticeTitle: "Important information",
  noticeText:
    "UK immigration rules change. Before applying, check the latest requirements, fees, processing times and dependant eligibility on the official website.",
  rulesLink: "Official GOV.UK visa directory",
  passportTitle: "Check entry requirements",
  passportText:
    "Whether you need a visa or Electronic Travel Authorisation (ETA) depends on your nationality and purpose of travel. Check the rules for your passport before booking.",
  historyTitle: "Previous refusals or breaches",
  historyText:
    "Refusals, overstaying and other immigration circumstances can affect an application. Disclose information honestly and check which documents are required.",
  expiredTitle: "Expired immigration status",
  expiredText:
    "If your permission has already expired, do not rely on general questionnaire guidance. Check the official rules promptly and seek professional advice if needed.",
  protectionTitle: "Protection and asylum",
  protectionText:
    "If you fear persecution or serious harm on return, consult official information and a qualified specialist. This tool does not assess the merits of an asylum claim.",
  generalDisclaimer:
    "This tool provides general navigation and is not immigration or legal advice. Scores do not represent the probability of approval. Check current rules on GOV.UK.",
  footer: "Back to World Navigator",
};

function clampScore(score: number, max = 95) {
  return Math.max(0, Math.min(score, max));
}

const UK_ETA_CITIZENSHIPS = new Set([
  "us",
  "ca",
  "au",
  "nz",
  "jp",
  "kr",
  "de",
  "fr",
]);

const YMS_35_CITIZENSHIPS = new Set(["au", "nz", "ca", "kr"]);
const YMS_30_CITIZENSHIPS = new Set(["jp"]);

function getRouteScore(id: string, a: Answers): number {
  const goal = a.goal;
  let score = 0;

  const hasJobOffer = a.jobOffer === "yes";
  const interviewing = a.jobOffer === "interview";
  const hasSponsor = a.sponsor === "yes";
  const hasStudyOffer = a.studyOffer === "yes";
  const hasCas = a.cas === "yes";
  const hasFunds = ["yes", "sponsor"].includes(a.funds);
  const someFunds = ["yes", "sponsor", "some"].includes(a.funds);
  const goodEnglish = ["good", "fluent", "exempt"].includes(a.english);
  const hasDegree = ["bachelor", "master", "phd"].includes(a.education);
  const advancedDegree = ["master", "phd"].includes(a.education);
  const familySponsor = ["british", "settled"].includes(a.family);
  const hasPassport = a.passport === "yes";
  const strongTalent = ["yes", "research"].includes(a.talent);
  const seriousHistory = ["overstay", "deportation"].includes(a.immigrationHistory);
  const statusExpired = a.status === "expired";

  switch (id) {
    case "globaltalent": {
      const relevant =
        ["talent", "work", "settle", "business"].includes(goal) ||
        (goal === "study" && strongTalent);
      if (!relevant) return 0;
      if (a.talent === "no") return 0;

      score = goal === "talent" ? 24 : strongTalent ? 20 : 12;
      if (a.talent === "yes") score += 54;
      if (a.talent === "research") score += 46;
      if (a.talent === "potential") score += 18;
      if (a.education === "phd") score += 6;
      if (a.workExperience === "5plus") score += 5;
      if (["it", "science", "creative", "education", "finance"].includes(a.occupation)) {
        score += 6;
      }
      if (hasPassport) score += 2;
      if (statusExpired) score -= 14;
      if (seriousHistory) score -= 12;
      return clampScore(score, 92);
    }

    case "skilled": {
      if (goal !== "work" && goal !== "settle" && !(goal === "talent" && hasJobOffer && hasSponsor)) {
        return 0;
      }
      score = 12;
      if (hasJobOffer) score += 26;
      else if (interviewing) score += 12;
      else if (a.jobOffer === "searching") score += 4;
      if (hasSponsor) score += 24;
      if (["it", "science", "education", "finance", "health", "trade"].includes(a.occupation)) {
        score += 8;
      }
      if (a.salary === "41700plus") score += 14;
      else if (a.salary === "35-41700") score += 5;
      else if (a.salary === "25-35") score -= 8;
      else if (a.salary === "under25") score -= 18;

      if (goodEnglish) score += 7;
      else if (a.english === "intermediate") score += 2;
      else if (["none", "basic"].includes(a.english)) score -= 14;

      if (hasDegree) score += 6;
      if (a.workExperience === "5plus" || a.workExperience === "2-5") score += 4;
      if (a.jobOffer === "no" && a.sponsor !== "yes") score = Math.min(score, 22);
      if (a.sponsor === "no") score = Math.min(score, 20);
      if (statusExpired) score -= 15;
      if (seriousHistory) score -= 12;
      return clampScore(score, 95);
    }

    case "health": {
      if (goal !== "work" && goal !== "settle") return 0;
      if (!["health", "care"].includes(a.occupation)) return 0;
      score = 20;
      if (hasJobOffer) score += 26;
      if (hasSponsor) score += 26;
      if (a.occupation === "health") score += 12;
      if (goodEnglish) score += 6;
      else if (["none", "basic"].includes(a.english)) score -= 12;
      if (a.jobOffer === "no") score = Math.min(score, 24);
      if (a.sponsor === "no") score = Math.min(score, 20);
      if (statusExpired) score -= 15;
      if (seriousHistory) score -= 12;
      return clampScore(score, 95);
    }

    case "graduate": {
      if (a.ukExperience !== "graduate") return 0;
      score = 62;
      if (a.status === "valid") score += 16;
      if (advancedDegree) score += 8;
      if (a.residence === "outside") score = Math.min(score, 22);
      if (statusExpired) score = Math.min(score, 15);
      if (seriousHistory) score -= 12;
      return clampScore(score, 88);
    }

    case "hpi": {
      if (!["work", "settle", "talent"].includes(goal)) return 0;
      if (!hasDegree) return 0;
      score = 18;
      if (advancedDegree) score += 14;
      else score += 8;
      if (goodEnglish) score += 6;
      if (hasFunds) score += 10;
      else if (a.funds === "no") score -= 12;
      if (hasPassport) score += 4;
      if (seriousHistory) score -= 10;
      return clampScore(score, 58);
    }

    case "yms": {
      if (!["work", "visit", "settle"].includes(goal)) return 0;
      const is35 = YMS_35_CITIZENSHIPS.has(a.citizenship);
      const is30 = YMS_30_CITIZENSHIPS.has(a.citizenship);
      if (!is35 && !is30) return 0;
      if (["under18", "36-49", "50plus"].includes(a.age)) return 0;
      if (is30 && a.age === "31-35") return 0;

      score = 38;
      if (["18-25", "26-30"].includes(a.age)) score += 28;
      else if (is35 && a.age === "31-35") score += 24;
      if (hasFunds) score += 12;
      else if (a.funds === "no") score -= 18;
      if (hasPassport) score += 8;
      if (seriousHistory) score -= 15;
      return clampScore(score, 88);
    }

    case "student": {
      const secondary =
        goal === "work" &&
        a.age === "18-25" &&
        !strongTalent &&
        a.funds !== "no";
      if (goal !== "study" && !secondary) return 0;
      score = goal === "study" ? 18 : 10;
      if (hasStudyOffer) score += 24;
      else if (a.studyOffer === "conditional") score += 14;
      else if (a.studyOffer === "searching") score += 5;
      if (hasCas) score += 24;
      if (hasFunds) score += 16;
      else if (a.funds === "some") score += 5;
      else if (a.funds === "no") score = Math.min(score, 24);
      if (goodEnglish) score += 6;
      else if (a.english === "none") score -= 10;
      if (a.passport === "no") score -= 18;
      if (statusExpired) score -= 16;
      if (seriousHistory) score -= 12;
      return clampScore(score, 95);
    }

    case "family": {
      if (goal !== "family" && goal !== "settle") return 0;
      if (!a.family || a.family === "none") return 0;
      score = 15;
      if (familySponsor) score += 34;
      else if (a.family === "child") score += 18;
      else if (a.family === "visa") score += 16;
      else if (a.family === "other") score = Math.min(score, 15);
      if (["married", "2plus"].includes(a.relationship)) score += 18;
      else if (a.relationship === "under2") score += 4;
      if (hasFunds) score += 10;
      if (goodEnglish || a.english === "intermediate") score += 5;
      if (statusExpired) score -= 14;
      if (seriousHistory) score -= 12;
      return clampScore(score, 90);
    }

    case "innovator": {
      if (!["business", "work", "talent"].includes(goal)) return 0;
      if (a.business === "no") return 0;
      score = 14;
      if (a.business === "innovative") score += 44;
      else if (a.business === "existing") score += 18;
      else if (a.business === "invest") score = Math.min(score, 18);
      if (strongTalent) score += 12;
      if (hasFunds) score += 10;
      if (goodEnglish) score += 6;
      else if (["none", "basic"].includes(a.english)) score -= 12;
      if (statusExpired) score -= 14;
      if (seriousHistory) score -= 12;
      return clampScore(score, 85);
    }

    case "visitor": {
      if (goal !== "visit") return 0;
      if (a.visitDuration === "permanent" || a.visitDuration === "long") return 0;
      score = UK_ETA_CITIZENSHIPS.has(a.citizenship) ? 55 : 40;
      if (hasPassport) score += 15;
      if (someFunds) score += 15;
      if (a.visitDuration === "short") score += 8;
      if (a.funds === "no") score -= 16;
      if (a.passport === "no") score -= 25;
      if (a.immigrationHistory === "refusal") score -= 15;
      if (seriousHistory) score -= 25;
      return clampScore(score, 90);
    }

    case "settlement": {
      if (goal !== "settle") return 0;
      if (a.status === "euss") return 72;
      score = 10;
      if (a.status === "valid") score += 20;
      if (a.ukExperience === "1year") score += 12;
      if (familySponsor) score += 14;
      if (goodEnglish) score += 5;
      if (a.residence === "outside" || a.status === "none") score = Math.min(score, 18);
      if (statusExpired) score = Math.min(score, 15);
      if (seriousHistory) score -= 12;
      return clampScore(score, 78);
    }

    case "protection": {
      if (goal !== "protection" && a.protection !== "yes" && a.protection !== "unsure") return 0;
      score = a.protection === "yes" ? 65 : 35;
      if (a.residence === "uk" || a.status === "valid" || a.status === "expired") score += 10;
      if (a.residence === "outside") score -= 18;
      return clampScore(score, 75);
    }

    default:
      return 0;
  }
}

function evaluateUkRoute(
  id: string,
  a: Answers,
  isEnglish: boolean
): RouteEvaluation {
  const score = getRouteScore(id, a);
  const met: string[] = [];
  const missing: string[] = [];
  const blockers: string[] = [];
  const text = (ru: string, en: string) => (isEnglish ? en : ru);

  if (a.passport === "yes") met.push(text("Действующий паспорт", "Valid passport"));
  else if (a.passport === "no") blockers.push(text("Нет действующего паспорта", "No valid passport"));
  else if (a.passport === "renew") missing.push(text("Паспорт требует продления/замены", "Passport needs renewal"));

  if (a.status === "expired") {
    blockers.push(text("Истёкшая виза / статус в Великобритании", "Expired UK permission / status"));
  }
  if (a.immigrationHistory && !["none", "unknown", ""].includes(a.immigrationHistory)) {
    blockers.push(text("Были отказы или нарушения (обязательно указывать в анкете UKVI)", "Prior refusal or breach (must be disclosed to UKVI)"));
  }

  const goodEnglish = ["good", "fluent", "exempt"].includes(a.english);
  const hasDegree = ["bachelor", "master", "phd"].includes(a.education);
  const strongTalent = ["yes", "research"].includes(a.talent);

  switch (id) {
    case "globaltalent":
      met.push(
        text(
          "Не нужны оффер, спонсор, диплом вуза и тест по английскому для визы",
          "No job offer, sponsor, university degree, or English test required"
        )
      );
      if (strongTalent) {
        met.push(
          text(
            "Есть сильная основа для одобрения (Endorsement) — путь к ILR за 3–5 лет",
            "Strong basis for endorsement — leads to ILR in 3–5 years"
          )
        );
      } else {
        missing.push(
          text(
            "Нужны достижения для endorsement (Tech Nation / Arts Council / Royal Society / UKRI) или премия из списка",
            "Requires endorsement (Tech Nation / Arts Council / Royal Society / UKRI) or eligible prestigious prize"
          )
        );
      }
      missing.push(
        text(
          "Обычно нужны 3 рекомендательных письма и портфолио доказательств влияния (до 10 документов)",
          "Typically requires 3 reference letters and evidence portfolio (up to 10 documents)"
        )
      );
      break;

    case "skilled":
      if (a.jobOffer === "yes" && a.sponsor === "yes") {
        met.push(text("Есть оффер и лицензированный спонсор", "Job offer and licensed sponsor confirmed"));
      } else if (a.jobOffer === "no" || a.sponsor === "no") {
        blockers.push(
          text(
            "Без предложения работы и лицензированного спонсора (CoS) податься на Skilled Worker нельзя",
            "Skilled Worker requires a job offer from a licensed UK sponsor with a Certificate of Sponsorship"
          )
        );
      } else {
        missing.push(text("Нужны оффер от лицензированного работодателя и Certificate of Sponsorship (CoS)", "Licensed sponsor offer and CoS required"));
      }
      if (a.salary === "41700plus") {
        met.push(text("Зарплата от £41 700 соответствует общему порогу", "Salary £41,700+ meets general threshold"));
      } else if (["under25", "25-35"].includes(a.salary)) {
        blockers.push(
          text(
            "Ожидаемая зарплата ниже общего порога £41 700 (проверьте скидки New Entrant / PhD / ставку SOC)",
            "Expected salary is below the £41,700 general threshold (check New Entrant / PhD / going-rate exceptions)"
          )
        );
      } else {
        missing.push(text("Проверьте соответствие зарплаты порогу £41 700 и ставке профессии (going rate)", "Verify salary against £41,700 threshold and occupation going rate"));
      }
      if (goodEnglish) met.push(text("Уровень английского подходит под требование визы", "English level appears sufficient"));
      else if (["none", "basic"].includes(a.english)) blockers.push(text("Нужен подтверждённый английский не ниже B1/B2 (IELTS UKVI)", "Confirmed English test (B1/B2 UKVI) is required"));
      break;

    case "health":
      if (a.jobOffer === "yes" && a.sponsor === "yes") {
        met.push(text("Подходящий спонсор в сфере медицины/ухода; освобождение от сбора IHS", "Eligible sponsor confirmed; exempt from Immigration Health Surcharge"));
      } else {
        blockers.push(text("Нужен оффер от одобренного работодателя NHS / медицины / соц. ухода и CoS", "Requires eligible NHS/healthcare/care sponsor offer and CoS"));
      }
      if (a.occupation === "care") {
        missing.push(text("Для social care действуют жёсткие ограничения на привоз семьи и найм из-за рубежа", "Strict restrictions apply to care workers regarding dependants and overseas hiring"));
      }
      break;

    case "graduate":
      if (a.ukExperience === "graduate") met.push(text("Окончание британского вуза даёт право проверить Graduate visa без спонсора", "UK degree completion enables unsponsored Graduate visa check"));
      if (a.residence === "outside") blockers.push(text("Подача на Graduate visa возможна только находясь внутри Великобритании", "Must apply from inside the UK on valid Student permission"));
      missing.push(text("Не засчитывается напрямую в 5-летний срок для постоянного проживания (ILR)", "Does not count directly towards the 5-year ILR settlement route"));
      break;

    case "hpi":
      if (hasDegree) met.push(text("Есть высшее образование для проверки по списку топ-вузов HPI", "Degree level available to check against GOV.UK HPI list"));
      else blockers.push(text("Для HPI нужен диплом бакалавра+ из списка топ-вузов мира за последние 5 лет", "HPI requires a bachelor's+ from an eligible global university within 5 years"));
      missing.push(text("Нужно подтверждение Ecctis, английский B1+ и средства (£1 270 на 28 дней). Не ведёт напрямую к ILR", "Requires Ecctis check, B1+ English, and £1,270 funds; no direct ILR path"));
      break;

    case "yms":
      if (YMS_35_CITIZENSHIPS.has(a.citizenship) || YMS_30_CITIZENSHIPS.has(a.citizenship)) {
        met.push(text("Гражданство входит в программу Youth Mobility Scheme", "Citizenship participates in Youth Mobility Scheme"));
      } else {
        blockers.push(text("Гражданство не участвует в стандартной программе YMS", "Citizenship not eligible for standard YMS"));
      }
      if (a.funds === "no") blockers.push(text("Нужны сбережения от £2 530 на счёте в течение 28 дней", "Requires £2,530 in savings held for 28 days"));
      else missing.push(text("Временная виза на 2 года (до 3 для AU/NZ/CA); не засчитывается напрямую в 5 лет ILR", "Temporary 2-year visa (up to 3 for AU/NZ/CA); no direct 5-year ILR credit"));
      break;

    case "student":
      if (a.studyOffer === "yes" && a.cas === "yes") met.push(text("Есть зачисление и номер CAS", "Confirmed offer and CAS received"));
      else missing.push(text("Нужны предложение от лицензированного учебного заведения и CAS", "Licensed institution offer and CAS required"));
      if (a.funds === "no") blockers.push(text("Обязательно показать деньги на обучение + проживание (правило 28 дней) или официального спонсора", "Proof of tuition + living funds (28-day rule) or official sponsor is mandatory"));
      else if (["yes", "sponsor"].includes(a.funds)) met.push(text("Отмечены средства или спонсор/стипендия", "Funds or scholarship noted"));
      if (a.education === "bachelor" || a.education === "master") {
        missing.push(text("На большинстве taught Master's нельзя перевозить супругов/детей как иждивенцев", "Most taught Master's students cannot bring dependants"));
      }
      break;

    case "family":
      if (["british", "settled"].includes(a.family)) met.push(text("Спонсор — гражданин UK или обладатель ILR/settled status", "British/settled sponsor identified"));
      else if (a.family === "visa") missing.push(text("Родственник на временной визе — проверяйте правила Dependant visa (не Family visa)", "Relative is on a temporary visa — check Dependant route rules"));
      else if (a.family === "other") blockers.push(text("Дальние родственники почти никогда не подходят под UK Family visa", "Other relatives rarely qualify for UK Family visa"));
      if (!["married", "2plus"].includes(a.relationship)) missing.push(text("Нужен официальный брак/civil partnership либо доказательства устойчивых отношений", "Official marriage/civil partnership or strong durable-relationship proof needed"));
      missing.push(text("Порог дохода спонсора — от £29 000/год (или эквивалент сбережениями) + английский A1", "Sponsor financial rule: £29,000/yr income (or savings) + A1 English"));
      break;

    case "innovator":
      if (a.business === "innovative") met.push(text("Инновационный проект подходит по типу под Innovator Founder", "Innovative project aligns with Innovator Founder"));
      else if (a.business === "invest") blockers.push(text("Пассивные инвестиции не подходят — виза инвестора Tier 1 закрыта", "Passive investment does not qualify — Tier 1 Investor is closed"));
      else missing.push(text("Обычный малый бизнес (без инновационности и масштабируемости) не одобрят", "Ordinary local businesses rarely pass endorsement"));
      missing.push(text("Нужно одобрение (endorsement) аккредитованной организации и английский B2", "Endorsement from an approved body and B2 English required"));
      break;

    case "visitor":
      if (UK_ETA_CITIZENSHIPS.has(a.citizenship)) {
        met.push(text("Для граждан вашей страны обычно достаточно электронного разрешения UK ETA", "Your nationality typically uses UK ETA rather than a full visa"));
      } else {
        missing.push(text("Требуется полноценная виза Standard Visitor до поездки", "Full Standard Visitor visa required before travel"));
      }
      if (a.funds === "no") blockers.push(text("Нужны средства на поездку и доказательство связей с родиной", "Trip funds and home-country ties are required"));
      missing.push(text("Запрещены работа на британскую компанию и фактическое проживание через частые визиты", "Paid UK work and living via frequent visits are prohibited"));
      break;

    case "settlement":
      if (a.status === "euss") met.push(text("Pre-settled / EUSS статус позволяет проверить переход на Settled status", "Pre-settled / EUSS status supports checking Settled status upgrade"));
      else if (a.residence === "outside" || a.status === "none") blockers.push(text("Нельзя получить ILR напрямую из-за границы — сначала нужен квалифицирующий маршрут (3–5 лет)", "Cannot apply for ILR directly from abroad — complete a qualifying route (3–5 yrs) first"));
      missing.push(text("Потребуются Life in the UK Test, английский B1+ и соблюдение лимита отсутствий", "Life in the UK Test, B1+ English and continuous residence limits apply"));
      break;

    case "protection":
      if (a.residence === "outside") blockers.push(text("Подача на убежище в Великобритании возможна только находясь внутри страны", "UK asylum can only be claimed while physically inside the UK"));
      else met.push(text("Нахождение внутри страны соответствует правилу места подачи", "UK presence satisfies filing location requirement"));
      missing.push(text("Необходима индивидуальная юридическая оценка обстоятельств и доказательств", "Individual legal assessment and evidence are required"));
      break;
  }

  let status: RouteStatus = "low";
  if (score >= 65 && blockers.length === 0) status = "strong";
  else if (score >= 35) status = "conditional";
  return { score, status, met, missing, blockers };
}

function getRouteWarning(
  id: string,
  a: Answers,
  isEnglish: boolean
): string | null {
  const warning = (ru: string, en: string) => (isEnglish ? en : ru);
  const warnings: Record<string, [string, string]> = {
    globaltalent: [
      "Не требует оффера, диплома или сбережений на учёбу, но обязательно одобрение (endorsement) или престижная награда.",
      "No job offer, degree, or tuition funds needed, but endorsement or eligible prize is mandatory.",
    ],
    skilled: [
      "Нужны лицензированный работодатель (CoS), английский и зарплата по общему порогу £41 700 (или применимой скидке).",
      "Requires licensed sponsor (CoS), English proof, and meeting £41,700 threshold (or applicable discount).",
    ],
    health: [
      "Освобождена от сбора IHS, но не каждая работа подходит; для social care действуют ограничения по семье.",
      "Exempt from IHS, though strict rules apply to eligible SOC codes and social care dependants.",
    ],
    graduate: [
      "Подача только изнутри UK после окончания подходящего вуза. Не идёт напрямую в зачёт 5 лет на ILR.",
      "Apply inside the UK after qualifying study. Does not count directly towards 5-year ILR.",
    ],
    hpi: [
      "Только выпускники топ-вузов из списка GOV.UK за последние 5 лет. Не ведёт напрямую к ILR.",
      "Only recent (5 yrs) graduates of GOV.UK eligible top universities. No direct ILR path.",
    ],
    yms: [
      "Доступна ограниченному списку стран (AU/NZ/CA/KR до 35 лет, JP до 30) со сбережениями £2 530.",
      "Limited to eligible nationalities (AU/NZ/CA/KR to 35, JP to 30) with £2,530 funds.",
    ],
    student: [
      "Нужны CAS от лицензированного вуза и средства на 28 дней; для taught Master's ограничены иждивенцы.",
      "Requires CAS and 28-day funds proof; dependant rules are restricted for taught Master's.",
    ],
    family: [
      "Порог дохода спонсора — от £29 000/год; при временной визе родственника проверяйте Dependant route.",
      "Sponsor financial threshold is £29,000/yr; temporary visa holders use Dependant rules.",
    ],
    innovator: [
      "Нужно endorsement за инновационность, жизнеспособность и масштабируемость. Tier 1 Investor закрыта.",
      "Endorsement for innovation, viability and scalability required. Tier 1 Investor is closed.",
    ],
    visitor: [
      "Проверьте, нужна ли вам UK ETA или полноценная Standard Visitor visa. Работа запрещена.",
      "Check whether UK ETA or Standard Visitor visa is required. Paid UK work is prohibited.",
    ],
    settlement: [
      "Доступно только после 3–5 лет на квалифицирующем маршруте (или по EUSS) и сдачи Life in the UK Test.",
      "Only after 3–5 yrs on an ILR-eligible route (or EUSS) plus Life in the UK Test.",
    ],
    protection: [
      "Подача только изнутри UK. Анкета не оценивает обоснованность заявления на убежище.",
      "Claim must be made inside the UK. Questionnaire does not assess claim merits.",
    ],
  };
  const pair = warnings[id];
  return pair ? warning(pair[0], pair[1]) : null;
}

export const ukQuizConfig: CountryQuizConfig = {
  id: "uk",
  flagCode: "GB",
  countryNameEn: "United Kingdom",
  questions,
  routes: ROUTES,
  copy: { ru: tRu, en: tEn },
  getRouteScore,
  evaluateRoute: evaluateUkRoute,
  getRouteWarning,
  officialLinks: {
    noticeUrl: "https://www.gov.uk/browse/visas-immigration",
    visit: {
      url: "https://www.gov.uk/check-uk-visa",
      labelEn: "Check official entry requirements",
      labelRu: "Проверить официальные требования для въезда",
    },
    history: {
      url: "https://www.gov.uk/government/organisations/uk-visas-and-immigration",
      labelEn: "Official UKVI information",
      labelRu: "Официальная информация UKVI",
    },
    expired: {
      url: "https://www.gov.uk/visa-expired",
      labelEn: "Check official status information",
      labelRu: "Проверить официальную информацию о статусе",
    },
    protection: {
      url: "https://www.gov.uk/claim-asylum",
      labelEn: "Official asylum information",
      labelRu: "Официальная информация об убежище",
    },
  },
  conditions: {
    hasExpiredStatus: (answers) => answers.status === "expired",
  },
};