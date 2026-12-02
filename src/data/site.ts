// Content of the homepage. Every fact comes from veon/client.json (company.*, facts C-001…C-014);
// school claims are marked «за даними школи» where they are shown. Prices: base price and «від» only, no promotions.

export const NOTE = "Розділ у розробці";

export const contacts = {
  phone: { label: "+380 (67) 333-91-87", href: "tel:+380673339187" },
  otherPhones: [
    { label: "+380 (99) 333-91-87", href: "tel:+380993339187" },
    { label: "+380 (67) 260-79-38", href: "tel:+380672607938" },
    { label: "+380 (50) 376-12-01", href: "tel:+380503761201" },
  ],
  telegram: "https://t.me/optima_help_bot",
  viber: "viber://chat?number=380671779195",
  messenger: "https://m.me/educationalcenteroptima",
  email: "info@optima.school",
  hours: "пн–пт, 10:00–18:00 за Києвом",
  kyiv: "пров. Тбіліський, 4/10, оф. 117-А, Київ, 04116",
  warsaw: {
    name: "Optima High School",
    address: "02-366 Warszawa, ul. Bitwy Warszawskiej 1920 r. 7",
    phone: { label: "+48 579 777 111", href: "tel:+48579777111" },
    email: "office@optimahighschool.pl",
  },
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/optima.school/" },
    { name: "Facebook", href: "https://www.facebook.com/educationalcenteroptima" },
    { name: "YouTube", href: "https://www.youtube.com/channel/UCnk2jn7wY1htA0_8OIq_6Yw" },
    { name: "TikTok", href: "https://www.tiktok.com/@optima.school" },
  ],
} as const;

export const nav = [
  { href: "#formats", label: "Формати і ціни" },
  { href: "#abroad", label: "За кордоном" },
  { href: "#nmt", label: "НМТ і курси" },
  { href: "#documents", label: "Документи" },
  { href: "#contacts", label: "Контакти" },
] as const;

export const futurePages = [
  "Вступ",
  "Вартість і оплата",
  "Усі курси",
  "Міжнародні програми",
  "Про школу",
  "Додаткові пакети",
  "Благодійні програми",
  "Батькам",
] as const;

export interface Band { from: number; to: number; price?: string; dashed?: boolean; }
export interface Format {
  id: string;
  name: string;
  who: string;
  bands: Band[];
  offScale?: string;
  price: string;
  priceNote: string;
  ask: string;
}

export const formats: Format[] = [
  {
    id: "uchen",
    name: "Учень",
    who: "Дистанційне навчання з документами державного зразка: «Учень + онлайни» для 1–4 класу, «Учень стандарт» для 5–11.",
    bands: [{ from: 1, to: 11 }],
    price: "5 500 грн/міс",
    priceNote: "Повна ціна на 2026/2027 рік; актуальні знижки — у консультанта.",
    ask: "Учень стандарт",
  },
  {
    id: "smart",
    name: "Учень SMART",
    who: "Формат для будь-якого класу з 1 по 11; ціна залежить від умов навчання.",
    bands: [{ from: 1, to: 11 }],
    price: "4 700 грн/міс",
    priceNote: "Повна ціна на 2026/2027 рік; актуальні знижки — у консультанта.",
    ask: "Учень SMART",
  },
  {
    id: "online",
    name: "Онлайн-клас",
    who: "Окремі варіанти для 1–4 і 5–11 класу, від Стандарту до PREMIUM Super+.",
    bands: [
      { from: 1, to: 4, price: "від 3 600 грн/міс" },
      { from: 5, to: 11, price: "від 6 000 грн/міс" },
    ],
    price: "від 3 600 грн/міс",
    priceNote: "1–4 клас — від 3 600 грн/міс, 5–11 клас — від 6 000 грн/міс.",
    ask: "Онлайн-клас",
  },
  {
    id: "extern",
    name: "Екстерн і СуперЕкстерн",
    who: "Від варіанту без доступу до матеріалів до повного оцінювання.",
    bands: [{ from: 1, to: 11 }],
    price: "Ціну підбирає консультант",
    priceNote: "Залежить від класу й обсягу перевірки; 9 і 11 клас — +3 000 грн за оформлення документів.",
    ask: "Екстерн",
  },
  {
    id: "listener",
    name: "Слухач і Слухач Recovery",
    who: "Окремі предмети: від одного без оцінювання до повного курсу з оцінюванням.",
    bands: [{ from: 1, to: 11, dashed: true }],
    price: "від 340 грн/міс",
    priceNote: "За предмет, повна ціна. Recovery — 3 600 грн за 3 місяці. Клас уточнює консультант.",
    ask: "Слухач",
  },
];

export const cambridge = {
  name: "Cambridge IGCSE і A Level",
  who: "Міжнародна програма поза шкалою класів: рівень визначає співбесіда. Статус Cambridge International School — за даними школи.",
  price: "від 400 €/рік",
  priceNote: "За предмет з онлайн-консультаціями. A Level — вартість уточнює консультант.",
};

export const groups = [
  { id: "primary", label: "Початкова", from: 1, to: 4 },
  { id: "middle", label: "Середня", from: 5, to: 9 },
  { id: "senior", label: "Старша", from: 10, to: 11 },
] as const;
