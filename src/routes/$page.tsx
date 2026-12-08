import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronRight, CircleAlert, FileText, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { MunicipalFooter } from "../components/MunicipalFooter";
import { MunicipalHeader } from "../components/MunicipalHeader";
import { MalshirasFacts } from "../components/MalshirasFacts";
import { FeedbackForm } from "../components/MunicipalFeedback";
import { TaxPayments } from "../components/TaxPayments";
import { MunicipalDirectory, MunicipalRecords, VillageDashboard } from "../components/MunicipalRecords";
import { StoryPhotoCredits } from "../components/MalshirasScrollStory";
import { useMunicipalLanguage } from "../hooks/use-municipal-language";
import { malshirasAddress } from "../lib/malshiras";
import { getMunicipalSection } from "../lib/municipal-sections";
import { usePublicEntries } from "../hooks/use-municipal-content";

const taxSection = getMunicipalSection("tax")!;

export const Route = createFileRoute("/$page")({
  component: ContentPage,
  head: ({ params }) => {
    const section = getMunicipalSection(params.page);
    const [marathi] = (content[params.page] ?? fallback).mr;
    const [english, , description] = (content[params.page] ?? fallback).en;
    return {
      meta: [
        { title: `${section?.mr ?? marathi} | ${section?.en ?? english} | Malshiras Gram Panchayat` },
        { name: "description", content: section && !content[params.page] ? `${section.en} · Malshiras Gram Panchayat` : description },
      ],
      links: params.page === "ideal-dashboard" ? [{ rel: "stylesheet", href: "/municipal-home.css?v=15" }] : [],
    };
  },
});

