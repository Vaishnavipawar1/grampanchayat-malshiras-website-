import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight, ArrowUpRight, Building2, CalendarDays, ClipboardList,
  Droplets, ExternalLink, FileCheck, FileText, Globe, Landmark, MapPin,
  Megaphone, MessageSquareText, PhoneCall, ReceiptText, Users, WalletCards,
} from "lucide-react";
import civicRoad from "../assets/illustrative-civic-road.jpg";
import storyCoverDesktop from "../assets/malshiras-story/01-malshiras-hills-1600.webp";
import storyCoverMobile from "../assets/malshiras-story/01-malshiras-hills-720.webp";
import { noticeAnchors } from "../components/NoticeBoard";
import { MalshirasScrollStory } from "../components/MalshirasScrollStory";
import { MunicipalFooter } from "../components/MunicipalFooter";
import { MunicipalHeader } from "../components/MunicipalHeader";
import { MunicipalOfficials } from "../components/MunicipalOfficials";
import { VillageProgress } from "../components/VillageProgress";
import { entryTitle } from "../components/MunicipalRecords";
import { usePublicNotices, usePublicVillage } from "../hooks/use-municipal-content";
import { noticeAnchor } from "../lib/municipal-content";
import { useMunicipalLanguage } from "../hooks/use-municipal-language";
import { aapleSarkar, censusSource, malshirasAddress, malshirasCodes, villageCensus } from "../lib/malshiras";

const templeHillSource = "https://commons.wikimedia.org/wiki/File:Bhuleshwar_Temple_Malsiras_Pune_longShot.jpg";
const templeHillLicense = "https://creativecommons.org/licenses/by-sa/3.0/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "माळशिरस ग्रामपंचायत | Malshiras Gram Panchayat" },
      { name: "description", content: "माळशिरस ग्रामपंचायतीची नागरिक माहिती, सेवा, सूचना आणि विकास उपक्रम." },
      { property: "og:title", content: "माळशिरस ग्रामपंचायत | Malshiras Gram Panchayat" },
      { property: "og:description", content: "ता. पुरंदर, जि. पुणे · नागरिक सेवा, ग्रामपंचायतीच्या सूचना आणि गावाची माहिती." },
      { name: "robots", content: "index, follow" },
    ],
    links: [
      { rel: "stylesheet", href: "/municipal-home.css?v=15" },
      { rel: "stylesheet", href: "/malshiras-story.css?v=7" },
      { rel: "preload", as: "image", href: storyCoverDesktop, media: "(min-width: 768px)" },
      { rel: "preload", as: "image", href: storyCoverMobile, media: "(max-width: 767px)" },
    ],
  }),
  component: Home,
});

