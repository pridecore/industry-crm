// CRM-продукти на одному движку (Crm.tsx). Кожен — свій бренд, ніша, стиль і демо-дані (усі люди й компанії вигадані).
// Щоб додати новий продукт: ще один запис у PRODUCTS — сторінка /work/<id> зʼявиться сама.
import type { ThemeId } from "./themes";

export type Lead = {
  id: string;
  name: string;
  company: string;
  need: string;
  source: string; // ключ із sources
  budget: number; // $
  manager: string; // ключ із managers
  stage: string; // ключ із stages
  ago: string;
  late?: boolean; // ніхто не відповів вчасно
  notes?: string[];
};

type Copy = {
  tagline: string; // підпис під брендом
  leads: string; // назва розділу з дошкою
  item: string; // «заявка», «запит»
  stages: Record<string, string>;
  sources: Record<string, string>;
  managers: Record<string, string>;
  stats: [string, string, string, string]; // нові, у роботі, прострочені, виграно
  late: string;
  company: string; // підпис поля «компанія»
  need: string; // підпис поля «що потрібно»
  leadsData: Omit<Lead, "id">[];
};

export type Product = {
  id: string;
  theme: ThemeId;
  brand: string;
  mark: string; // 1–2 літери в логотипі
  accent?: [string, string]; // свій колір бренду (інакше — колір стилю) і колір тексту на ньому
  stages: string[]; // останній — «виграні»
  copy: { uk: Copy; en: Copy };
};