const content: Record<string, { mr: [string,string,string]; en: [string,string,string] }> = {
  about: { mr:["माळशिरस ग्रामपंचायत","माळशिरसची ओळख","माळशिरस हे पुणे जिल्ह्यातील पुरंदर तालुक्यातील गाव आहे. गावाजवळच्या टेकडीवर श्री क्षेत्र भुलेश्वर मंदिर आहे."], en:["About Malshiras Gram Panchayat","Malshiras in Purandar","Malshiras is a village in Purandar taluka, Pune district. Shri Kshetra Bhuleshwar Temple stands on a hill near the village."] },
  history:{mr:["माळशिरसचा इतिहास","भुलेश्वरचा वारसा","श्री क्षेत्र भुलेश्वर मंदिर हा माळशिरसचा सांस्कृतिक वारसा आहे. पुणे जिल्हा परिषदेने पुरंदर तालुक्याच्या परिचयात मंदिराचा उल्लेख केला आहे."],en:["History of Malshiras","The heritage of Bhuleshwar","Shri Kshetra Bhuleshwar Temple is a cultural landmark in Malshiras. Pune Zilla Parishad includes it in its overview of Purandar taluka."]},
  geography:{mr:["भौगोलिक माहिती","पुरंदर तालुक्यातील माळशिरस","माळशिरस हे महाराष्ट्रातील पुणे जिल्ह्याच्या पुरंदर तालुक्यात आहे. प्रभाग नकाशा आणि स्थानिक सीमा अधिकृतरीत्या उपलब्ध झाल्यावर येथे जोडल्या जातील."],en:["Geography","Malshiras in Purandar taluka","Malshiras is in Purandar taluka, Pune district, Maharashtra. Official ward maps and Gram Panchayat boundaries will be added when published."]},
  mission:{mr:["दृष्टी व ध्येय","नागरिक केंद्रित स्थानिक प्रशासन","स्वच्छता, मूलभूत नागरी सुविधा, पारदर्शक सेवा आणि नागरिकांचा सहभाग यांना प्राधान्य देणारे स्थानिक प्रशासन उभारणे हे या पोर्टलचे माहितीपर उद्दिष्ट आहे. हे ग्रामपंचायतीने मंजूर केलेले अधिकृत ध्येयवाक्य नाही."],en:["Vision & mission","Resident-centred local administration","This portal’s informational aim is to support local administration that prioritises sanitation, essential civic amenities, transparent services and citizen participation. This is not an officially adopted Gram Panchayat mission statement."]},
  administration:{ mr:["प्रशासन","माळशिरस ग्रामपंचायत प्रशासन","ई-ग्रामस्वराजच्या नोंदीतील सरपंच, उपसरपंच आणि ग्रामपंचायत सचिव यांची माहिती."],en:["Administration","Malshiras Gram Panchayat administration","Find the Sarpanch, Deputy Sarpanch and Gram Panchayat Secretary listed in eGramSwaraj."] },
  "ward-information":{mr:["प्रभाग माहिती","माळशिरसचे प्रभाग","माळशिरसच्या प्रभागांतील ई-ग्रामस्वराजवर नोंदलेले प्रतिनिधी पहा."],en:["Ward information","Malshiras wards","Find the ward representatives for Malshiras listed in eGramSwaraj."]},
  services:{mr:["नागरिक सेवा","नागरी सेवांची माहिती","ग्रामपंचायतीच्या सेवांचे मार्गदर्शन, कार्यालयीन संपर्क आणि आपले सरकारच्या दाखला सेवांचे दुवे येथे मिळतील."],en:["Citizen services","Information on civic services","Find Gram Panchayat service guides, office contacts and links to Aaple Sarkar certificate services."]},
  development:{mr:["विकास","गावाचा विकास आणि पायाभूत सुविधा","ग्रामपंचायतीचे अधिकृत विकास प्रकल्प, निविदा आणि प्रगतीविषयक माहिती प्रकाशित झाल्यावर येथे दिली जाईल."],en:["Development","Village development and infrastructure","Official Gram Panchayat projects, tenders and progress updates will be shared here when published."]},
  projects:{mr:["विकास प्रकल्प","अधिकृत प्रकल्प माहिती","मंजूर, सुरू आणि पूर्ण झालेल्या प्रकल्पांची माहिती, खर्च व प्रगती अहवाल ग्रामपंचायतीकडून अधिकृतरीत्या प्रसिद्ध झाल्यावर येथे दिले जातील."],en:["Development projects","Official project information","Approved, ongoing and completed project details, expenditure and progress reports will be listed here when officially published by the Gram Panchayat."]},
  schemes:{mr:["शासकीय योजना","नागरिकांसाठी शासकीय योजना","ग्रामीण घरकुल योजना आणि पात्रतेनुसार इतर शासकीय योजना शोधण्यासाठी अधिकृत दुवे."],en:["Government schemes","Schemes for residents","Official links to rural housing programmes and tools for finding schemes by eligibility."]},
  notices:{mr:["सूचना व बातम्या","ग्रामपंचायत सूचना","माळशिरस ग्रामपंचायतीच्या सूचना आणि पुणे जिल्हा प्रशासनाचे संबंधित दुवे."],en:["Notices & news","Gram Panchayat notices","Notices from Malshiras Gram Panchayat and related links from Pune district administration."]},
  contact:{mr:["संपर्क","आमच्याशी संपर्क साधा","माळशिरस ग्रामपंचायत कार्यालयाचा पत्ता आणि पंचायत समिती पुरंदरच्या गट विकास अधिकारी कार्यालयाचा संपर्क."],en:["Contact","Get in touch","Find the Malshiras Gram Panchayat office address and contact details for the Purandar Block Development Officer’s office."]},
  "birth-certificate":{mr:["जन्म प्रमाणपत्र","जन्म नोंदणी आणि प्रमाणपत्र","जन्म नोंदणी व प्रमाणपत्रासाठी कार्यालयाशी कसा संपर्क साधायचा आणि कोणते तपशील विचारले जाऊ शकतात, याची माहिती खाली दिली आहे."],en:["Birth certificate","Birth registration and certificate","Find out how to contact the office about birth registration and which details it may request."]},
  "death-certificate":{mr:["मृत्यू प्रमाणपत्र","मृत्यू नोंद व दाखला","मृत्यूची नोंद झाल्यानंतर दाखला मिळवण्यासाठी शासकीय सेवा वापरा."],en:["Death certificate","Death registration and certificate","Use the government certificate service once the death has been registered."]},
  "marriage-registration":{mr:["विवाह नोंदणी","विवाह नोंद व दाखला","विवाहाची नोंद झाल्यानंतर दाखला मिळवण्यासाठी शासकीय सेवा वापरा."],en:["Marriage registration","Marriage registration and certificate","Use the government certificate service once the marriage has been registered."]},
  tax:{mr:["घरपट्टी व पाणीपट्टी","घरपट्टी व पाणीपट्टी",""],en:["Property and water tax","Property and water tax",""]},
  permissions:{mr:["परवाने व बांधकाम","व्यापार परवाने आणि बांधकाम परवानगी","अर्जाची प्रक्रिया व आवश्यक कागदपत्रे अधिकृतरीत्या निश्चित झाल्यावर येथे उपलब्ध होतील."],en:["Licences & building permissions","Trade licences and building permissions","Application steps and required documents will be available here when officially confirmed."]},
  "water-sanitation":{mr:["पाणी व स्वच्छता","पाणीपुरवठा व पाणीपट्टी","पाणीपुरवठा, स्वच्छता किंवा कचरा व्यवस्थापनाबाबत ग्रामपंचायत कार्यालयाशी संपर्क साधा."],en:["Water & sanitation","Water supply and water tax","Contact the Gram Panchayat office for water supply, sanitation or waste collection enquiries."]},
  complaints:{mr:["तक्रार नोंदणी","नागरी तक्रार किंवा अभिप्राय पाठवा","हा फॉर्म सध्या स्थानिक पूर्वावलोकनासाठी आहे. तक्रारी पाठवणारी सुरक्षित शासकीय प्रणाली जोडलेली नाही; कृपया येथे वैयक्तिक किंवा संवेदनशील माहिती भरू नका."],en:["Grievances","Send a civic concern or feedback","This form is currently a local preview. A secure government system for receiving submissions is not connected; please do not enter personal or sensitive information here."]},
  "application-status":{mr:["अर्ज स्थिती","अर्जाची स्थिती तपासा","सुरक्षित अर्ज-स्थिती प्रणाली उपलब्ध झाल्यावर येथे जोडली जाईल."],en:["Application status","Check an application","A secure application tracking service will be connected here when available."]},
  feedback:{mr:["अभिप्राय","आपले मत कळवा","ग्रामपंचायतीच्या कामकाजाबद्दल आपला अभिप्राय किंवा सूचना पाठवा."],en:["Feedback","Share your feedback","Send comments or suggestions about the Gram Panchayat’s work."]},
  "village-directory":{mr:["गावाची निर्देशिका","गावाची निर्देशिका",""],en:["Village directory","Village directory",""]},
};

