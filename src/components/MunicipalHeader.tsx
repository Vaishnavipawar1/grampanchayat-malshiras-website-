import { useState, type PointerEvent } from "react";
import { ArrowRight, ChevronDown, Languages, Menu, X } from "lucide-react";
import { useLocalDemo } from "../hooks/use-municipal-content";

type Props = { lang: "mr" | "en"; onToggleLanguage: () => void };

const links = {
  mr: ["मुख्यपृष्ठ", "ग्रामपंचायत", "प्रशासन", "नागरिक सेवा", "विकास", "योजना", "सूचना व बातम्या", "संपर्क", "ऑनलाइन सेवा"],
  en: ["Home", "Gram Panchayat", "Administration", "Citizen Services", "Development", "Schemes", "Notices & News", "Contact", "Online Services"],
};
const groups = {
  mr: [
    [],
    [["माहिती", "/about"], ["गावाची निर्देशिका", "/village-directory"], ["आदर्श तक्ता", "/ideal-dashboard"], ["इतिहास", "/history"], ["भौगोलिक माहिती", "/geography"], ["दृष्टी व ध्येय", "/mission"], ["प्रभाग माहिती", "/ward-information"]],
    [["प्रशासन परिचय", "/administration"], ["लोकप्रतिनिधी", "/administration#representatives"], ["विभाग", "/administration#departments"], ["कर्मचारी निर्देशिका", "/administration#staff"]],
    [["सर्व नागरिक सेवा", "/services"], ["दाखले", "/certificates"], ["जन्म प्रमाणपत्र", "/birth-certificate"], ["मृत्यू प्रमाणपत्र", "/death-certificate"], ["विवाह नोंदणी", "/marriage-registration"], ["तक्रार नोंदणी", "/complaints"], ["अर्ज स्थिती", "/application-status"], ["कर व शुल्क", "/tax"]],
    [["विकास माहिती", "/development"], ["प्रकल्प", "/projects"], ["पाणी व स्वच्छता", "/water-sanitation"], ["परवाने व बांधकाम", "/permissions"]],
    [["योजना परिचय", "/schemes"], ["केंद्र शासन योजना", "/schemes#central"], ["महाराष्ट्र शासन योजना", "/schemes#state"]],
    [["सर्व सूचना", "/notices"], ["सार्वजनिक सूचना", "/notices#public"], ["निविदा", "/notices#tenders"], ["भरती", "/notices#recruitment"]],
    [["संपर्क माहिती", "/contact"], ["अभिप्राय", "/feedback"]],
    [["सर्व ऑनलाइन सेवा", "/services"], ["जन्म प्रमाणपत्र अर्ज", "/birth-certificate"], ["तक्रार नोंदवा", "/complaints"]],
  ],
  en: [
    [],
    [["Overview", "/about"], ["Village directory", "/village-directory"], ["Village dashboard", "/ideal-dashboard"], ["History", "/history"], ["Geography", "/geography"], ["Vision & mission", "/mission"], ["Ward information", "/ward-information"]],
    [["Administration overview", "/administration"], ["Representatives", "/administration#representatives"], ["Departments", "/administration#departments"], ["Staff directory", "/administration#staff"]],
    [["All citizen services", "/services"], ["Certificates", "/certificates"], ["Birth certificate", "/birth-certificate"], ["Death certificate", "/death-certificate"], ["Marriage registration", "/marriage-registration"], ["Register a grievance", "/complaints"], ["Application status", "/application-status"], ["Taxes & fees", "/tax"]],
    [["Development overview", "/development"], ["Projects", "/projects"], ["Water & sanitation", "/water-sanitation"], ["Licences & building", "/permissions"]],
    [["Schemes overview", "/schemes"], ["Central government schemes", "/schemes#central"], ["Maharashtra schemes", "/schemes#state"]],
    [["All notices", "/notices"], ["Public notices", "/notices#public"], ["Tenders", "/notices#tenders"], ["Recruitment", "/notices#recruitment"]],
    [["Contact information", "/contact"], ["Feedback", "/feedback"]],
    [["All online services", "/services"], ["Birth certificate application", "/birth-certificate"], ["Register a grievance", "/complaints"]],
  ],
};

