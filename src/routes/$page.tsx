import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ChevronRight, CircleAlert, FileText, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { MunicipalFooter } from "../components/MunicipalFooter";
import { MunicipalHeader } from "../components/MunicipalHeader";
import { MalshirasFacts } from "../components/MalshirasFacts";
import { StoryPhotoCredits } from "../components/MalshirasScrollStory";
import { useMunicipalLanguage } from "../hooks/use-municipal-language";
import { malshirasAddress } from "../lib/malshiras";

export const Route = createFileRoute("/$page")({
  component: ContentPage,
  head: ({ params }) => {
    const [marathi] = (content[params.page] ?? fallback).mr;
    const [english, , description] = (content[params.page] ?? fallback).en;
    return {
      meta: [
        { title: `${marathi} | ${english} | Malshiras Gram Panchayat` },
        { name: "description", content: description },
      ],
    };
  },
});

const content: Record<string, { mr: [string,string,string]; en: [string,string,string] }> = {
  about: { mr:["माळशिरस ग्रामपंचायत","माळशिरसची ओळख","माळशिरस हे पुणे जिल्ह्यातील पुरंदर तालुक्यातील गाव आहे. गावाजवळच्या टेकडीवर श्री क्षेत्र भुलेश्वर मंदिर आहे."], en:["About Malshiras Gram Panchayat","Malshiras in Purandar","Malshiras is a village in Purandar taluka, Pune district. Shri Kshetra Bhuleshwar Temple stands on a hill near the village."] },
  history:{mr:["माळशिरसचा इतिहास","भुलेश्वरचा वारसा","श्री क्षेत्र भुलेश्वर मंदिर हा माळशिरसचा सांस्कृतिक वारसा आहे. पुणे जिल्हा परिषदेने पुरंदर तालुक्याच्या परिचयात मंदिराचा उल्लेख केला आहे."],en:["History of Malshiras","The heritage of Bhuleshwar","Shri Kshetra Bhuleshwar Temple is a cultural landmark in Malshiras. Pune Zilla Parishad includes it in its overview of Purandar taluka."]},
  geography:{mr:["भौगोलिक माहिती","पुरंदर तालुक्यातील माळशिरस","माळशिरस हे महाराष्ट्रातील पुणे जिल्ह्याच्या पुरंदर तालुक्यात आहे. प्रभाग नकाशा आणि स्थानिक सीमा अधिकृतरीत्या उपलब्ध झाल्यावर येथे जोडल्या जातील."],en:["Geography","Malshiras in Purandar taluka","Malshiras is in Purandar taluka, Pune district, Maharashtra. Official ward maps and Gram Panchayat boundaries will be added when published."]},
  mission:{mr:["दृष्टी व ध्येय","नागरिक केंद्रित स्थानिक प्रशासन","स्वच्छता, मूलभूत नागरी सुविधा, पारदर्शक सेवा आणि नागरिकांचा सहभाग यांना प्राधान्य देणारे स्थानिक प्रशासन उभारणे हे या पोर्टलचे माहितीपर उद्दिष्ट आहे. हे ग्रामपंचायतीने मंजूर केलेले अधिकृत ध्येयवाक्य नाही."],en:["Vision & mission","Resident-centred local administration","This portal’s informational aim is to support local administration that prioritises sanitation, essential civic amenities, transparent services and citizen participation. This is not an officially adopted Gram Panchayat mission statement."]},
  administration:{ mr:["प्रशासन","नागरिकांच्या सेवेसाठी प्रशासन","ग्रामपंचायतीमधील पदाधिकारी, अधिकारी आणि विभागांची सत्यापित माहिती येथे प्रकाशित केली जाईल. सध्या अधिकृत तपशील उपलब्ध नाहीत."],en:["Administration","Local administration at your service","Verified information about Gram Panchayat representatives, officers and departments will be published here. Official details are not available at this time."] },
  "ward-information":{mr:["प्रभाग माहिती","प्रभागनिहाय सेवा","प्रभाग सीमा, क्रमांक आणि प्रभागनिहाय प्रतिनिधींची पडताळलेली माहिती ग्रामपंचायतीकडून प्रकाशित झाल्यावर येथे दिली जाईल."],en:["Ward information","Services by ward","Verified ward boundaries, numbers and ward representative information will be added when published by the Gram Panchayat."]},
  services:{mr:["नागरिक सेवा","नागरी सेवांची माहिती","मालमत्ता कर, जन्म-मृत्यू नोंदणी, तक्रारी आणि इतर नागरी सेवांबाबत अधिकृत प्रक्रिया प्रकाशित झाल्यावर येथे उपलब्ध होतील. अधिकृत ऑनलाइन सेवा सध्या जोडलेली नाही."],en:["Citizen services","Information on civic services","Official processes for property tax, birth and death registration, grievances and other municipal services will be published here when available. Verified online services are not currently connected."]},
  development:{mr:["विकास","गावाचा विकास आणि पायाभूत सुविधा","ग्रामपंचायतीचे अधिकृत विकास प्रकल्प, निविदा आणि प्रगतीविषयक माहिती प्रकाशित झाल्यावर येथे दिली जाईल."],en:["Development","Village development and infrastructure","Official Gram Panchayat projects, tenders and progress updates will be shared here when published."]},
  projects:{mr:["विकास प्रकल्प","अधिकृत प्रकल्प माहिती","मंजूर, सुरू आणि पूर्ण झालेल्या प्रकल्पांची माहिती, खर्च व प्रगती अहवाल ग्रामपंचायतीकडून अधिकृतरीत्या प्रसिद्ध झाल्यावर येथे दिले जातील."],en:["Development projects","Official project information","Approved, ongoing and completed project details, expenditure and progress reports will be listed here when officially published by the Gram Panchayat."]},
  schemes:{mr:["शासकीय योजना","नागरिकांसाठी शासकीय योजना","केंद्र व महाराष्ट्र शासनाच्या ग्रामीण योजनांची माहिती, पात्रता आणि अधिकृत अर्ज दुवे पडताळणीनंतर येथे दिले जातील."],en:["Government schemes","Schemes for residents","Information on rural schemes from the central and Maharashtra governments, eligibility and official application links will be listed here after verification."]},
  notices:{mr:["सूचना व बातम्या","ग्रामपंचायत सूचना","माळशिरस ग्रामपंचायतीच्या सूचना आणि पुणे जिल्हा प्रशासनाचे संबंधित दुवे."],en:["Notices & news","Gram Panchayat notices","Notices from Malshiras Gram Panchayat and related links from Pune district administration."]},
  contact:{mr:["संपर्क","आमच्याशी संपर्क साधा","माळशिरस ग्रामपंचायतीचे ठिकाण आणि पंचायत समिती पुरंदरचा अधिकृत दुवा खाली दिला आहे."],en:["Contact","Get in touch","Find the location of Malshiras Gram Panchayat and the official Purandar Panchayat Samiti page below."]},
  "birth-certificate":{mr:["जन्म प्रमाणपत्र","जन्म नोंदणी आणि प्रमाणपत्र","जन्म नोंदणी व प्रमाणपत्रासाठी कार्यालयाशी कसा संपर्क साधायचा आणि कोणते तपशील विचारले जाऊ शकतात, याची माहिती खाली दिली आहे."],en:["Birth certificate","Birth registration and certificate","Find out how to contact the office about birth registration and which details it may request."]},
  "death-certificate":{mr:["मृत्यू प्रमाणपत्र","मृत्यू नोंद व दाखला","मृत्यू नोंदणी आणि प्रमाणपत्रासाठीची अधिकृत प्रक्रिया, कागदपत्रे व शुल्क ग्रामपंचायत कार्यालयाकडून निश्चित करून येथे दिली जातील."],en:["Death certificate","Death registration and certificate","The official process, documents and fees for death registration and certificates will be published after confirmation with the Gram Panchayat office."]},
  "marriage-registration":{mr:["विवाह नोंदणी","विवाह नोंदणी सेवा","विवाह नोंदणीसाठी कोणती स्थानिक संस्था सक्षम आहे आणि अर्जाची प्रक्रिया काय आहे, याची पुष्टी झाल्यावर अधिकृत माहिती येथे दिली जाईल."],en:["Marriage registration","Marriage registration service","Official information will be added after confirming which local authority handles the registration and what application process applies."]},
  tax:{mr:["कर व शुल्क","मालमत्ता कर आणि शुल्क","कर भरण्यासाठी पडताळलेला अधिकृत ऑनलाइन दुवा सध्या उपलब्ध नाही. अधिकृत माहिती मिळेपर्यंत कृपया अनधिकृत माध्यमातून देयक भरू नका."],en:["Taxes & fees","Property tax and fees","A verified official online payment link is not currently available. Please wait for official information before making a payment through any online service."]},
  permissions:{mr:["परवाने व बांधकाम","व्यापार परवाने आणि बांधकाम परवानगी","अर्जाची प्रक्रिया व आवश्यक कागदपत्रे अधिकृतरीत्या निश्चित झाल्यावर येथे उपलब्ध होतील."],en:["Licences & building permissions","Trade licences and building permissions","Application steps and required documents will be available here when officially confirmed."]},
  "water-sanitation":{mr:["पाणी व स्वच्छता","नागरी सुविधा","पाणीपुरवठा, स्वच्छता आणि कचरा व्यवस्थापनाबाबतची माहिती आणि कार्यालयीन संपर्क तपशील उपलब्ध झाल्यावर येथे दिले जातील."],en:["Water & sanitation","Civic amenities","Information and office contacts for water supply, sanitation and waste management will be shared here when available."]},
  complaints:{mr:["तक्रार नोंदणी","नागरी तक्रार किंवा अभिप्राय पाठवा","हा फॉर्म सध्या स्थानिक पूर्वावलोकनासाठी आहे. तक्रारी पाठवणारी सुरक्षित शासकीय प्रणाली जोडलेली नाही; कृपया येथे वैयक्तिक किंवा संवेदनशील माहिती भरू नका."],en:["Grievances","Send a civic concern or feedback","This form is currently a local preview. A secure government system for receiving submissions is not connected; please do not enter personal or sensitive information here."]},
  "application-status":{mr:["अर्ज स्थिती","अर्जाची स्थिती तपासा","सुरक्षित अर्ज-स्थिती प्रणाली उपलब्ध झाल्यावर येथे जोडली जाईल."],en:["Application status","Check an application","A secure application tracking service will be connected here when available."]},
  feedback:{mr:["अभिप्राय","आपले मत कळवा","हा फॉर्म सध्या पूर्वावलोकनापुरता आहे. सबमिशन साठवले किंवा ग्रामपंचायतीकडे पाठवले जात नाही."],en:["Feedback","Share your feedback","This form is currently a preview. Submissions are not stored or sent to the Gram Panchayat."]},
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
  const [label, title, description] = (content[page] ?? fallback)[lang];
  const mr = lang === "mr";
  const formPage = page === "complaints" || page === "feedback";

  return (
    <div className="municipal-site municipal-interior" lang={lang}>
      <a className="skip-link" href="#main">{mr ? "मुख्य मजकुराकडे जा" : "Skip to main content"}</a>
      <MunicipalHeader lang={lang} onToggleLanguage={switchLang} />
      <main id="main" tabIndex={-1} className={`inner-page inner-page-${page}`}>
        <header className="inner-hero">
          <div className="site-container">
            <nav className="breadcrumbs" aria-label={mr ? "पृष्ठाचा मार्ग" : "Breadcrumb"}>
              <Link to="/">{mr ? "मुख्यपृष्ठ" : "Home"}</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{label}</span>
            </nav>
            <h1>{title}</h1>
          </div>
        </header>
        <div className={`site-container inner-content inner-content-${page}`}>
          <article className={`content-card content-card-${page}`}>
            <p className="content-lead">{description}</p>
            <MalshirasFacts page={page} lang={lang} />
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
            {formPage && <CitizenPreviewForm key={page} lang={lang} />}
          </article>
          <PageSidebar page={page} lang={lang} />
        </div>
      </main>
      <MunicipalFooter lang={lang} />
    </div>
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
 return <section className="certificate-guide"><div className="certificate-status"><span className="status-dot"/><div><strong>{mr?"ऑनलाइन अर्ज सेवा अद्याप उपलब्ध नाही":"Online application is not available here yet"}</strong><p>{mr?"हा माहितीपर नमुना आहे. कोणतीही वैयक्तिक माहिती मागवली किंवा पाठवली जात नाही.":"This is an information guide. It does not collect or submit personal information."}</p></div></div><h2>{mr?"अर्ज प्रक्रिया":"Application process"}</h2><ol className="certificate-steps">{steps.map((step,i)=><li key={step}><b>0{i+1}</b><span>{step}</span></li>)}</ol><h2>{mr?"कार्यालयाकडून विचारले जाऊ शकणारे तपशील":"Details the office may request"}</h2><div className="certificate-details">{details.map(item=><span key={item}><CheckCircle2 size={16}/>{item}</span>)}</div><p className="certificate-note">{mr?"कागदपत्रांची यादी, पात्रता, अर्ज शुल्क आणि वेळमर्यादा कार्यालयाकडून खात्री करून घ्या. या पोर्टलवर पेमेंटची सुविधा नाही.":"Confirm documents, eligibility, application fee and processing time with the office. This portal does not accept payments."}</p></section>;
}

function BirthCertificateFormPreview({lang}:{lang:"mr"|"en"}){
 const mr=lang==="mr";
 const fields=mr?[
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
  const pages = relatedPages[page] ?? ["services", "application-status", "contact"];

  return (
    <aside className="content-aside">
      <nav aria-labelledby="related-pages">
        <h2 id="related-pages">{mr ? "संबंधित दुवे" : "Related pages"}</h2>
        {pages.filter((slug) => slug !== page).map((slug) => (
          <Link to="/$page" params={{ page: slug }} key={slug}>
            {content[slug][lang][0]}<ArrowRight size={16} />
          </Link>
        ))}
      </nav>
    </aside>
  );
}