const relatedPages: Record<string, string[]> = {
  about: ["history", "geography", "mission"],
  history: ["about", "geography", "mission"],
  geography: ["about", "history", "ward-information"],
  mission: ["about", "administration", "development"],
  administration: ["ward-information", "about", "contact"],
  "ward-information": ["administration", "geography", "contact"],
  services: ["application-status", "complaints", "contact"],
  "birth-certificate": ["services", "death-certificate", "contact"],
  "death-certificate": ["services", "birth-certificate", "contact"],
  "marriage-registration": ["services", "application-status", "contact"],
  development: ["projects", "water-sanitation", "notices"],
  projects: ["development", "notices", "contact"],
  schemes: ["services", "notices", "contact"],
  notices: ["projects", "schemes", "contact"],
  contact: ["feedback", "complaints", "administration"],
  feedback: ["contact", "complaints", "services"],
};

const fallback = {
  mr: ["माहिती", "या विभागाबाबत माहिती", "अधिकृत माहिती उपलब्ध झाल्यावर येथे प्रकाशित केली जाईल."],
  en: ["Information", "About this section", "Official information will be published here when available."],
};

function ContentPage() {
  const { page } = Route.useParams();
  const [lang, switchLang] = useMunicipalLanguage();
  const section = getMunicipalSection(page === "projects" ? "development" : page);
  const basePage = content[page];
  const [label, title, description] = (basePage ?? fallback)[lang];
  const pageTitle = !basePage && section ? section[lang] : title;
  const crumb = !basePage && section ? section[lang] : label;
  const mr = lang === "mr";
  const waterPage = page === "water-sanitation";
  const paymentSection = waterPage ? taxSection : section?.type === "payment" ? section : undefined;
  const isVillageArticle = ["about", "history", "geography", "mission"].includes(page);
  const layout = paymentSection ? "payment"
    : page === "ward-information" ? "people"
    : isVillageArticle ? "heritage"
    : page === "services" ? "service"
    : page === "village-directory" ? "index"
    : section?.type ?? "standard";

  return (
    <div className="municipal-site municipal-interior" lang={lang}>
      <a className="skip-link" href="#main">{mr ? "मुख्य मजकुराकडे जा" : "Skip to main content"}</a>
      <MunicipalHeader lang={lang} onToggleLanguage={switchLang} />
      <main id="main" tabIndex={-1} className={`inner-page inner-page-${page} municipal-layout-${layout}`}>
        <header className="inner-hero">
          <div className="site-container">
            <nav className="breadcrumbs" aria-label={mr ? "पृष्ठाचा मार्ग" : "Breadcrumb"}>
              <Link to="/">{mr ? "मुख्यपृष्ठ" : "Home"}</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{crumb}</span>
            </nav>
            <h1>{pageTitle}</h1>
          </div>
        </header>
        <div className={`site-container inner-content inner-content-${page}`}>
          <article className={`content-card content-card-${page}`}>
            {paymentSection && <TaxPayments section={paymentSection} lang={lang} />}
            {!isVillageArticle && (basePage || !section) && description && <p className="content-lead">{description}</p>}
            {page === "village-directory" && <MunicipalDirectory lang={lang} />}
            {section?.type === "village" && <VillageDashboard lang={lang} />}
            {page === "administration" ? <ManagedAdministration lang={lang} /> : basePage && page !== "village-directory" && page !== "feedback" && section?.type !== "payment" && <MalshirasFacts page={page} lang={lang} {...(isVillageArticle ? { intro: description } : {})} />}
            {section && section.type !== "village" && section.type !== "notice" && section.type !== "payment" && page !== "administration" && (
              <MunicipalRecords section={section} lang={lang} standalone={!basePage} />
            )}
            {page === "certificates" && (
              <nav className="page-module local-service-grid" aria-label={mr ? "दाखला सेवा" : "Certificate services"}>
                {["birth-certificate", "death-certificate", "marriage-registration"].map((slug) => (
                  <a className="local-service-tile" href={`/${slug}`} key={slug}><strong>{content[slug]?.[lang][0]}</strong><ArrowRight size={16} aria-hidden="true" /></a>
                ))}
              </nav>
            )}
            {page === "about" && <StoryPhotoCredits lang={lang} />}
            {page === "birth-certificate" && (
              <>
                <BirthCertificateGuide lang={lang} />
                <BirthCertificateFormPreview lang={lang} />
              </>
            )}
            {page === "administration" && (
              <div className="notice-box">
                <MapPin />
                {malshirasAddress[lang]}
              </div>
            )}
            {page === "complaints" && <CitizenPreviewForm lang={lang} />}
            {page === "feedback" && <FeedbackForm lang={lang} />}
          </article>
          {!paymentSection && <PageSidebar page={page} lang={lang} />}
        </div>
      </main>
      <MunicipalFooter lang={lang} />
    </div>
  );
}

