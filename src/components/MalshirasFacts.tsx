import { ArrowUpRight, Building2, Clock3, FileText, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  aapleSarkar, censusSource,
  certificateServiceSource, electedRepresentativesReport, malshirasAddress, malshirasCodes,
  panchayatDirectory, panchayatOfficials, panchayatProfile, panchayatReports,
  purandarOffice, purandarSource, reportedWardMembers, villageCensus,
} from "../lib/malshiras";
import { NoticeBoard } from "./NoticeBoard";
import { VillagePhoto } from "./VillagePhotography";
import { MemberGrid } from "./MemberPortrait";

type Props = { page: string; lang: "mr" | "en"; intro?: string; hasManagedRepresentatives?: boolean };
const schemeAnchors = ["central", "state", "civic"] as const;
const certificatePages = ["birth-certificate", "death-certificate", "marriage-registration"];

const text = {
  mr: {
    district: "पंचायत समिती पुरंदर",
    localBody: "माळशिरस ग्रामपंचायत",
    censusHead: "गावाची आकडेवारी · जनगणना २०११",
    censusBook: "पुणे जिल्हा जनगणना पुस्तिका",
    villageCode: "जनगणना गाव कोड",
    contactLink: "ग्रामपंचायतीचे संपर्क तपशील",
    historyHead: "स्थानिक संदर्भ", history: [["पुरंदर तालुका", "माळशिरस हे पुणे जिल्ह्यातील पुरंदर तालुक्यात आहे."], ["श्री क्षेत्र भुलेश्वर", "गावालगतच्या टेकडीवर भुलेश्वर मंदिर आहे."], ["स्थानिक प्रशासन", "माळशिरस ग्रामपंचायत पंचायत समिती पुरंदरच्या क्षेत्रात येते."]],
    adminHead: "प्रशासकीय निर्देशिका", listed: "ता. पुरंदर · जि. पुणे",
    administration: "ग्रामपंचायत प्रशासन", departments: "विभाग व कार्यालयीन चौकशी",
    sarpanch: "सरपंच", deputy: "उपसरपंच", secretary: "ग्रामपंचायत सचिव", ward: "प्रभाग",
    wardMembers: "ई-ग्रामस्वराजमधील प्रभागनिहाय सदस्य", wardNote: "संपूर्ण सदस्य यादी आणि प्रभागांच्या सीमांसाठी ग्रामपंचायत कार्यालयाशी संपर्क साधा.",
    profile: "ई-ग्रामस्वराज · माळशिरस ग्रामपंचायत प्रोफाइल", electedReport: "ई-ग्रामस्वराज · लोकप्रतिनिधी अहवाल",
    serviceHead: "सेवा निवडा", serviceText: "सेवांची माहिती येथे उपलब्ध आहे. प्रत्यक्ष अर्ज प्रक्रिया ग्रामपंचायत कार्यालयाकडून खात्री करून घ्या.", services: [["जन्म प्रमाणपत्र","/birth-certificate"],["मृत्यू प्रमाणपत्र","/death-certificate"],["विवाह नोंदणी","/marriage-registration"],["तक्रार नोंदणी","/complaints"],["कर व शुल्क","/tax"],["परवाने व बांधकाम","/permissions"],["पाणी व स्वच्छता","/water-sanitation"],["अर्ज स्थिती","/application-status"]],
    certHead: "दाखला मिळवण्यासाठी", certText: "आधीपासून नोंद असलेल्या दाखल्यासाठी आपले सरकार पोर्टल वापरा. नवीन नोंदणी, दुरुस्ती किंवा नोंद सापडत नसल्यास ग्रामपंचायत कार्यालयाशी संपर्क साधा.",
    officer: "पदनिर्देशित अधिकारी", gramSevak: "ग्रामसेवक", serviceTime: "दाखल्याची अधिसूचित वेळमर्यादा", fiveDays: "५ कामकाजाचे दिवस",
    apply: "आपले सरकारवर अर्ज करा", serviceSource: "लोकसेवा हक्क सेवांची अधिकृत यादी",
    moreCertificates: "आपले सरकारवरील इतर दाखले", certificates: "रहिवासी, दारिद्र्यरेषेखालील, हयातीचा आणि ग्रामपंचायत येणेबाकी नसल्याचा दाखला.",
    devHead: "विकासकामांच्या अधिकृत नोंदी", devText: "ई-ग्रामस्वराजच्या अहवालात महाराष्ट्र → पुणे → पुरंदर → माळशिरस निवडा. ग्रामपंचायत कोड १८६४३५ वापरून विकास आराखडा, कामांची प्रगती आणि खर्चाचे अहवाल शोधा.",
    reports: "ई-ग्रामस्वराज उघडा", lgd: "स्थानिक शासन निर्देशिका (LGD)",
    schemeHead: "शासकीय योजना", schemeText: "पात्रता आणि अर्जाची माहिती संबंधित शासकीय पृष्ठावर पहा.",
    schemes: [
      ["प्रधानमंत्री आवास योजना – ग्रामीण", "ग्रामीण भागातील पात्र कुटुंबांसाठी घरकुल सहाय्य", "https://rdd.maharashtra.gov.in/scheme/प्रधानमंत्री-आवास-योजना/"],
      ["महाराष्ट्रातील ग्रामीण घरकुल योजना", "रमाई, शबरी व इतर राज्य योजनांची माहिती", "https://rdd.maharashtra.gov.in/ग्रामीण-गृहनिर्माण/"],
      ["myScheme", "पात्रतेनुसार केंद्र व राज्य शासनाच्या योजना शोधा", "https://www.myscheme.gov.in/"],
    ],
    contactHead: "ग्रामपंचायत कार्यालय", officeHours: "कार्यालयीन वेळ प्रकाशित केलेली नाही",
    blockOffice: "पंचायत समिती पुरंदर · गट विकास अधिकारी कार्यालय", directorySource: "पुणे जिल्हा परिषद संपर्क निर्देशिका",
  },
  en: {
    district: "Purandar Panchayat Samiti",
    localBody: "Malshiras Gram Panchayat",
    censusHead: "Village figures · 2011 Census",
    censusBook: "Pune District Census Handbook",
    villageCode: "Census village code",
    contactLink: "Gram Panchayat contact details",
    historyHead: "Local context", history: [["Purandar taluka", "Malshiras is in Purandar taluka, Pune district."], ["Shri Kshetra Bhuleshwar", "Bhuleshwar Temple stands on a hill near the village."], ["Local administration", "Malshiras Gram Panchayat falls within the Purandar Panchayat Samiti area."]],
    adminHead: "Administration directory", listed: "Purandar taluka · Pune district",
    administration: "Gram Panchayat administration", departments: "Departments and office enquiries",
    sarpanch: "Sarpanch", deputy: "Deputy Sarpanch", secretary: "Gram Panchayat Secretary", ward: "Ward",
    wardMembers: "Ward members listed on eGramSwaraj", wardNote: "Contact the Gram Panchayat office for the full membership list and ward boundaries.",
    profile: "eGramSwaraj · Malshiras Panchayat profile", electedReport: "eGramSwaraj · Elected representatives report",
    serviceHead: "Choose a service", serviceText: "Service information is available here. Confirm the current application process with the Gram Panchayat office.", services: [["Birth certificate","/birth-certificate"],["Death certificate","/death-certificate"],["Marriage registration","/marriage-registration"],["Register a grievance","/complaints"],["Taxes & fees","/tax"],["Licences & building","/permissions"],["Water & sanitation","/water-sanitation"],["Application status","/application-status"]],
    certHead: "Get a certificate", certText: "Use Aaple Sarkar to request a certificate for an existing record. Contact the Gram Panchayat office for a new registration, a correction or a missing record.",
    officer: "Designated officer", gramSevak: "Gram Sevak", serviceTime: "Notified time limit for certificate issuance", fiveDays: "5 working days",
    apply: "Apply on Aaple Sarkar", serviceSource: "Official Right to Public Services list",
    moreCertificates: "Other certificates on Aaple Sarkar", certificates: "Residence, Below Poverty Line, life and Gram Panchayat no-dues certificates.",
    devHead: "Official development records", devText: "In eGramSwaraj reports, select Maharashtra → Pune → Purandar → Malshiras. Use Gram Panchayat code 186435 to find development plans, work progress and expenditure reports.",
    reports: "Open eGramSwaraj", lgd: "Local Government Directory (LGD)",
    schemeHead: "Government schemes", schemeText: "Check eligibility and application instructions on the relevant government website.",
    schemes: [
      ["Pradhan Mantri Awas Yojana – Rural", "Housing assistance for eligible rural households", "https://rdd.maharashtra.gov.in/en/scheme/pradhan-mantri-awas-yojana-rural/"],
      ["Maharashtra rural housing schemes", "Ramai, Shabri and other state housing programmes", "https://rdd.maharashtra.gov.in/en/rural-housing/"],
      ["myScheme", "Find central and state schemes based on your eligibility", "https://www.myscheme.gov.in/"],
    ],
    contactHead: "Gram Panchayat office", officeHours: "Office hours have not been published",
    blockOffice: "Purandar Panchayat Samiti · Block Development Officer’s office", directorySource: "Pune Zilla Parishad contact directory",
  },
} as const;

