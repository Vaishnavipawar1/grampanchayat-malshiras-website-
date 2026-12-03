import { ArrowUpRight, Building2, CheckCircle2, Clock3, FileText, MapPin, ShieldCheck, Users } from "lucide-react";
import templePhoto from "../assets/bhuleshwar-temple-full.webp";
import { bhuleshwarPhotoLicense, bhuleshwarPhotoSource, malshirasAddress, purandarSource } from "../lib/malshiras";
import { NoticeBoard } from "./NoticeBoard";

type Props = { page: string; lang: "mr" | "en" };
const directoryAnchors = ["representatives", "departments", "staff"] as const;
const schemeAnchors = ["central", "state", "civic"] as const;

const text = {
  mr: {
    district: "पंचायत समिती पुरंदर",
    code: "१८६४३५", localBody: "माळशिरस ग्रामपंचायत",
    contactLink: "ग्रामपंचायतीचे संपर्क तपशील",
    historyHead: "स्थानिक संदर्भ", history: [["पुरंदर तालुका", "माळशिरस हे पुणे जिल्ह्यातील पुरंदर तालुक्यात आहे."], ["श्री क्षेत्र भुलेश्वर", "गावालगतच्या टेकडीवर भुलेश्वर मंदिर आहे."], ["स्थानिक प्रशासन", "माळशिरस ग्रामपंचायत पंचायत समिती पुरंदरच्या क्षेत्रात येते."]],
    adminHead: "प्रशासकीय निर्देशिका", listed: "ता. पुरंदर · जि. पुणे", unavailable: "सध्याची पदाधिकारी व कर्मचारी यादी प्रकाशित झालेली नाही.", roles: ["लोकप्रतिनिधी", "विभाग", "कर्मचारी निर्देशिका"],
    serviceHead: "सेवा निवडा", serviceText: "सेवांची माहिती येथे उपलब्ध आहे. प्रत्यक्ष अर्ज प्रक्रिया ग्रामपंचायत कार्यालयाकडून खात्री करून घ्या.", services: [["जन्म प्रमाणपत्र","/birth-certificate"],["मृत्यू प्रमाणपत्र","/death-certificate"],["विवाह नोंदणी","/marriage-registration"],["तक्रार नोंदणी","/complaints"],["कर व शुल्क","/tax"],["परवाने व बांधकाम","/permissions"],["पाणी व स्वच्छता","/water-sanitation"],["अर्ज स्थिती","/application-status"]],
    certHead: "अर्ज करण्यापूर्वी", certText: "अधिकृत ऑनलाइन अर्ज सेवा या पोर्टलशी जोडलेली नाही. कागदपत्रे, शुल्क आणि अर्जाची पद्धत कार्यालयाकडून खात्री करून घ्या.",
    devHead: "प्रकल्प नोंद", devText: "या पोर्टलमध्ये अद्याप अधिकृत प्रकल्प किंवा निविदा नोंदी जोडलेल्या नाहीत.", devCategories: ["प्रस्तावित / मंजूर", "सुरू असलेले", "पूर्ण झालेले"], devNote: "अर्थसंकल्प, खर्च आणि प्रगतीचे आकडे अधिकृत दस्तऐवज मिळेपर्यंत प्रकाशित केलेले नाहीत.",
    schemeHead: "शासकीय योजना", schemeText: "योजना पात्रता व अर्जाच्या तारखा अद्ययावत शासकीय सूचनेनुसार तपासणे आवश्यक आहे.", schemeCategories: ["केंद्र शासन", "महाराष्ट्र शासन", "नागरी सुविधा व कल्याण"], schemeStatus: "पडताळलेल्या स्थानिक अर्ज दुव्यांची माहिती उपलब्ध नाही.",
    contactHead: "ग्रामपंचायत कार्यालय", contactNote: "अधिकृत दूरध्वनी व ईमेल पडताळणीनंतर उपलब्ध होतील.", officeHours: "कार्यालयीन वेळ प्रकाशित केलेली नाही", servicesLink: "नागरिक सेवा पहा",
    noOnline: "ऑनलाइन अर्ज सेवा उपलब्ध नाही", confirm: "कार्यालयाकडून प्रक्रिया व शुल्क तपासा", info: "या वेबसाइटवरून कोणतेही शुल्क भरू नका.",
  },
  en: {
    district: "Purandar Panchayat Samiti",
    code: "186435", localBody: "Malshiras Gram Panchayat",
    contactLink: "Gram Panchayat contact details",
    historyHead: "Local context", history: [["Purandar taluka", "Malshiras is in Purandar taluka, Pune district."], ["Shri Kshetra Bhuleshwar", "Bhuleshwar Temple stands on a hill near the village."], ["Local administration", "Malshiras Gram Panchayat falls within the Purandar Panchayat Samiti area."]],
    adminHead: "Administration directory", listed: "Purandar taluka · Pune district", unavailable: "A current list of representatives and staff has not been published here.", roles: ["Representatives", "Departments", "Staff directory"],
    serviceHead: "Choose a service", serviceText: "Service information is available here. Confirm the current application process with the Gram Panchayat office.", services: [["Birth certificate","/birth-certificate"],["Death certificate","/death-certificate"],["Marriage registration","/marriage-registration"],["Register a grievance","/complaints"],["Taxes & fees","/tax"],["Licences & building","/permissions"],["Water & sanitation","/water-sanitation"],["Application status","/application-status"]],
    certHead: "Before applying", certText: "An official online application service is not connected to this portal. Confirm documents, fees and filing instructions with the office.",
    devHead: "Project register", devText: "No official project or tender records have been added to this portal yet.", devCategories: ["Proposed / approved", "Ongoing", "Completed"], devNote: "Budget, expenditure and progress figures are not published here without official documents.",
    schemeHead: "Government schemes", schemeText: "Check scheme eligibility and application deadlines against current government notices.", schemeCategories: ["Central government", "Maharashtra government", "Civic amenities & welfare"], schemeStatus: "Verified local application links are not available.",
    contactHead: "Gram Panchayat office", contactNote: "The office phone number and email will be listed after verification.", officeHours: "Office hours have not been published", servicesLink: "Browse citizen services",
    noOnline: "Online applications are not available", confirm: "Confirm process and fees with the office", info: "Do not make payments through this website.",
  },
} as const;