const copy = {
  mr: {
    skip: "मुख्य मजकुराकडे जा",
    services: "नागरिक सेवा",
    notices: "सूचना व बातम्या",
    image: "प्रातिनिधिक छायाचित्र",
    temple: "माळशिरसहून दिसणारी भुलेश्वर मंदिराची टेकडी",
    photoLicense: "परवाना",
    serviceLead: "दाखले, परवाने आणि दैनंदिन नागरी सेवांची माहिती मिळवा.",
    allServices: "सर्व सेवा पहा",
    serviceItems: {
      birth: ["जन्म प्रमाणपत्र", "जन्म नोंदणी व दाखल्यासाठी मार्गदर्शन"],
      death: ["मृत्यू प्रमाणपत्र", "मृत्यू नोंदणी व दाखल्यासाठी मार्गदर्शन"],
      tax: ["घरपट्टी व पाणीपट्टी", "देय रक्कम आणि UPI पेमेंट"],
      permissions: ["परवाने व बांधकाम", "व्यापार परवाने आणि बांधकाम परवानगी"],
      water: ["पाणी व स्वच्छता", "पाणीपुरवठा आणि स्वच्छता सेवा"],
      status: ["अर्जाची स्थिती", "अर्जाबाबत चौकशी करण्याची माहिती"],
    },
    noNotices: "सध्या प्रकाशित सूचना उपलब्ध नाहीत.",
    noticeItems: ["सार्वजनिक सूचना", "निविदा", "भरती व परिपत्रके"],
    allNotices: "सर्व सूचना पहा",
    online: "शासकीय ऑनलाइन सुविधा",
    onlineItems: {
      services: ["आपले सरकार सेवा पोर्टल", "दाखले आणि इतर शासकीय सेवांसाठी अर्ज करा व अर्जाची स्थिती तपासा."],
      grievances: ["आपले सरकार तक्रार निवारण", "शासकीय सेवेसंदर्भात तक्रार नोंदवा आणि तिची स्थिती तपासा."],
    },
    help: "आपत्कालीन मदत",
    emergency: "पोलीस, अग्निशमन आणि रुग्णवाहिका",
    call: "११२ वर कॉल करा",
    helplines: "पुणे जिल्ह्याच्या हेल्पलाइन",
    helplineUrl: "https://pune.gov.in/हेल्पलाईन/",
    municipal: "ग्रामपंचायतीची माहिती",
    municipalItems: {
      administration: ["प्रशासन", "पदाधिकारी, विभाग आणि कार्यालयाची माहिती"],
      wards: ["प्रभाग माहिती", "प्रभागनिहाय माहितीसाठी संदर्भ"],
      schemes: ["शासकीय योजना", "केंद्र व राज्य शासनाच्या योजनांविषयी"],
    },
    development: "गावाचा विकास आणि पायाभूत सुविधा",
    developmentItems: {
      projects: ["विकास प्रकल्प", "प्रस्तावित, सुरू आणि पूर्ण प्रकल्पांची नोंद"],
      water: ["पाणीपुरवठा व स्वच्छता", "नागरी सुविधा आणि चौकशीची माहिती"],
      tenders: ["निविदा सूचना", "ग्रामपंचायतीच्या निविदांसाठी सूचना फलक"],
    },
    about: "माळशिरसची ओळख",
    story: "माळशिरस हे पुणे जिल्ह्यातील पुरंदर तालुक्यातील गाव आहे. माळशिरस ग्रामपंचायत पंचायत समिती पुरंदरच्या कार्यक्षेत्रात येते.",
    heritage: "गावाजवळच्या टेकडीवर श्री क्षेत्र भुलेश्वर हे शिवमंदिर आहे. मंदिरातील दगडी कोरीवकाम आणि शिल्पे हा गावाच्या सांस्कृतिक वारशाचा भाग आहे.",
    facts: [["जिल्हा", "पुणे"], ["तालुका", "पुरंदर"]],
    panchayatCode: "ग्रामपंचायत कोड",
    populationLabel: "लोकसंख्या · जनगणना २०११",
    aboutLink: "माळशिरसबद्दल अधिक",
    photoCredits: "छायाचित्रांचे श्रेय",
    contact: "ग्रामपंचायत कार्यालयाशी संपर्क",
    address: malshirasAddress.mr,
    contactLink: "संपर्क तपशील पहा",
  },
  en: {
    skip: "Skip to main content",
    services: "Citizen services",
    notices: "Notices & news",
    image: "Illustrative regional photograph",
    temple: "Bhuleshwar Temple hill seen from Malshiras",
    photoLicense: "Licence",
    serviceLead: "Find information on certificates, permissions and everyday civic services.",
    allServices: "View all services",
    serviceItems: {
      birth: ["Birth certificate", "Guidance on birth registration and certificates"],
      death: ["Death certificate", "Guidance on death registration and certificates"],
      tax: ["Property and water tax", "Check dues and pay by UPI"],
      permissions: ["Licences & building", "Trade licences and building permissions"],
      water: ["Water & sanitation", "Water supply and sanitation services"],
      status: ["Application status", "Find out how to enquire about an application"],
    },
    noNotices: "There are no published notices at this time.",
    noticeItems: ["Public notices", "Tenders", "Recruitment & circulars"],
    allNotices: "View all notices",
    online: "Online government services",
    onlineItems: {
      services: ["Aaple Sarkar Services", "Apply for certificates and other government services, and track your application."],
      grievances: ["Aaple Sarkar Grievances", "File a complaint about a government service and track its progress."],
    },
    help: "Emergency help",
    emergency: "Police, fire and ambulance",
    call: "Call 112",
    helplines: "Pune district helplines",
    helplineUrl: "https://pune.gov.in/en/helpline/",
    municipal: "Municipal information",
    municipalItems: {
      administration: ["Administration", "Representatives, departments and office information"],
      wards: ["Ward information", "Information about municipal wards"],
      schemes: ["Government schemes", "Central and state government schemes"],
    },
    development: "Village development and infrastructure",
    developmentItems: {
      projects: ["Development projects", "Register of proposed, ongoing and completed projects"],
      water: ["Water supply & sanitation", "Civic services and where to direct enquiries"],
      tenders: ["Tender notices", "The Gram Panchayat’s notice board for tenders"],
    },
    about: "About Malshiras",
    story: "Malshiras is a village in Purandar taluka, Pune district. Its Gram Panchayat falls within the area served by the Purandar Panchayat Samiti.",
    heritage: "Shri Kshetra Bhuleshwar, a Shiva temple on a hill near the village, is known for its stone carvings and sculptures.",
    facts: [["District", "Pune"], ["Taluka", "Purandar"]],
    panchayatCode: "Gram Panchayat code",
    populationLabel: "Population · 2011 Census",
    aboutLink: "More about Malshiras",
    photoCredits: "Photo credits",
    contact: "Contact the Gram Panchayat office",
    address: malshirasAddress.en,
    contactLink: "View contact details",
  },
} as const;