export function MalshirasFacts({ page, lang, intro, hasManagedRepresentatives }: Props) {
  const t = text[lang];
  const mr = lang === "mr";
  const locale = mr ? "mr-IN" : "en-IN";
  const number = new Intl.NumberFormat(locale);
  const codes = new Intl.NumberFormat(locale, { useGrouping: false });
  const contactCard = <a className="official-email-card" href="/contact"><span className="local-info-icon"><MapPin size={19}/></span><span><strong>{t.contactLink}</strong><small>{malshirasAddress[lang]}</small></span><ArrowUpRight size={16}/></a>;
  const source = <a className="facts-source-link" href={purandarSource} target="_blank" rel="noreferrer">{t.district}<ArrowUpRight size={14}/></a>;

  if (page === "about" || page === "history" || page === "geography" || page === "mission") return (
    <section className="page-module about-module">
      <div className={`village-editorial village-editorial-${page}`}>
        {page !== "mission" && <VillagePhoto lang={lang} image={page === "history" ? "temple" : "hill"} />}
        <div className="village-editorial-copy">
          {intro && <p className="village-editorial-lead">{intro}</p>}
          <div className="about-location">
            <span className="local-info-icon"><MapPin aria-hidden="true" /></span>
            <div><strong>{malshirasAddress[lang]}</strong><small>{t.localBody}</small></div>
            {source}
          </div>
        </div>
      </div>
      {(page === "about" || page === "geography") && (
        <>
          <h2>{t.censusHead}</h2>
          <dl className="public-data-grid">
            {Object.values(villageCensus).map((metric) => (
              <div key={metric.en}><dt>{metric[lang]}</dt><dd>{number.format(metric.value)}</dd></div>
            ))}
            <div><dt>{t.villageCode}</dt><dd>{codes.format(malshirasCodes.censusVillage)}</dd></div>
          </dl>
          <a className="facts-source-link" href={censusSource}>{t.censusBook}<ArrowUpRight size={14} aria-hidden="true" /></a>
        </>
      )}
      <h2>{t.historyHead}</h2>
      <div className="heritage-grid">
        {t.history.map(([label, description], index) => (
          <article className={`heritage-card heritage-card-${index + 1}`} key={label}>
            <h3>{label}</h3><p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );

  if (page === "administration" || page === "ward-information") return (
    <section className="page-module admin-module">
      <div className="directory-banner">
        <div className="directory-mark"><Building2 /></div>
        <div><span>{t.adminHead}</span><strong>{t.localBody}</strong><small>{t.listed}</small></div>
        {source}
      </div>
      {page === "administration" ? (
        <>
          {!hasManagedRepresentatives && <section className="directory-records" id="representatives">
            <h2>{lang === "mr" ? "ग्रामपंचायत पदाधिकारी" : "Panchayat officials"}</h2>
            <MemberGrid members={[
              { name: panchayatOfficials.sarpanch[lang], role: t.sarpanch },
              { name: panchayatOfficials.deputySarpanch[lang], role: t.deputy },
              { name: panchayatOfficials.secretary[lang], role: t.secretary },
            ]} />
          </section>}
          <section className="directory-records" id="staff">
            <h2>{t.administration}</h2>
            {hasManagedRepresentatives && <p>{t.secretary} · {panchayatOfficials.secretary[lang]}</p>}
            <a className="facts-source-link" href="/staff">{lang === "mr" ? "कर्मचारी यादी पहा" : "View staff directory"}<ArrowUpRight size={14} aria-hidden="true" /></a>
          </section>
        </>
      ) : (
        <section className="directory-records" id="representatives">
          <h2>{t.wardMembers}</h2>
          <MemberGrid members={reportedWardMembers.map((member) => ({ name: member[lang], role: `${t.ward} ${number.format(member.ward)}` }))} />
          <p>{t.wardNote}</p>
        </section>
      )}
      <div className="public-data-sources">
        <a className="facts-source-link" href={panchayatProfile}>{t.profile}<ArrowUpRight size={14} aria-hidden="true" /></a>
        <a className="facts-source-link" href={electedRepresentativesReport}>{t.electedReport}<ArrowUpRight size={14} aria-hidden="true" /></a>
        <a className="facts-source-link" href={panchayatDirectory}>{t.lgd}<ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
      <section className="directory-records" id="departments">
        <h2>{t.departments}</h2>
        {contactCard}
      </section>
    </section>
  );

  if (page === "services") return (
    <section className="page-module service-module">
      <div className="village-editorial village-editorial-services">
        <div>
          <div className="module-intro"><h2>{t.serviceHead}</h2><p>{t.serviceText}</p></div>
          <div className="local-service-grid">
            {t.services.map(([label, path]) => (
              <a href={path} className="local-service-tile" key={path}>
                <FileText size={18} /><strong>{label}</strong><ArrowUpRight size={17} />
              </a>
            ))}
          </div>
        </div>
        <VillagePhoto image="services" lang={lang} />
      </div>
      <section className="public-data-block">
        <h2>{t.moreCertificates}</h2>
        <p>{t.certificates}</p>
        <div className="public-data-sources">
          <a className="facts-source-link" href={aapleSarkar}>{t.apply}<ArrowUpRight size={14} aria-hidden="true" /></a>
          <a className="facts-source-link" href={certificateServiceSource}>{t.serviceSource}<ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </section>
      {contactCard}
    </section>
  );

  if (certificatePages.includes(page)) return (
    <section className="page-module certificate-context">
      <div className="certificate-context-title">
        <FileText aria-hidden="true" />
        <div><h2>{t.certHead}</h2><p>{t.certText}</p></div>
      </div>
      <dl className="public-data-grid">
        <div><dt>{t.officer}</dt><dd>{t.gramSevak}</dd></div>
        <div><dt>{t.serviceTime}</dt><dd>{t.fiveDays}</dd></div>
      </dl>
      <div className="public-data-sources">
        <a className="facts-source-link" href={aapleSarkar}>{t.apply}<ArrowUpRight size={14} aria-hidden="true" /></a>
        <a className="facts-source-link" href={certificateServiceSource}>{t.serviceSource}<ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
      {contactCard}
    </section>
  );

  if (page === "development" || page === "projects") return (
    <section className="page-module projects-module village-editorial village-editorial-projects">
      <VillagePhoto image="road" lang={lang} />
      <div className="village-editorial-copy">
        <h2>{t.devHead}</h2><p>{t.devText}</p>
        <div className="public-data-sources">
          <a className="facts-source-link" href={panchayatReports}>{t.reports}<ArrowUpRight size={14} aria-hidden="true" /></a>
          {source}
        </div>
      </div>
    </section>
  );

  if (page === "schemes") return (
    <section className="page-module schemes-module">
      <div className="scheme-intro">
        <span className="local-info-icon"><ShieldCheck /></span>
        <div><h2>{t.schemeHead}</h2><p>{t.schemeText}</p></div>
      </div>
      <div className="scheme-list">
        {t.schemes.map(([label, description, href], index) => (
          <a className="local-service-tile scheme-link" id={schemeAnchors[index]} href={href} key={href}>
            <FileText size={17} aria-hidden="true" />
            <span><strong>{label}</strong><small>{description}</small></span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        ))}
      </div>
      {source}
    </section>
  );

  if (page === "notices") return <NoticeBoard lang={lang} />;

  if (page !== "contact") return contactCard;

  return (
    <section className="page-module contact-module">
      <div className="contact-identity">
        <span className="contact-identity-icon"><Building2 aria-hidden="true" /></span>
        <h2>{t.contactHead}</h2>
      </div>
      <div className="contact-facts">
        <div><MapPin aria-hidden="true" /><span><small>{mr ? "कार्यालयाचा पत्ता" : "Office location"}</small><strong>{malshirasAddress[lang]}</strong></span></div>
        <div><Building2 aria-hidden="true" /><span><small>{mr ? "ग्रामपंचायत कोड" : "Gram Panchayat code"}</small><strong>{codes.format(malshirasCodes.panchayat)}</strong></span></div>
        <div><Clock3 aria-hidden="true" /><span><small>{mr ? "कार्यालयीन वेळ" : "Office hours"}</small><strong>{t.officeHours}</strong></span></div>
      </div>
      <section className="public-data-block block-office">
        <h3>{t.blockOffice}</h3>
        <div className="public-data-sources">
          <a className="public-contact-link" href={`tel:${purandarOffice.phoneLink}`}><Phone size={17} aria-hidden="true" />{purandarOffice.phone}</a>
          <a className="public-contact-link" href={`mailto:${purandarOffice.email}`}><Mail size={17} aria-hidden="true" />{purandarOffice.email}</a>
        </div>
      </section>
      <div className="public-data-sources contact-sources">
        <a className="facts-source-link" href={purandarOffice.source}>{t.directorySource}<ArrowUpRight size={14} aria-hidden="true" /></a>
        <a className="facts-source-link" href={panchayatProfile}>{t.profile}<ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
