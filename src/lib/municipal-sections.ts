export type Language = "mr" | "en";
export type RecordType = "directory" | "people" | "service" | "event" | "gallery" | "finance" | "notice" | "project" | "village" | "feedback" | "payment";

export type MunicipalSection = {
  slug: string;
  mr: string;
  en: string;
  type: RecordType;
};

export const municipalSections = [
  { slug: "ideal-dashboard", mr: "आदर्श तक्ता", en: "Village dashboard", type: "village" },
  { slug: "certificates", mr: "दाखले", en: "Certificates", type: "service" },
  { slug: "tax", mr: "घरपट्टी व पाणीपट्टी", en: "Property and water tax", type: "payment" },
  { slug: "health-centres", mr: "आरोग्य केंद्र", en: "Health centres", type: "directory" },
  { slug: "anganwadis", mr: "अंगणवाडी", en: "Anganwadis", type: "directory" },
  { slug: "veterinary-clinics", mr: "पशु दवाखाने", en: "Veterinary clinics", type: "directory" },
  { slug: "notices", mr: "सूचना", en: "Notices", type: "notice" },
  { slug: "self-help-groups", mr: "बचतगट", en: "Self-help groups", type: "directory" },
  { slug: "banks", mr: "बँक", en: "Banks", type: "directory" },
  { slug: "bhajan-groups", mr: "भजनी मंडळ", en: "Bhajan groups", type: "directory" },
  { slug: "administration", mr: "ग्रामपंचायत कार्यकारी मंडळ", en: "Panchayat executive committee", type: "people" },
  { slug: "accounts", mr: "जमा-खर्च", en: "Receipts and expenditure", type: "finance" },
  { slug: "colleges", mr: "कॉलेज", en: "Colleges", type: "directory" },
  { slug: "development", mr: "विकास कामे", en: "Development works", type: "project" },
  { slug: "e-service-centres", mr: "ई-सेवा केंद्र", en: "E-service centres", type: "directory" },
  { slug: "events", mr: "कार्यक्रम", en: "Events", type: "event" },
  { slug: "feedback", mr: "आपला अभिप्राय", en: "Your feedback", type: "feedback" },
  { slug: "fire-services", mr: "अग्निशमन दल", en: "Fire services", type: "directory" },
  { slug: "gallery", mr: "गॅलरी", en: "Gallery", type: "gallery" },
  { slug: "waste-collection", mr: "घंटागाडी", en: "Waste collection vehicles", type: "directory" },
  { slug: "gas-agencies", mr: "गॅस एजन्सी", en: "Gas agencies", type: "directory" },
  { slug: "about", mr: "ग्रामपंचायत माहिती", en: "Panchayat information", type: "directory" },
  { slug: "gyms", mr: "व्यायामशाळा", en: "Gyms", type: "directory" },
  { slug: "hospitals", mr: "हॉस्पिटल", en: "Hospitals", type: "directory" },
  { slug: "staff", mr: "कर्मचारी", en: "Staff", type: "people" },
  { slug: "libraries", mr: "वाचनालय", en: "Libraries", type: "directory" },
  { slug: "tourism", mr: "पर्यटन स्थळे", en: "Tourist places", type: "directory" },
  { slug: "womens-groups", mr: "महिला मंडळ", en: "Women’s groups", type: "directory" },
  { slug: "community-halls", mr: "मंगल कार्यालय", en: "Community halls", type: "directory" },
  { slug: "meetings", mr: "सभा", en: "Meetings", type: "event" },
  { slug: "electricity", mr: "महावितरण", en: "Electricity services", type: "directory" },
  { slug: "police-stations", mr: "पोलीस स्टेशन", en: "Police stations", type: "directory" },
  { slug: "post-offices", mr: "पोस्ट ऑफिस", en: "Post offices", type: "directory" },
  { slug: "ration-shops", mr: "स्वस्त धान्य दुकान", en: "Fair price shops", type: "directory" },
  { slug: "right-to-information", mr: "माहिती अधिकार", en: "Right to Information", type: "service" },
  { slug: "schools", mr: "शाळा", en: "Schools", type: "directory" },
  { slug: "cremation-grounds", mr: "स्मशानभूमी", en: "Cremation grounds", type: "directory" },
  { slug: "societies", mr: "सोसायटी", en: "Cooperative societies", type: "directory" },
  { slug: "youth-groups", mr: "तरुण मंडळ", en: "Youth groups", type: "directory" },
  { slug: "telephone-offices", mr: "टेलिफोन ऑफिस", en: "Telephone offices", type: "directory" },
] as const satisfies readonly MunicipalSection[];

export function getMunicipalSection(slug: string): MunicipalSection | undefined {
  return municipalSections.find((section) => section.slug === slug);
}