function ManagedAdministration({ lang }: { lang: "mr" | "en" }) {
  const section = getMunicipalSection("administration")!;
  const { data } = usePublicEntries(section);
  return (
    <>
      <MalshirasFacts page="administration" lang={lang} hasManagedRepresentatives={Boolean(data?.length)} />
      <div id={data?.length ? "representatives" : undefined}><MunicipalRecords section={section} lang={lang} standalone={false} /></div>
    </>
  );
}

function CitizenPreviewForm({ lang }: { lang: "mr" | "en" }) {
  const [sent, setSent] = useState(false);
  const mr = lang === "mr";
  const topics = mr ? ["पाणीपुरवठा", "स्वच्छता", "रस्ता / पथदिवे", "इतर"] : ["Water supply", "Sanitation", "Road / streetlight", "Other"];

  if (sent) return (
    <div className="success-message" role="status">
      <CheckCircle2 />
      {mr ? "पूर्वावलोकन पूर्ण. माहिती पाठवली किंवा साठवली गेली नाही." : "Preview complete. Nothing was sent or stored."}
    </div>
  );

  return (
    <form className="citizen-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
      <label>
        {mr ? "विषय" : "Subject"}
        <select required defaultValue="">
          <option value="" disabled>{mr ? "विषय निवडा" : "Choose a subject"}</option>
          {topics.map((topic) => <option key={topic}>{topic}</option>)}
        </select>
      </label>
      <label>
        {mr ? "आपला संदेश" : "Your message"}
        <textarea required rows={5} maxLength={500} placeholder={mr ? "कृपया संवेदनशील माहिती लिहू नका" : "Please do not include sensitive information"} />
      </label>
      <button type="submit" className="button button-saffron">{mr ? "पूर्वावलोकन" : "Preview"}<Send size={16} /></button>
    </form>
  );
}