export const PRODUCTS: Product[] = [
  {
    id: "agency-crm",
    theme: "graphite",
    brand: "Nord Studio",
    mark: "N",
    stages: ["new", "contact", "proposal", "won"],
    copy: {
      uk: {
        tagline: "CRM агенції",
        leads: "Заявки",
        item: "Заявка",
        stages: { new: "Нові", contact: "Звʼязались", proposal: "Пропозиція", won: "Виграні" },
        sources: { facebook: "Facebook", instagram: "Instagram", site: "Сайт", telegram: "Telegram" },
        managers: { ip: "Ірина П.", ok: "Олег К.", dm: "Дмитро М." },
        stats: ["Нові", "У роботі", "Чекають понад 15 хв", "Виграно"],
        late: "15 хв без відповіді",
        company: "Компанія",
        need: "Що потрібно",
        leadsData: [
          { name: "Олена Коваль", company: "Florista", need: "Лендінг під рекламу", source: "facebook", budget: 1200, manager: "ip", stage: "new", ago: "2 хв" },
          { name: "Максим Руденко", company: "AutoPro", need: "Інтернет-магазин", source: "site", budget: 4800, manager: "", stage: "new", ago: "17 хв", late: true },
          { name: "Ірина Бойко", company: "Yoga Space", need: "Бот запису", source: "instagram", budget: 900, manager: "ok", stage: "new", ago: "34 хв" },
          { name: "Андрій Савчук", company: "Dental Line", need: "Редизайн сайту", source: "telegram", budget: 3500, manager: "ip", stage: "contact", ago: "1 год", notes: ["Хоче запуск до березня"] },
          { name: "Софія Мельник", company: "Kava Bar", need: "CRM для замовлень", source: "facebook", budget: 6000, manager: "ok", stage: "contact", ago: "3 год" },
          { name: "Тарас Гнатюк", company: "Build Group", need: "Корпоративний сайт", source: "site", budget: 7500, manager: "dm", stage: "proposal", ago: "вчора" },
          { name: "Марта Лисенко", company: "Beauty Lab", need: "Автоматизація заявок", source: "instagram", budget: 2400, manager: "ip", stage: "proposal", ago: "вчора" },
          { name: "Віктор Шевчук", company: "FitHub", need: "Платформа абонементів", source: "site", budget: 9800, manager: "dm", stage: "won", ago: "2 дні" },
          { name: "Наталія Ткач", company: "EduKids", need: "Лендінг курсу", source: "facebook", budget: 1500, manager: "ok", stage: "won", ago: "3 дні" },
        ],
      },
      en: {
        tagline: "Agency CRM",
        leads: "Leads",
        item: "Lead",
        stages: { new: "New", contact: "Contacted", proposal: "Proposal", won: "Won" },
        sources: { facebook: "Facebook", instagram: "Instagram", site: "Website", telegram: "Telegram" },
        managers: { ip: "Iryna P.", ok: "Oleh K.", dm: "Dmytro M." },
        stats: ["New", "In progress", "Waiting over 15 min", "Won"],
        late: "15 min, no reply",
        company: "Company",
        need: "Request",
        leadsData: [
          { name: "Olena Koval", company: "Florista", need: "Ad landing page", source: "facebook", budget: 1200, manager: "ip", stage: "new", ago: "2 min" },
          { name: "Maksym Rudenko", company: "AutoPro", need: "Online store", source: "site", budget: 4800, manager: "", stage: "new", ago: "17 min", late: true },
          { name: "Iryna Boiko", company: "Yoga Space", need: "Booking bot", source: "instagram", budget: 900, manager: "ok", stage: "new", ago: "34 min" },
          { name: "Andrii Savchuk", company: "Dental Line", need: "Website redesign", source: "telegram", budget: 3500, manager: "ip", stage: "contact", ago: "1 h", notes: ["Wants launch by March"] },
          { name: "Sofiia Melnyk", company: "Kava Bar", need: "Order CRM", source: "facebook", budget: 6000, manager: "ok", stage: "contact", ago: "3 h" },
          { name: "Taras Hnatiuk", company: "Build Group", need: "Corporate website", source: "site", budget: 7500, manager: "dm", stage: "proposal", ago: "yesterday" },
          { name: "Marta Lysenko", company: "Beauty Lab", need: "Lead automation", source: "instagram", budget: 2400, manager: "ip", stage: "proposal", ago: "yesterday" },
          { name: "Viktor Shevchuk", company: "FitHub", need: "Membership platform", source: "site", budget: 9800, manager: "dm", stage: "won", ago: "2 days" },
          { name: "Nataliia Tkach", company: "EduKids", need: "Course landing", source: "facebook", budget: 1500, manager: "ok", stage: "won", ago: "3 days" },
        ],
      },
    },
  },
  {
    id: "realty-crm",
    theme: "light",
    brand: "Kvadrat",
    mark: "K",
    stages: ["request", "selection", "viewing", "deal"],
    copy: {
      uk: {
        tagline: "Агентство нерухомості",
        leads: "Запити",
        item: "Запит",
        stages: { request: "Нові запити", selection: "Підбір", viewing: "Покази", deal: "Угоди" },
        sources: { site: "Сайт", instagram: "Instagram", call: "Дзвінок", referral: "Рекомендація" },
        managers: { an: "Анна Н.", rb: "Роман Б.", ls: "Леся С." },
        stats: ["Нові запити", "У роботі", "Без дзвінка понад годину", "Сума угод"],
        late: "Година без дзвінка",
        company: "Район",
        need: "Що шукає",
        leadsData: [
          { name: "Євген Литвин", company: "Поділ", need: "2-кімн., новобудова", source: "site", budget: 98000, manager: "an", stage: "request", ago: "5 хв" },
          { name: "Оксана Гребенюк", company: "Печерськ", need: "Оренда 1-кімн.", source: "instagram", budget: 900, manager: "", stage: "request", ago: "1 год", late: true },
          { name: "Сергій Мороз", company: "Осокорки", need: "3-кімн. для родини", source: "call", budget: 115000, manager: "rb", stage: "request", ago: "2 год" },
          { name: "Діана Ковальчук", company: "Голосіїв", need: "Квартира під інвестицію", source: "referral", budget: 72000, manager: "ls", stage: "selection", ago: "вчора", notes: ["Тільки з ремонтом"] },
          { name: "Богдан Кравець", company: "Оболонь", need: "Комерційне приміщення", source: "site", budget: 160000, manager: "rb", stage: "selection", ago: "вчора" },
          { name: "Юлія Савенко", company: "Ірпінь", need: "Будинок 120 м²", source: "instagram", budget: 135000, manager: "an", stage: "viewing", ago: "2 дні" },
          { name: "Артем Олійник", company: "Лівобережна", need: "2-кімн., вторинка", source: "call", budget: 84000, manager: "ls", stage: "viewing", ago: "3 дні" },
          { name: "Ганна Захарченко", company: "Липки Демо", need: "Пентхаус", source: "referral", budget: 420000, manager: "an", stage: "deal", ago: "тиждень" },
        ],
      },
      en: {
        tagline: "Real estate agency",
        leads: "Requests",
        item: "Request",
        stages: { request: "New requests", selection: "Selection", viewing: "Viewings", deal: "Deals" },
        sources: { site: "Website", instagram: "Instagram", call: "Phone call", referral: "Referral" },
        managers: { an: "Anna N.", rb: "Roman B.", ls: "Lesia S." },
        stats: ["New requests", "In progress", "No call for over an hour", "Deals total"],
        late: "1 h, no call",
        company: "District",
        need: "Looking for",
        leadsData: [
          { name: "Yevhen Lytvyn", company: "Podil", need: "2-bed, new build", source: "site", budget: 98000, manager: "an", stage: "request", ago: "5 min" },
          { name: "Oksana Hrebeniuk", company: "Pechersk", need: "1-bed rental", source: "instagram", budget: 900, manager: "", stage: "request", ago: "1 h", late: true },
          { name: "Serhii Moroz", company: "Osokorky", need: "3-bed for a family", source: "call", budget: 115000, manager: "rb", stage: "request", ago: "2 h" },
          { name: "Diana Kovalchuk", company: "Holosiiv", need: "Investment flat", source: "referral", budget: 72000, manager: "ls", stage: "selection", ago: "yesterday", notes: ["Renovated only"] },
          { name: "Bohdan Kravets", company: "Obolon", need: "Commercial space", source: "site", budget: 160000, manager: "rb", stage: "selection", ago: "yesterday" },
          { name: "Yuliia Savenko", company: "Irpin", need: "House, 120 m²", source: "instagram", budget: 135000, manager: "an", stage: "viewing", ago: "2 days" },
          { name: "Artem Oliinyk", company: "Livoberezhna", need: "2-bed, resale", source: "call", budget: 84000, manager: "ls", stage: "viewing", ago: "3 days" },
          { name: "Hanna Zakharchenko", company: "Lypky Demo", need: "Penthouse", source: "referral", budget: 420000, manager: "an", stage: "deal", ago: "a week" },
        ],
      },
    },
  },
  {
    id: "fitness-crm",
    theme: "lime",
    brand: "Pulse",
    mark: "P",
    stages: ["lead", "trial", "offer", "member"],
    copy: {
      uk: {
        tagline: "Фітнес-клуб",
        leads: "Ліди",
        item: "Лід",
        stages: { lead: "Нові ліди", trial: "Пробне тренування", offer: "Пропозиція", member: "Абонемент" },
        sources: { instagram: "Instagram", site: "Сайт", walkin: "Прийшов сам", referral: "Від друга" },
        managers: { vk: "Влад К.", mr: "Марина Р.", ts: "Тетяна С." },
        stats: ["Нові ліди", "Пробні й пропозиції", "Без дзвінка понад 30 хв", "Сума абонементів"],
        late: "30 хв без дзвінка",
        company: "Мета",
        need: "Що цікавить",
        leadsData: [
          { name: "Дарина Гуменюк", company: "Схуднути", need: "Персональні тренування", source: "instagram", budget: 480, manager: "mr", stage: "lead", ago: "4 хв" },
          { name: "Ігор Вакуленко", company: "Набрати масу", need: "Тренажерний зал", source: "site", budget: 360, manager: "", stage: "lead", ago: "42 хв", late: true },
          { name: "Аліна Петренко", company: "Розтяжка", need: "Йога й пілатес", source: "referral", budget: 300, manager: "ts", stage: "lead", ago: "1 год" },
          { name: "Роман Демченко", company: "Форма", need: "Кросфіт", source: "walkin", budget: 420, manager: "vk", stage: "trial", ago: "сьогодні", notes: ["Пробне в четвер о 19:00"] },
          { name: "Катерина Бондар", company: "Після пологів", need: "Групові заняття", source: "instagram", budget: 330, manager: "mr", stage: "trial", ago: "вчора" },
          { name: "Олександр Ющенко", company: "Витривалість", need: "Басейн + зал", source: "site", budget: 690, manager: "vk", stage: "offer", ago: "вчора" },
          { name: "Вероніка Сидоренко", company: "Здоровʼя спини", need: "Реабілітація", source: "referral", budget: 540, manager: "ts", stage: "member", ago: "2 дні" },
          { name: "Павло Кузьменко", company: "Форма", need: "Річний абонемент", source: "walkin", budget: 960, manager: "vk", stage: "member", ago: "3 дні" },
        ],
      },
      en: {
        tagline: "Fitness club",
        leads: "Leads",
        item: "Lead",
        stages: { lead: "New leads", trial: "Trial session", offer: "Offer", member: "Membership" },
        sources: { instagram: "Instagram", site: "Website", walkin: "Walk-in", referral: "Friend referral" },
        managers: { vk: "Vlad K.", mr: "Maryna R.", ts: "Tetiana S." },
        stats: ["New leads", "Trials and offers", "No call for over 30 min", "Membership revenue"],
        late: "30 min, no call",
        company: "Goal",
        need: "Interested in",
        leadsData: [
          { name: "Daryna Humeniuk", company: "Lose weight", need: "Personal training", source: "instagram", budget: 480, manager: "mr", stage: "lead", ago: "4 min" },
          { name: "Ihor Vakulenko", company: "Build muscle", need: "Gym", source: "site", budget: 360, manager: "", stage: "lead", ago: "42 min", late: true },
          { name: "Alina Petrenko", company: "Flexibility", need: "Yoga and pilates", source: "referral", budget: 300, manager: "ts", stage: "lead", ago: "1 h" },
          { name: "Roman Demchenko", company: "Shape", need: "CrossFit", source: "walkin", budget: 420, manager: "vk", stage: "trial", ago: "today", notes: ["Trial on Thursday at 7 pm"] },
          { name: "Kateryna Bondar", company: "Postpartum", need: "Group classes", source: "instagram", budget: 330, manager: "mr", stage: "trial", ago: "yesterday" },
          { name: "Oleksandr Yushchenko", company: "Endurance", need: "Pool + gym", source: "site", budget: 690, manager: "vk", stage: "offer", ago: "yesterday" },
          { name: "Veronika Sydorenko", company: "Back health", need: "Rehabilitation", source: "referral", budget: 540, manager: "ts", stage: "member", ago: "2 days" },
          { name: "Pavlo Kuzmenko", company: "Shape", need: "Annual membership", source: "walkin", budget: 960, manager: "vk", stage: "member", ago: "3 days" },
        ],
      },
    },
  },
  {
    id: "dental-crm",
    theme: "light",
    brand: "Smile Point",
    mark: "S",
    accent: ["#0d7f73", "#ffffff"],
    stages: ["new", "consult", "plan", "treatment"],
    copy: {
      uk: {
        tagline: "Стоматологічна клініка",
        leads: "Пацієнти",
        item: "Пацієнт",
        stages: { new: "Нові звернення", consult: "Консультація", plan: "План лікування", treatment: "Лікування" },
        sources: { site: "Сайт", google: "Google Maps", call: "Дзвінок", instagram: "Instagram" },
        managers: { ho: "Д-р Олійник", kv: "Д-р Василенко", adm: "Адміністратор" },
        stats: ["Нові звернення", "Консультації й плани", "Не передзвонили понад 2 год", "Сума лікування"],
        late: "2 год без дзвінка",
        company: "Вік",
        need: "Звернення",
        leadsData: [
          { name: "Людмила Харченко", company: "42 роки", need: "Імплант, жувальний зуб", source: "google", budget: 1100, manager: "adm", stage: "new", ago: "10 хв" },
          { name: "Остап Мельничук", company: "29 років", need: "Чистка й відбілювання", source: "instagram", budget: 180, manager: "", stage: "new", ago: "3 год", late: true },
          { name: "Зоряна Іваненко", company: "35 років", need: "Біль, гострий стан", source: "call", budget: 90, manager: "ho", stage: "new", ago: "25 хв" },
          { name: "Михайло Гриценко", company: "51 рік", need: "Протезування", source: "site", budget: 2400, manager: "kv", stage: "consult", ago: "вчора" },
          { name: "Інна Семенюк", company: "17 років", need: "Брекети", source: "instagram", budget: 1800, manager: "ho", stage: "plan", ago: "2 дні", notes: ["Батьки просять розстрочку"] },
          { name: "Георгій Рибак", company: "60 років", need: "Імпланти, 4 шт", source: "google", budget: 4600, manager: "kv", stage: "plan", ago: "3 дні" },
          { name: "Світлана Мартинюк", company: "38 років", need: "Лікування каналів", source: "call", budget: 320, manager: "ho", stage: "treatment", ago: "тиждень" },
        ],
      },
      en: {
        tagline: "Dental clinic",
        leads: "Patients",
        item: "Patient",
        stages: { new: "New inquiries", consult: "Consultation", plan: "Treatment plan", treatment: "In treatment" },
        sources: { site: "Website", google: "Google Maps", call: "Phone call", instagram: "Instagram" },
        managers: { ho: "Dr Oliinyk", kv: "Dr Vasylenko", adm: "Front desk" },
        stats: ["New inquiries", "Consults and plans", "Not called back in 2 h", "In treatment, total"],
        late: "2 h, no call",
        company: "Age",
        need: "Inquiry",
        leadsData: [
          { name: "Liudmyla Kharchenko", company: "42", need: "Implant, molar", source: "google", budget: 1100, manager: "adm", stage: "new", ago: "10 min" },
          { name: "Ostap Melnychuk", company: "29", need: "Cleaning and whitening", source: "instagram", budget: 180, manager: "", stage: "new", ago: "3 h", late: true },
          { name: "Zoriana Ivanenko", company: "35", need: "Acute pain", source: "call", budget: 90, manager: "ho", stage: "new", ago: "25 min" },
          { name: "Mykhailo Hrytsenko", company: "51", need: "Dentures", source: "site", budget: 2400, manager: "kv", stage: "consult", ago: "yesterday" },
          { name: "Inna Semeniuk", company: "17", need: "Braces", source: "instagram", budget: 1800, manager: "ho", stage: "plan", ago: "2 days", notes: ["Parents ask for instalments"] },
          { name: "Heorhii Rybak", company: "60", need: "4 implants", source: "google", budget: 4600, manager: "kv", stage: "plan", ago: "3 days" },
          { name: "Svitlana Martyniuk", company: "38", need: "Root canal", source: "call", budget: 320, manager: "ho", stage: "treatment", ago: "a week" },
        ],
      },
    },
  },
  {
    id: "autoservice-crm",
    theme: "graphite",
    brand: "Torque",
    mark: "T",
    accent: ["#ff7a1a", "#111111"],
    stages: ["booking", "diagnostics", "repair", "done"],
    copy: {
      uk: {
        tagline: "Автосервіс",
        leads: "Замовлення",
        item: "Замовлення",
        stages: { booking: "Записи", diagnostics: "Діагностика", repair: "У ремонті", done: "Видано" },
        sources: { site: "Сайт", call: "Дзвінок", telegram: "Telegram", repeat: "Повторний клієнт" },
        managers: { bm: "Богдан М.", sk: "Сергій К.", yu: "Юрій Л." },
        stats: ["Нові записи", "У роботі", "Чекають запчастини", "Видано на суму"],
        late: "Чекає запчастину",
        company: "Авто",
        need: "Роботи",
        leadsData: [
          { name: "Віталій Остапчук", company: "Toyota Camry 2018", need: "ТО, заміна масла", source: "site", budget: 140, manager: "bm", stage: "booking", ago: "15 хв" },
          { name: "Олена Сорока", company: "VW Golf 2015", need: "Стук у підвісці", source: "call", budget: 260, manager: "sk", stage: "booking", ago: "1 год" },
          { name: "Денис Пономаренко", company: "BMW X5 2017", need: "Помилка двигуна", source: "telegram", budget: 90, manager: "yu", stage: "diagnostics", ago: "сьогодні" },
          { name: "Руслан Ігнатенко", company: "Skoda Octavia 2019", need: "Гальма по колу", source: "repeat", budget: 320, manager: "bm", stage: "repair", ago: "вчора" },
          { name: "Леонід Кравчук", company: "Mazda 6 2016", need: "Ремонт коробки", source: "site", budget: 1450, manager: "sk", stage: "repair", ago: "2 дні", late: true, notes: ["Деталь з Польщі, четвер"] },
          { name: "Аліна Шевченко", company: "Kia Sportage 2020", need: "Розвал-сходження", source: "repeat", budget: 60, manager: "yu", stage: "done", ago: "вчора" },
          { name: "Максим Литвиненко", company: "Ford Focus 2014", need: "Зчеплення", source: "call", budget: 540, manager: "bm", stage: "done", ago: "3 дні" },
        ],
      },
      en: {
        tagline: "Car service",
        leads: "Orders",
        item: "Order",
        stages: { booking: "Bookings", diagnostics: "Diagnostics", repair: "In repair", done: "Handed over" },
        sources: { site: "Website", call: "Phone call", telegram: "Telegram", repeat: "Returning client" },
        managers: { bm: "Bohdan M.", sk: "Serhii K.", yu: "Yurii L." },
        stats: ["New bookings", "In progress", "Waiting for parts", "Handed over, total"],
        late: "Waiting for a part",
        company: "Car",
        need: "Work",
        leadsData: [
          { name: "Vitalii Ostapchuk", company: "Toyota Camry 2018", need: "Service, oil change", source: "site", budget: 140, manager: "bm", stage: "booking", ago: "15 min" },
          { name: "Olena Soroka", company: "VW Golf 2015", need: "Suspension knock", source: "call", budget: 260, manager: "sk", stage: "booking", ago: "1 h" },
          { name: "Denys Ponomarenko", company: "BMW X5 2017", need: "Engine error", source: "telegram", budget: 90, manager: "yu", stage: "diagnostics", ago: "today" },
          { name: "Ruslan Ihnatenko", company: "Skoda Octavia 2019", need: "Brakes, all wheels", source: "repeat", budget: 320, manager: "bm", stage: "repair", ago: "yesterday" },
          { name: "Leonid Kravchuk", company: "Mazda 6 2016", need: "Gearbox repair", source: "site", budget: 1450, manager: "sk", stage: "repair", ago: "2 days", late: true, notes: ["Part from Poland, Thursday"] },
          { name: "Alina Shevchenko", company: "Kia Sportage 2020", need: "Wheel alignment", source: "repeat", budget: 60, manager: "yu", stage: "done", ago: "yesterday" },
          { name: "Maksym Lytvynenko", company: "Ford Focus 2014", need: "Clutch", source: "call", budget: 540, manager: "bm", stage: "done", ago: "3 days" },
        ],
      },
    },
  },
];

// Окремі демо (не CRM) з (demo)/work/[product]/Demos.tsx. Тут, а не в Demos.tsx: обʼєкт з "use client"-файлу
// на сервері - лише посилання, а список потрібен сторінці й proxy.
export const DEMO_IDS = new Set(["osnova", "budmaister", "kvartal", "drive", "flot", "avtopark", "pai", "pole", "vrozhai", "shliakh", "vektor", "dnipro-cargo", "freshka", "klimat", "svizho", "hata", "liniya"]);

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