function isDesktopHover(event: PointerEvent<HTMLDetailsElement>) {
  return event.pointerType === "mouse" && !window.matchMedia("(max-width: 850px)").matches;
}

export function MunicipalHeader({ lang, onToggleLanguage }: Props) {
  const [open, setOpen] = useState(false);
  const mr = lang === "mr";
  const demo = useLocalDemo();

  return (
    <>
      {demo && <div role="note" className="public-demo-banner"><div className="site-container">{mr ? "वेबसाइटचा नमुना · काही नोंदी आणि रकमा काल्पनिक आहेत." : "Website demo · Some records and amounts are fictional."}<a href="/admin">{mr ? "माहिती संपादित करा" : "Edit sample content"}</a></div></div>}
      <div className="utility-bar">
        <div className="site-container utility-inner">
          <span>{mr ? "महाराष्ट्र शासन | पुणे जिल्हा" : "Government of Maharashtra | Pune District"}</span>
          <div className="utility-right">
            <span>{mr ? "कार्यालयीन वेळ: अधिकृत तपशील उपलब्ध नाहीत" : "Office hours: Official details not published"}</span>
            <button className="language-toggle" type="button" onClick={onToggleLanguage} aria-label={mr ? "Switch language to English" : "भाषा मराठीमध्ये बदला"}>
              <Languages size={15} />{mr ? "मराठी | EN" : "English | मराठी"}
            </button>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="site-container header-main">
          <a className="brand" href="/" aria-label={mr ? "माळशिरस ग्रामपंचायत मुख्यपृष्ठ" : "Malshiras Gram Panchayat home"}>
            <img className="header-logo" src="/malshiras-logo.png" width={48} height={48} alt="" />
            <span><strong>ग्रामपंचायत माळशिरस</strong><small>Malshiras Gram Panchayat <i>·</i> Purandar, Pune</small></span>
          </a>
          <div className="header-actions">
            <a className="header-service" href="/services">{links[lang][8]}<ArrowRight size={16} /></a>
            <button className="menu-toggle" type="button" onClick={() => setOpen((current) => !current)} aria-label={open ? (mr ? "मेनू बंद करा" : "Close menu") : (mr ? "मेनू उघडा" : "Open menu")} aria-expanded={open} aria-controls="municipal-nav">
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <nav id="municipal-nav" className={`main-nav ${open ? "is-open" : ""}`} aria-label={mr ? "मुख्य नेव्हिगेशन" : "Main navigation"}>
          <div className="site-container nav-inner">
            {links[lang].map((label, index) => index === 0 ? (
              <a href="/" key="/" onClick={() => setOpen(false)}>{label}</a>
            ) : (
              <details
                className="nav-menu"
                name="municipal-nav-group"
                key={label}
                onPointerEnter={(event) => {
                  if (isDesktopHover(event)) event.currentTarget.open = true;
                }}
                onPointerLeave={(event) => {
                  if (!isDesktopHover(event)) return;
                  const menu = event.currentTarget;
                  if (!menu.querySelector(".nav-dropdown")?.contains(document.activeElement)) menu.open = false;
                }}
                onBlur={(event) => {
                  const menu = event.currentTarget;
                  if (!menu.contains(event.relatedTarget)) menu.open = false;
                }}
                onKeyDown={(event) => {
                  const menu = event.currentTarget;
                  if (event.key !== "Escape" || !menu.open) return;
                  event.preventDefault();
                  menu.querySelector("summary")?.focus();
                  menu.open = false;
                }}
              >
                <summary>{label}<ChevronDown size={13} aria-hidden="true" /></summary>
                <div className="nav-dropdown">
                  {groups[lang][index]?.map(([child, path]) => (
                    <a href={path} key={`${path}-${child}`} onClick={() => setOpen(false)}>
                      {child}<ArrowRight size={13} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}