function BirthCertificateGuide({lang}:{lang:"mr"|"en"}){
 const mr=lang==="mr";
 const steps=mr?["नोंद उपलब्धतेसाठी ग्रामपंचायत कार्यालयाशी संपर्क साधा","कार्यालयाकडून आवश्यक कागदपत्रे व शुल्क तपासा","कार्यालयाने सांगितलेल्या पद्धतीने अर्ज सादर करा"]:["Contact the Gram Panchayat office to confirm the record is available","Ask the office to confirm required documents and any fee","Submit the application using the process provided by the office"];
 const details=mr?["बालकाचे नाव आणि जन्मतारीख","पालकांची नावे","जन्मस्थळ किंवा नोंदणी तपशील","अर्जदाराचा संपर्क आणि पत्ता"]:["Child's name and date of birth","Parent names","Place of birth or registration details","Applicant contact and address"];
 return <section className="certificate-guide"><h2>{mr?"कार्यालयातून दाखला मिळवण्याची प्रक्रिया":"Requesting a certificate at the office"}</h2><ol className="certificate-steps">{steps.map((step,i)=><li key={step}><b>0{i+1}</b><span>{step}</span></li>)}</ol><h2>{mr?"कार्यालयाकडून विचारले जाऊ शकणारे तपशील":"Details the office may request"}</h2><div className="certificate-details">{details.map(item=><span key={item}><CheckCircle2 size={16}/>{item}</span>)}</div><p className="certificate-note">{mr?"कागदपत्रांची यादी आणि लागू शुल्क कार्यालयाकडून तपासा.":"Confirm the required documents and applicable fees with the office."}</p></section>;
}