export function MalshirasFacts({ page, lang }: Props) {
  const t = text[lang];
  const contactCard = <a className="official-email-card" href="/contact"><span className="local-info-icon"><MapPin size={19}/></span><span><strong>{t.contactLink}</strong><small>{malshirasAddress[lang]}</small></span><ArrowUpRight size={16}/></a>;
  const source = <a className="facts-source-link" href={purandarSource} target="_blank" rel="noreferrer">{t.district}<ArrowUpRight size={14}/></a>;

  if (page === "about" || page === "history" || page === "geography" || page === "mission") return <section className="page-module about-module"><PagePhoto lang={lang}/><div className="about-location"><span className="local-info-icon"><MapPin/></span><div><strong>{malshirasAddress[lang]}</strong><small>{t.localBody}</small></div>{source}</div><h2>{t.historyHead}</h2><div className="heritage-grid">{t.history.map((entry,i)=><article className={`heritage-card heritage-card-${i+1}`} key={entry[0]}><span>0{i+1}</span><h3>{entry[0]}</h3><p>{entry[1]}</p></article>)}</div></section>;

  if (page === "administration" || page === "ward-information") return (
    <section className="page-module admin-module">
      <div className="directory-banner">
        <div className="directory-mark"><Building2 /></div>
        <div><span>{t.adminHead}</span><strong>{t.localBody}</strong><small>{t.listed}</small></div>
        {source}
      </div>
      <div className="directory-columns">
        {t.roles.map((role, index) => (
          <article id={directoryAnchors[index]} key={role}>
            <span>{index === 0 ? <Users /> : <FileText />}</span>
            <h3>{role}</h3>
            <p>{t.unavailable}</p>
          </article>
        ))}
      </div>
      {contactCard}
    </section>
  );

  if (page === "services") return (
    <section className="page-module service-module">
      <div className="module-intro"><h2>{t.serviceHead}</h2><p>{t.serviceText}</p></div>
      <div className="local-service-grid">
        {t.services.map(([label, path]) => (
          <a href={path} className="local-service-tile" key={path}>
            <FileText size={18} /><strong>{label}</strong><ArrowUpRight size={17} />
          </a>
        ))}
      </div>
      <div className="service-warning"><ShieldCheck />{t.noOnline}</div>
      {contactCard}
    </section>
  );

  if (page === "birth-certificate" || page === "death-certificate" || page === "marriage-registration") return <section className="page-module certificate-context"><div className="certificate-context-title"><FileText/><div><h2>{page === "birth-certificate" ? (lang === "mr" ? "जन्म प्रमाणपत्र" : "Birth certificate") : page === "death-certificate" ? (lang === "mr" ? "मृत्यू प्रमाणपत्र" : "Death certificate") : (lang === "mr" ? "विवाह नोंदणी" : "Marriage registration")}</h2><p>{t.certText}</p></div></div><div className="certificate-callouts"><span><CheckCircle2/>{t.confirm}</span><span><Clock3/>{t.officeHours}</span><span><ShieldCheck/>{t.info}</span></div>{contactCard}</section>;

  if (page === "development" || page === "projects") return <section className="page-module projects-module"><div className="project-status"><div><span className="status-label">{lang === "mr" ? "अधिकृत नोंदी" : "Official records"}</span><h2>{t.devHead}</h2><p>{t.devText}</p></div><span className="project-count">—</span></div><div className="project-lanes">{t.devCategories.map((label,i)=><article key={label}><span>0{i+1}</span><div><h3>{label}</h3><p>{t.devNote}</p></div></article>)}</div>{source}</section>;

  if (page === "schemes") return (
    <section className="page-module schemes-module">
      <div className="scheme-intro">
        <span className="local-info-icon"><ShieldCheck /></span>
        <div><h2>{t.schemeHead}</h2><p>{t.schemeText}</p></div>
      </div>
      <div className="scheme-list">
        {t.schemeCategories.map((label, index) => (
          <article id={schemeAnchors[index]} key={label}>
            <FileText size={17} /><strong>{label}</strong><small>{t.schemeStatus}</small>
          </article>
        ))}
      </div>
      {source}
    </section>
  );

  if (page === "notices") return <NoticeBoard lang={lang} />;

  return <section className="page-module contact-module"><div className="contact-identity"><span className="contact-identity-icon"><Building2/></span><div><span>{t.contactNote}</span><h2>{t.contactHead}</h2></div></div><div className="contact-facts"><div><MapPin/><span><small>{lang === "mr" ? "कार्यालयाचा पत्ता" : "Office location"}</small><strong>{malshirasAddress[lang]}</strong></span></div><div><Building2/><span><small>{lang === "mr" ? "ग्रामपंचायत कोड" : "Gram Panchayat code"}</small><strong>{t.code}</strong></span></div><div><Clock3/><span><small>{lang === "mr" ? "कार्यालयीन वेळ" : "Office hours"}</small><strong>{t.officeHours}</strong></span></div></div>{source}</section>;
}

function PagePhoto({ lang }: { lang: "mr" | "en" }) {
  const label = lang === "mr" ? "भुलेश्वर मंदिर, माळशिरस" : "Bhuleshwar Temple, Malshiras";
  return (
    <figure className="about-temple-photo">
      <img
        src={templePhoto}
        alt={label}
        width={1600}
        height={1200}
        style={{ display: "block", width: "100%", height: "auto" }}
        loading="lazy"
      />
      <figcaption>{label} · <a href={bhuleshwarPhotoSource}>DesiBoy101</a> · <a href={bhuleshwarPhotoLicense}>CC BY 4.0</a></figcaption>
    </figure>
  );
}
