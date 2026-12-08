import type { MunicipalEntry } from "./municipal-content";
import type { MunicipalSection } from "./municipal-sections";
import type { VillageDashboardData } from "./village-dashboard";
import hills from "../assets/malshiras-story/01-malshiras-hills-720.webp";

export const demoVillage: VillageDashboardData = {
  profile: { area: 35, population: 3600, income: 3300000, properties: 1400, rainfall: 320, cropsMr: "बाजरी, ज्वारी, गहू, कांदा, ऊस", cropsEn: "Pearl millet, sorghum, wheat, onions and sugarcane" },
  scores: [16, 7, 16, 2, 16, 17, 5, 5],
  works: [{ value: 384, target: 384 }, { value: 55, target: 80 }, { value: 712, target: 712 }, { value: 612, target: null }, { value: 1308, target: 1280 }],
};

const examples: Record<string, [string, string, string, string]> = {
  certificates: ["रहिवासी दाखला", "Residence certificate", "ओळखपत्र आणि पत्त्याचा पुरावा घेऊन कार्यालयात या.", "Bring proof of identity and address to the office."],
  "health-centres": ["गाव आरोग्य केंद्र", "Village health centre", "सामान्य तपासणी सोमवार ते शनिवार, सकाळी ९ ते दुपारी १.", "General check-ups, Monday to Saturday, 9 am to 1 pm."],
  anganwadis: ["अंगणवाडी क्रमांक १", "Anganwadi No. 1", "बालकांसाठी पूर्वप्राथमिक शिक्षण व पोषण आहार.", "Preschool activities and nutrition for children."],
  "veterinary-clinics": ["पशू आरोग्य केंद्र", "Animal health centre", "जनावरांची तपासणी व लसीकरण दर बुधवारी.", "Animal check-ups and vaccinations on Wednesdays."],
  notices: ["ग्रामसभा सूचना", "Village meeting notice", "ग्रामपंचायत सभागृहात सकाळी ११ वाजता ग्रामसभा होईल.", "Village meeting at 11 am in the Panchayat hall."],
  "self-help-groups": ["सखी बचतगट", "Sakhi self-help group", "दर महिन्याच्या पहिल्या सोमवारी बैठक.", "Meets on the first Monday of every month."],
  banks: ["ग्राम सहकारी बँक", "Village cooperative bank", "ठेवी, पैसे काढणे आणि पासबुक सेवा.", "Deposits, withdrawals and passbook services."],
  "bhajan-groups": ["हरिपाठ भजनी मंडळ", "Haripath bhajan group", "शनिवारी संध्याकाळी ६ वाजता भजन.", "Devotional singing on Saturdays at 6 pm."],
  colleges: ["ग्राम विकास महाविद्यालय", "Village development college", "कला आणि वाणिज्य अभ्यासक्रमांची माहिती.", "Information on arts and commerce courses."],
  development: ["गावातील रस्ता दुरुस्ती", "Village road repairs", "मुख्य चौक ते शाळा या मार्गाची दुरुस्ती सुरू आहे.", "Repairs are underway between the main square and the school."],
  "e-service-centres": ["नागरिक ई-सेवा केंद्र", "Citizen e-service centre", "ऑनलाइन अर्ज, कागदपत्रांची प्रत आणि प्रिंट.", "Help with online applications, copies and printing."],
  events: ["गाव स्वच्छता मोहीम", "Village clean-up", "सकाळी ८ वाजता मुख्य चौकात भेटूया.", "Meet at the main square at 8 am."],
  feedback: ["अभिप्राय कसा द्यावा?", "How to give feedback", "खाली विषय आणि तुमची सूचना लिहा. डेमोसाठी काल्पनिक माहिती वापरा.", "Enter a subject and suggestion below. Use fictional details for the demo."],
  "fire-services": ["अग्निशमन मदत केंद्र", "Fire service help desk", "आग प्रतिबंधक उपायांची माहिती येथे मिळेल.", "Ask about fire prevention measures."],
  gallery: ["गाव परिसर", "Village surroundings", "गॅलरीत फोटो आणि त्याचे वर्णन असे दिसते.", "This is how a photo and its caption appear in the gallery."],
  "waste-collection": ["घंटागाडीची सकाळची फेरी", "Morning waste collection", "सोमवार ते शनिवार, सकाळी ८ वाजता मुख्य चौकातून फेरी सुरू होते.", "Collection starts at the main square at 8 am, Monday to Saturday."],
  "gas-agencies": ["ग्राम गॅस वितरण केंद्र", "Village LPG distribution centre", "सिलिंडर नोंदणी आणि वितरणाची माहिती.", "Cylinder booking and delivery information."],
  about: ["ग्रामपंचायत कार्यालय", "Gram Panchayat office", "दाखले, कर आणि ग्रामसभेची माहिती कार्यालयात मिळते.", "Visit the office for certificates, local taxes and village meeting information."],
  gyms: ["ग्राम व्यायामशाळा", "Village gym", "सकाळी ६ ते ९ आणि संध्याकाळी ५ ते ८.", "Open 6 to 9 am and 5 to 8 pm."],
  hospitals: ["ग्रामीण उपचार केंद्र", "Rural clinic", "सामान्य उपचार आणि आरोग्य तपासणी.", "General treatment and health check-ups."],
  libraries: ["ज्ञानदीप वाचनालय", "Dnyandeep library", "पुस्तके आणि वर्तमानपत्रे वाचण्यासाठी उपलब्ध.", "Books and newspapers are available to read."],
  tourism: ["गावाजवळील टेकडी", "Village hill walk", "लहान पायवाट आणि परिसर पाहण्यासाठी ठिकाण.", "A short walking trail with views of the surrounding area."],
  "womens-groups": ["उमेद महिला मंडळ", "Umed women’s group", "महिन्यातून एकदा कौशल्य प्रशिक्षण.", "Skills training once a month."],
  "community-halls": ["ग्राम सांस्कृतिक सभागृह", "Village community hall", "कार्यक्रमासाठी सभागृह आरक्षित करण्याची माहिती.", "Information on booking the hall for events."],
  meetings: ["पाणीपुरवठा आढावा सभा", "Water supply review meeting", "दुपारी ३ वाजता ग्रामपंचायत कार्यालयात बैठक.", "Meeting at 3 pm at the Panchayat office."],
  electricity: ["वीज सेवा मदत कक्ष", "Electricity help desk", "वीज बिल आणि वीजपुरवठ्याबाबत चौकशी.", "Help with electricity bills and supply questions."],
  "police-stations": ["ग्राम पोलीस मदत केंद्र", "Village police help point", "स्थानिक पोलीस मदतीची माहिती.", "Information on getting local police assistance."],
  "post-offices": ["गाव शाखा पोस्ट ऑफिस", "Village branch post office", "पत्र, पार्सल आणि बचत खात्याच्या सेवा.", "Letters, parcels and savings account services."],
  "ration-shops": ["धान्य वितरण दुकान", "Ration distribution shop", "धान्य घेण्यासाठी शिधापत्रिका सोबत आणा.", "Bring your ration card to collect supplies."],
  "right-to-information": ["माहिती अधिकार अर्ज", "Right to Information request", "हवी असलेली माहिती स्पष्ट लिहून कार्यालयात अर्ज द्या.", "Describe the information you need and submit a request at the office."],
  schools: ["गाव प्राथमिक शाळा", "Village primary school", "इयत्ता पहिली ते सातवी. प्रवेशासाठी शाळेत चौकशी करा.", "Classes 1 to 7. Ask at the school about admission."],
  "cremation-grounds": ["गाव स्मशानभूमी", "Village cremation ground", "सुविधेची माहिती ग्रामपंचायत कार्यालयात मिळेल.", "Facility information is available at the Panchayat office."],
  societies: ["ग्राम विविध कार्यकारी सोसायटी", "Village multipurpose cooperative", "सभासदत्व आणि कृषी निविष्ठांची माहिती.", "Information on membership and agricultural supplies."],
  "youth-groups": ["युवा क्रीडा मंडळ", "Youth sports club", "रविवारी सकाळी मैदानावर खेळाचा सराव.", "Sports practice at the ground on Sunday mornings."],
  "telephone-offices": ["दूरसंचार सेवा केंद्र", "Telecom service centre", "दूरध्वनी आणि इंटरनेट जोडणीबाबत चौकशी.", "Help with phone and internet connections."],
};