function BirthCertificateFormPreview({lang}:{lang:"mr"|"en"}){
 const mr=lang==="mr";
 const fields: [string, string, boolean][] = mr ? [
  ["आर्थिक वर्ष","text",true],["बालकाचे पूर्ण नाव","text",true],["जन्म दिनांक","date",true],["जन्म वेळ","time",true],
  ["वडिलांचे पूर्ण नाव","text",true],["आईचे पूर्ण नाव","text",true],["अर्जदाराचे नाव (English)","text",true],["अर्जदाराचे नाव (देवनागरी)","text",true],
  ["मोबाईल क्रमांक","tel",true],["ईमेल आयडी","email",false],["पत्रव्यवहाराचा पत्ता","text",true],
 ]:[
  ["Financial year","text",true],["Child's full name","text",true],["Date of birth","date",true],["Time of birth","time",true],
  ["Father's full name","text",true],["Mother's full name","text",true],["Applicant name (English)","text",true],["Applicant name (Devanagari)","text",true],
  ["Mobile number","tel",true],["Email address","email",false],["Postal address","text",true],
 ];
 return <section className="birth-form-preview"><div className="birth-form-heading"><span className="birth-form-symbol"><FileText/></span><div><span>{mr?"अर्ज नमुना":"APPLICATION PREVIEW"}</span><h2>{mr?"जन्म प्रमाणपत्रासाठी आवश्यक तपशील":"Birth certificate application details"}</h2><p>{mr?"खालील निष्क्रिय fields फक्त अर्जाचा नमुना समजण्यासाठी आहेत.":"These inactive fields are shown only to explain the application layout."}</p></div></div><div className="birth-form-alert"><CircleAlert size={18}/><span>{mr?"ही Malshiras ची सुरू असलेली ऑनलाइन सेवा नाही. माहिती भरता किंवा पाठवता येत नाही.":"This is not a live Malshiras online service. You cannot enter or submit information here."}</span></div><div className="birth-form-section-title"><b>01</b><span>{mr?"जन्म नोंद तपशील":"Birth record details"}</span></div><div className="birth-field-grid">{fields.slice(0,6).map(([label,type,required])=><label className="birth-field" key={label}><span>{label}{required&&<b> *</b>}</span><input type={type} disabled aria-label={label}/></label>)}</div><div className="birth-form-section-title"><b>02</b><span>{mr?"अर्जदाराची माहिती":"Applicant information"}</span></div><div className="birth-field-grid">{fields.slice(6).map(([label,type,required])=><label className="birth-field" key={label}><span>{label}{required&&<b> *</b>}</span>{label===(mr?"पत्रव्यवहाराचा पत्ता":"Postal address")?<textarea rows={2} disabled aria-label={label}/>:<input type={type} disabled aria-label={label}/>}</label>)}</div><div className="birth-form-footnote">{mr?"कागदपत्रे, शुल्क, पेमेंट पद्धत आणि अर्जाची वैधता ग्रामपंचायत कार्यालयाकडून तपासा. येथे QR, UTR किंवा फाइल upload सुविधा नाही.":"Confirm documents, fee, payment method and application eligibility with the Gram Panchayat office. No QR, UTR or file upload is enabled here."}</div><a className="birth-office-link" href="/contact"><MapPin size={16}/>{mr?"ग्रामपंचायतीचे संपर्क तपशील पहा":"View Gram Panchayat contact details"}<ArrowRight size={16}/></a></section>;
}

function PageSidebar({ page, lang }: { page: string; lang: "mr" | "en" }) {
  const mr = lang === "mr";
  const pages = relatedPages[page] ?? (getMunicipalSection(page) ? ["village-directory", "services", "contact"] : ["services", "application-status", "contact"]);

  return (
    <aside className="content-aside">
      <nav aria-labelledby="related-pages">
        <h2 id="related-pages">{mr ? "संबंधित दुवे" : "Related pages"}</h2>
        {pages.filter((slug) => slug !== page).map((slug) => (
          <Link to="/$page" params={{ page: slug }} key={slug}>
            {(content[slug] ?? fallback)[lang][0]}<ArrowRight size={16} />
          </Link>
        ))}
      </nav>
    </aside>
  );
}
