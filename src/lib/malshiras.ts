export const purandarSource = "https://www.punezp.gov.in/purandar/";
export const censusSource = "https://censusindia.gov.in/nada/index.php/catalog/821/download/2930/DH_2011_2725_PART_B_DCHB_PUNE.pdf#page=487";
export const panchayatDirectory = "https://lgdirectory.gov.in/";
export const panchayatReports = "https://egramswaraj.gov.in/planningDashBoard.do";
export const panchayatProfile = "https://egramswaraj.gov.in/getZpProfileDetails.do?lbc=186435";
export const electedRepresentativesReport = "https://egramswaraj.gov.in/ElectedRepresentativeReportVp.do";
export const aapleSarkar = "https://aaplesarkar.mahaonline.gov.in/";
export const certificateServiceSource = `${aapleSarkar}en/CommonForm/CitizenServices_RTS`;
export const bhuleshwarPhotoSource = "https://commons.wikimedia.org/wiki/File:Bhuleshwar_Temple,_Malshiras_(59766).jpg";
export const bhuleshwarPhotoLicense = "https://creativecommons.org/licenses/by/4.0/";

export const malshirasAddress = {
  mr: "मु. पो. माळशिरस, ता. पुरंदर, जि. पुणे, महाराष्ट्र – ४१२१०४",
  en: "At & Post Malshiras, Taluka Purandar, District Pune, Maharashtra – 412104",
};

export const malshirasCodes = { panchayat: 186435, censusVillage: 556465 };

export const panchayatOfficials = {
  sarpanch: { mr: "आरती ज्ञानेश्वर यादव", en: "Aarti Dnyaneshwar Yadav" },
  deputySarpanch: { mr: "छाया भाऊ यादव", en: "Chhaya Bhau Yadav" },
  secretary: { mr: "विलास दत्तात्रय बडधे", en: "Vilas Dattatray Badadhe" },
};

export const reportedWardMembers = [
  { ward: 1, mr: "इंदूबाई वामन कामठे", en: "Indubai Vaman Kamthe" },
  { ward: 2, ...panchayatOfficials.deputySarpanch },
  { ward: 3, mr: "सविता अनिल गद्रे", en: "Savita Anil Gadre" },
  { ward: 4, mr: "कल्याणी बोरावके", en: "Kalyani Boravake" },
];

export const villageCensus = {
  population: { value: 3571, mr: "एकूण लोकसंख्या", en: "Total population" },
  households: { value: 720, mr: "कुटुंबे", en: "Households" },
  area: { value: 3491, mr: "क्षेत्रफळ (हेक्टर)", en: "Area (hectares)" },
  men: { value: 1820, mr: "पुरुष", en: "Men" },
  women: { value: 1751, mr: "महिला", en: "Women" },
};

export const purandarOffice = {
  phone: "02115 222332",
  phoneLink: "+912115222332",
  email: "bdopurandar@gmail.com",
  source: "https://www.punezp.gov.in/%E0%A4%A8%E0%A4%BF%E0%A4%B0%E0%A5%8D%E0%A4%A6%E0%A5%87%E0%A4%B6%E0%A4%BF%E0%A4%95%E0%A4%BE-mr/",
};