export function demoEntries(section: MunicipalSection, base: MunicipalEntry): MunicipalEntry[] {
  const record = (index: number, values: Partial<MunicipalEntry>): MunicipalEntry => ({
    ...base, id: `demo-${section.slug}-${index}`, revision: "sample", status: "published", ...values,
  });
  if (section.type === "village") return [];
  if (section.type === "payment") return [record(1, {
    titleMr: "घरपट्टी व पाणीपट्टी · नमुना", titleEn: "Property and water tax · Sample",
    url: "/tax-demo/dues-mr.pdf", photoUrl: "/tax-demo/qr.gif", placeEn: "Demo Panchayat",
  })];
  if (section.type === "people") {
    const people = section.slug === "administration"
      ? [["आशा देशमुख", "Asha Deshmukh", "सरपंच", "Sarpanch"], ["संदीप शिंदे", "Sandeep Shinde", "उपसरपंच", "Deputy Sarpanch"], ["मीना पाटील", "Meena Patil", "सदस्य", "Member"]]
      : [["राहुल जाधव", "Rahul Jadhav", "ग्रामपंचायत सचिव", "Secretary"], ["कविता मोरे", "Kavita More", "कार्यालय सहाय्यक", "Office assistant"], ["अमोल कदम", "Amol Kadam", "पाणीपुरवठा कर्मचारी", "Water supply worker"]];
    return people.map(([titleMr, titleEn, placeMr, placeEn], index) => record(index, { titleMr: `${titleMr} · नमुना`, titleEn: `${titleEn} · Sample`, placeMr: placeMr ?? "", placeEn: placeEn ?? "" }));
  }
  if (section.type === "finance") return [
    record(1, { titleMr: "घरपट्टी वसुली · नमुना", titleEn: "Property tax collection · Sample", date: "2026-12-03", detail: "receipt", amount: "12500" }),
    record(2, { titleMr: "पाणी पाइप दुरुस्ती · नमुना", titleEn: "Water pipe repair · Sample", date: "2026-12-05", detail: "expense", amount: "4500" }),
  ];
  const [titleMr, titleEn, bodyMr, bodyEn] = examples[section.slug] ?? [section.mr, section.en, "", ""];
  return [record(1, {
    titleMr: `${titleMr} · नमुना`, titleEn: `${titleEn} · Sample`, bodyMr, bodyEn,
    ...(section.type === "directory" || section.type === "event" ? { placeMr: "गावाचा मुख्य चौक", placeEn: "Village main square" } : {}),
    ...(section.type === "notice" || section.type === "event" ? { date: "2026-12-15" } : {}),
    ...(section.type === "project" ? { detail: "ongoing" } : {}),
    ...(section.type === "gallery" ? { url: hills } : {}),
  })];
}
