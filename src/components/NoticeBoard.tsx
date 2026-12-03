import { BriefcaseBusiness, ClipboardList, ExternalLink, Megaphone } from "lucide-react";
import { purandarSource } from "../lib/malshiras";

const categories = [
  {
    id: "public", Icon: Megaphone,
    mr: { name: "सार्वजनिक सूचना", description: "जाहीर सूचना आणि ग्रामपंचायतीच्या घोषणा", empty: "सध्या ग्रामपंचायतीची कोणतीही सार्वजनिक सूचना प्रकाशित झालेली नाही.", district: "पुणे जिल्ह्याच्या सूचना पहा", path: "सूचना" },
    en: { name: "Public notices", description: "Official notices and Gram Panchayat announcements", empty: "The Gram Panchayat has no published public notices at this time.", district: "View Pune district notices", path: "notice" },
  },
  {
    id: "tenders", Icon: ClipboardList,
    mr: { name: "निविदा", description: "कामे आणि खरेदीसाठी निविदा", empty: "सध्या ग्रामपंचायतीची कोणतीही निविदा प्रकाशित झालेली नाही.", district: "पुणे जिल्ह्याच्या निविदा पहा", path: "निविदा" },
    en: { name: "Tenders", description: "Invitations for works and procurement", empty: "The Gram Panchayat has no published tenders at this time.", district: "View Pune district tenders", path: "tenders" },
  },
  {
    id: "recruitment", Icon: BriefcaseBusiness,
    mr: { name: "भरती व परिपत्रके", description: "पदभरती आणि कार्यालयीन परिपत्रके", empty: "सध्या ग्रामपंचायतीची कोणतीही भरती सूचना किंवा परिपत्रक प्रकाशित झालेले नाही.", district: "पुणे जिल्ह्याची भरती पहा", path: "भरती" },
    en: { name: "Recruitment & circulars", description: "Vacancies and office circulars", empty: "The Gram Panchayat has no published recruitment notices or circulars at this time.", district: "View Pune district recruitment", path: "recruitment" },
  },
] as const;

export const noticeAnchors = categories.map(({ id }) => id);

export function NoticeBoard({ lang }: { lang: "mr" | "en" }) {
  const mr = lang === "mr";

  return (
    <section className="page-module notice-board" aria-labelledby="notice-board-title">
      <header className="notice-board__heading">
        <Megaphone size={24} aria-hidden="true" />
        <h2 id="notice-board-title">{mr ? "सूचना फलक" : "Notice board"}</h2>
      </header>
      <nav className="notice-board__categories" aria-label={mr ? "सूचना प्रकार" : "Notice categories"}>
        {categories.map(({ id, Icon, [lang]: category }) => (
          <a className="notice-board__category" key={id} href={`#${id}`} aria-controls={id}>
            <span className="notice-board__icon"><Icon size={19} aria-hidden="true" /></span>
            <strong>{category.name}</strong>
            <span>{category.description}</span>
          </a>
        ))}
      </nav>
      <div>
        {categories.map(({ id, [lang]: category }) => (
          <section className="notice-board__panel" key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-heading`}>
            <div>
              <h3 id={`${id}-heading`}>{category.name}</h3>
              <p>{category.empty}</p>
            </div>
            <a className="notice-board__district" href={`https://pune.gov.in/${mr ? "" : "en/"}notice_category/${category.path}/`}>
              {category.district}<ExternalLink size={16} aria-hidden="true" />
            </a>
          </section>
        ))}
      </div>
      <a className="notice-board__source" href={purandarSource}>
        {mr ? "पंचायत समिती पुरंदर" : "Purandar Panchayat Samiti"}<ExternalLink size={14} aria-hidden="true" />
      </a>
    </section>
  );
}
