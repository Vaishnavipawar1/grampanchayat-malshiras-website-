import { Landmark } from "lucide-react";
import { purandarSource } from "../lib/malshiras";

const footer = {
  mr: {
    note: "हे पोर्टल विकसित होत आहे. अधिकृत माहिती उपलब्ध झाल्यावर अद्ययावत केली जाईल.",
    labels: ["नागरिक सेवा", "सूचना व बातम्या", "संपर्क", "पंचायत समिती पुरंदर", "प्रशासन पूर्वावलोकन"],
    rights: "सर्व हक्क राखीव",
  },
  en: {
    note: "This portal is under development. Content will be updated as verified information becomes available.",
    labels: ["Citizen services", "Notices & news", "Contact", "Purandar Panchayat Samiti", "Admin preview"],
    rights: "All rights reserved",
  },
};

const paths = ["/services", "/notices", "/contact", purandarSource, "/admin"];

export function MunicipalFooter({ lang }: { lang: "mr" | "en" }) {
  const copy = footer[lang];

  return (
    <footer className="site-footer">
      <div className="site-container footer-main">
        <a className="brand footer-brand" href="/">
          <span className="brand-seal"><Landmark size={23} /></span>
          <span><strong>माळशिरस ग्रामपंचायत</strong><small>Malshiras Gram Panchayat</small></span>
        </a>
        <p>{copy.note}</p>
        <div className="footer-nav">
          {paths.map((path, index) => (
            <a key={path} href={path} className={path === "/admin" ? "footer-admin-link" : undefined}>
              {copy.labels[index]}
            </a>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <div className="site-container"><span>© {new Date().getFullYear()} Malshiras Gram Panchayat. {copy.rights}.</span></div>
      </div>
    </footer>
  );
}