const services = [
  { id: "birth", href: "/birth-certificate", Icon: FileCheck },
  { id: "death", href: "/death-certificate", Icon: FileText },
  { id: "tax", href: "/tax", Icon: ReceiptText },
  { id: "permissions", href: "/permissions", Icon: Building2 },
  { id: "water", href: "/water-sanitation", Icon: Droplets },
  { id: "status", href: "/application-status", Icon: ClipboardList },
] as const;
const information = [
  { id: "administration", href: "/administration", Icon: Landmark },
  { id: "wards", href: "/ward-information", Icon: MapPin },
  { id: "schemes", href: "/schemes", Icon: WalletCards },
] as const;
const governmentPortals = [
  { id: "services", href: aapleSarkar, Icon: Globe },
  { id: "grievances", href: "https://grievances.maharashtra.gov.in/", Icon: MessageSquareText },
] as const;
const developmentLinks = [
  { id: "projects", href: "/development", Icon: Building2 },
  { id: "water", href: "/water-sanitation", Icon: Droplets },
  { id: "tenders", href: "/notices#tenders", Icon: ClipboardList },
] as const;

function Home() {
  const [lang, switchLanguage] = useMunicipalLanguage();
  const village = usePublicVillage();
  const notices = usePublicNotices();
  const t = copy[lang];
  const locale = lang === "mr" ? "mr-IN" : "en-IN";

  return (
    <div className="municipal-site municipal-home" lang={lang}>
      <a className="skip-link" href="#main">{t.skip}</a>
      <div className="home-story-site-header">
        <MunicipalHeader lang={lang} onToggleLanguage={switchLanguage} />
      </div>
      <main id="main" tabIndex={-1}>
        <MalshirasScrollStory lang={lang} />

        <MunicipalOfficials lang={lang} />

        <VillageProgress lang={lang} data={village} />

        <section id="about-town" className="home-about-band" aria-labelledby="about-title" tabIndex={-1}>
          <div className="site-container home-about">
            <figure>
              <img src={storyCoverDesktop} alt={t.temple} width={1600} height={900} loading="lazy" />
              <figcaption className="home-about-caption">{t.temple} · <a href={templeHillSource}>Amit Chippa</a> · <a href={templeHillLicense}>{t.photoLicense}</a></figcaption>
            </figure>
            <div>
              <header className="home-section-heading"><h2 id="about-title">{t.about}</h2></header>
              <p>{t.story}</p>
              <p>{t.heritage}</p>
              <dl className="home-facts">
                {t.facts.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
                <div><dt>{t.panchayatCode}</dt><dd>{malshirasCodes.panchayat.toLocaleString(locale, { useGrouping: false })}</dd></div>
                <div>
                  <dt><a href={village ? "/ideal-dashboard" : censusSource}>{village ? villageCensus.population[lang] : t.populationLabel}</a></dt>
                  <dd>{(village?.profile.population ?? villageCensus.population.value).toLocaleString(locale)}</dd>
                </div>
              </dl>
              <a className="home-link" href="/about">{t.aboutLink}<ArrowRight size={17} /></a>
              <a className="home-photo-credits" href="/village-directory">{lang === "mr" ? "गावाची निर्देशिका" : "Village directory"}</a>
              <a className="home-photo-credits" href="/about#photo-credits">{t.photoCredits}</a>
            </div>
          </div>
        </section>

        <div className="site-container home-overview">
          <section id="citizen-services" className="home-services" aria-labelledby="services-title" tabIndex={-1}>
            <header className="home-section-heading">
              <h2 id="services-title">{t.services}</h2>
              <p>{t.serviceLead}</p>
            </header>
            <div className="home-service-grid">
              {services.map(({ id, href, Icon }) => (
                <a className="home-service-card" href={href} key={href}>
                  <span className="home-icon"><Icon size={20} /></span>
                  <div>
                    <h3>{t.serviceItems[id][0]}</h3>
                    <p>{t.serviceItems[id][1]}</p>
                  </div>
                  <ArrowUpRight className="home-card-arrow" size={16} />
                </a>
              ))}
            </div>
            <a className="home-link" href="/services">{t.allServices}<ArrowRight size={17} /></a>
          </section>

          <section id="public-notices" className="home-notices" aria-labelledby="notices-title" tabIndex={-1}>
            <header>
              <Megaphone size={21} />
              <h2 id="notices-title">{t.notices}</h2>
            </header>
            <div className="home-notice-body">
              {!notices.data?.length && <p className="home-notice-status"><CalendarDays size={19} />{notices.isError
                ? (lang === "mr" ? "सूचना लोड करता आल्या नाहीत." : "Could not load notices.")
                : notices.isPending ? (lang === "mr" ? "सूचना लोड होत आहेत…" : "Loading notices…") : t.noNotices}</p>}
              <ul>
                {notices.data?.slice(0, 3).map((notice) => (
                  <li key={notice.id}><a href={`/notices#${noticeAnchor(notice.detail)}`}>{entryTitle(notice, lang)}<ArrowUpRight size={16} /></a></li>
                ))}
                {t.noticeItems.map((label, index) => (
                  <li key={label}>
                    <a href={`/notices#${noticeAnchors[index]}`}>{label}<ArrowUpRight size={16} /></a>
                  </li>
                ))}
              </ul>
              <a className="home-link" href="/notices">{t.allNotices}<ArrowRight size={17} /></a>
            </div>
          </section>
        </div>

        <div className="site-container home-resources">
          <section className="home-portals" aria-labelledby="online-title">
            <header className="home-section-heading"><h2 id="online-title">{t.online}</h2></header>
            <div className="home-portal-grid">
              {governmentPortals.map(({ id, href, Icon }) => (
                <a className="home-portal-card" href={href} key={href}>
                  <span className="home-icon"><Icon size={22} aria-hidden="true" /></span>
                  <ExternalLink className="home-portal-external" size={16} aria-hidden="true" />
                  <h3>{t.onlineItems[id][0]}</h3>
                  <p>{t.onlineItems[id][1]}</p>
                </a>
              ))}
            </div>
          </section>
          <section className="home-emergency" aria-labelledby="help-title">
            <span className="home-icon"><PhoneCall size={21} aria-hidden="true" /></span>
            <div>
              <h2 id="help-title">{t.help}</h2>
              <p>{t.emergency}</p>
              <a className="home-emergency-call" href="tel:112">{t.call}</a>
            </div>
            <a className="home-emergency-directory" href={t.helplineUrl}>
              {t.helplines}<ExternalLink size={15} aria-hidden="true" />
            </a>
          </section>
        </div>

        <section className="home-information" aria-labelledby="information-title">
          <div className="site-container">
            <header className="home-section-heading"><h2 id="information-title">{t.municipal}</h2></header>
            <div className="home-information-grid">
              {information.map(({ id, href, Icon }) => (
                <a className="home-info-card" key={href} href={href}>
                  <span className="home-icon"><Icon size={22} /></span>
                  <h3>{t.municipalItems[id][0]}</h3>
                  <p>{t.municipalItems[id][1]}</p>
                  <ArrowUpRight className="home-card-arrow" size={17} />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="site-container home-development" aria-labelledby="development-title">
          <figure>
            <img src={civicRoad} alt="" loading="lazy" />
            <figcaption className="home-photo-label">{t.image}</figcaption>
          </figure>
          <div className="home-development-body">
            <header className="home-section-heading"><h2 id="development-title">{t.development}</h2></header>
            <ul>
              {developmentLinks.map(({ id, href, Icon }) => (
                <li key={href}>
                  <a href={href}>
                    <span className="home-icon"><Icon size={20} aria-hidden="true" /></span>
                    <span><strong>{t.developmentItems[id][0]}</strong><small>{t.developmentItems[id][1]}</small></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="home-contact" aria-labelledby="contact-title">
          <div className="site-container home-contact-inner">
            <span className="home-icon"><Users size={25} /></span>
            <div>
              <h2 id="contact-title">{t.contact}</h2>
              <p>{t.address}</p>
            </div>
            <a className="home-button home-button-secondary" href="/contact">{t.contactLink}<ArrowRight size={17} /></a>
          </div>
        </section>
      </main>

      <MunicipalFooter lang={lang} />
    </div>
  );
}
