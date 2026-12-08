import { ArrowUpRight, Building2, CalendarDays, ClipboardList, FileText, Image, MapPin, Phone, ShieldCheck, Users, Wallet } from "lucide-react";
import { usePublicEntries, usePublicVillage } from "../hooks/use-municipal-content";
import { publicPhone, publicUrl, type MunicipalEntry } from "../lib/municipal-content";
import { municipalSections, type Language, type MunicipalSection } from "../lib/municipal-sections";
import { villageFields } from "../lib/village-dashboard";
import { villageCensus } from "../lib/malshiras";
import { VillageProgress } from "./VillageProgress";
import { MemberPortrait } from "./MemberPortrait";
import { VillagePhoto } from "./VillagePhotography";

const recordIcons = {
  directory: Building2, people: Users, service: FileText, event: CalendarDays, gallery: Image,
  finance: Wallet, notice: FileText, project: ClipboardList, village: MapPin, feedback: ShieldCheck, payment: Wallet,
};

export function MunicipalDirectory({ lang }: { lang: Language }) {
  return (
    <nav className="page-module village-directory-grid" aria-label={lang === "mr" ? "गावाची निर्देशिका" : "Village directory"}>
      {municipalSections.map((section) => (
        <a className={`village-directory-link village-directory-${section.type}`} key={section.slug} href={`/${section.slug}`}>
          <DirectoryIcon type={section.type} />
          <strong>{section[lang]}</strong><ArrowUpRight size={15} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}

function DirectoryIcon({ type }: { type: MunicipalSection["type"] }) {
  const Icon = recordIcons[type];
  return <span className="village-directory-icon"><Icon size={22} strokeWidth={1.65} aria-hidden="true" /></span>;
}

export function VillageDashboard({ lang }: { lang: Language }) {
  const data = usePublicVillage();
  const mr = lang === "mr";
  const number = new Intl.NumberFormat(mr ? "mr-IN" : "en-IN");
  const facts = data?.profile ?? { area: villageCensus.area.value / 100, population: villageCensus.population.value, income: null, properties: null, rainfall: null, cropsMr: "", cropsEn: "" };
  const crops = mr ? facts.cropsMr || facts.cropsEn : facts.cropsEn || facts.cropsMr;
  return (
    <div className="page-module">
      <h2>{mr ? "आमचं गाव" : "Our village"}</h2>
      <dl className="public-data-grid">
        {villageFields.map(({ key, [lang]: label }) => facts[key] === null ? null : (
          <div key={key}><dt>{label}</dt><dd>{number.format(facts[key])}</dd></div>
        ))}
        {crops && <div><dt>{mr ? "पिके" : "Crops"}</dt><dd>{crops}</dd></div>}
      </dl>
      {!data && <p>{mr ? "क्षेत्रफळ आणि लोकसंख्या · जनगणना २०११" : "Area and population · 2011 Census"}</p>}
      <div className="municipal-home directory-progress"><VillageProgress lang={lang} data={data} /></div>
    </div>
  );
}

export function MunicipalRecords({ section, lang, standalone }: { section: MunicipalSection; lang: Language; standalone: boolean }) {
  const { data, isError, isPending } = usePublicEntries(section);
  const mr = lang === "mr";
  const gallery = section.type === "gallery";
  if (!standalone && !data?.length && !isError) return null;
  return (
    <section className="page-module municipal-records" aria-label={section[lang]}>
      {!standalone && <h2>{section[lang]}</h2>}
      {gallery && <div className="village-gallery-featured"><VillagePhoto image="hill" lang={lang} /><VillagePhoto image="temple" lang={lang} /></div>}
      {isError && <p role="status">{mr ? "सध्या नवीन नोंदी लोड करता आल्या नाहीत." : "Could not load the latest records."}</p>}
      {standalone && !gallery && !data?.length && !isError && (
        <div className="municipal-empty-records">
          <DirectoryIcon type={section.type} />
          <p>{isPending ? (mr ? "नोंदी लोड होत आहेत…" : "Loading records…") : (mr ? "या विभागात अद्याप नोंद प्रकाशित झालेली नाही." : "No records have been published for this section yet.")}</p>
        </div>
      )}
      <MunicipalEntryList entries={data ?? []} lang={lang} type={section.type} />
    </section>
  );
}

const detailLabels = {
  proposed: { mr: "प्रस्तावित", en: "Proposed" },
  ongoing: { mr: "सुरू", en: "Ongoing" },
  completed: { mr: "पूर्ण", en: "Completed" },
  receipt: { mr: "जमा", en: "Receipt" },
  expense: { mr: "खर्च", en: "Expenditure" },
} as const;

export function entryTitle(entry: MunicipalEntry, lang: Language) {
  return lang === "mr" ? entry.titleMr || entry.titleEn : entry.titleEn || entry.titleMr;
}

function entryDate(entry: MunicipalEntry) {
  return /^\d{4}-\d{2}-\d{2}$/.test(entry.date) ? Date.parse(entry.date) : NaN;
}

function FinanceRecords({ entries, lang }: { entries: MunicipalEntry[]; lang: Language }) {
  const mr = lang === "mr";
  const locale = mr ? "mr-IN" : "en-IN";
  const dates = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" });
  const currency = new Intl.NumberFormat(locale, { style: "currency", currency: "INR" });
  return (
    <div className="municipal-finance-wrap">
      <table className="municipal-finance">
        <thead><tr>
          <th scope="col">{mr ? "नोंद" : "Entry"}</th><th scope="col">{mr ? "दिनांक" : "Date"}</th>
          <th scope="col">{mr ? "प्रकार" : "Type"}</th><th scope="col">{mr ? "रक्कम" : "Amount"}</th>
        </tr></thead>
        <tbody>{entries.map((entry) => {
          const date = entryDate(entry);
          const description = mr ? entry.bodyMr || entry.bodyEn : entry.bodyEn || entry.bodyMr;
          const href = publicUrl(entry.url);
          return <tr key={entry.id}>
            <th scope="row">
              {href ? <a href={href}>{entryTitle(entry, lang)}</a> : entryTitle(entry, lang)}
              {description && <p className="municipal-entry-text">{description}</p>}
            </th>
            <td>{Number.isFinite(date) ? <time dateTime={entry.date}>{dates.format(date)}</time> : "—"}</td>
            <td>{entry.detail === "receipt" || entry.detail === "expense" ? detailLabels[entry.detail][lang] : "—"}</td>
            <td>{entry.amount && Number.isFinite(Number(entry.amount)) ? currency.format(Number(entry.amount)) : "—"}</td>
          </tr>;
        })}</tbody>
      </table>
    </div>
  );
}

export function MunicipalEntryList({ entries, lang, type }: { entries: MunicipalEntry[]; lang: Language; type: MunicipalSection["type"] }) {
  if (!entries.length) return null;
  if (type === "finance") return <FinanceRecords entries={entries} lang={lang} />;
  const mr = lang === "mr";
  const dateFormatter = new Intl.DateTimeFormat(mr ? "mr-IN" : "en-IN", { dateStyle: "medium", timeZone: "UTC" });
  const people = type === "people";
  const events = type === "event";
  const list = events ? [...entries].sort((left, right) => (entryDate(right) || 0) - (entryDate(left) || 0)) : entries;
  return (
    <ul className={`municipal-entry-list municipal-entry-list-${type}${people ? " member-grid" : ""}`} role="list">
      {list.map((entry) => {
        const title = entryTitle(entry, lang);
        const body = mr ? entry.bodyMr || entry.bodyEn : entry.bodyEn || entry.bodyMr;
        const place = mr ? entry.placeMr || entry.placeEn : entry.placeEn || entry.placeMr;
        const date = entryDate(entry);
        const detail = detailLabels[entry.detail as keyof typeof detailLabels]?.[lang];
        const phone = publicPhone(entry.phone);
        const href = publicUrl(entry.url);
        const photo = publicUrl(entry.photoUrl);
        return (
          <li key={entry.id} className={`municipal-entry${people ? " member-card" : ""}`}>
            {type === "gallery" && href && <img src={href} alt={title} loading="lazy" />}
            {type === "directory" && <div className="facility-visual">{photo ? <img src={photo} alt="" loading="lazy" /> : <DirectoryIcon type={type} />}</div>}
            {type === "service" && <DirectoryIcon type={type} />}
            {events && <div className="event-date">{Number.isFinite(date) ? <time dateTime={entry.date}>{dateFormatter.format(date)}</time> : <CalendarDays size={22} aria-hidden="true" />}</div>}
            {people && <MemberPortrait name={title} {...(photo ? { src: photo } : {})} />}
            <div className="municipal-entry-body">
              <h3>{title}</h3>
              {people && place && <p className="member-role">{place}</p>}
              {((place && !people) || phone || (!events && Number.isFinite(date)) || detail) && (
                <div className="municipal-entry-meta">
                  {detail && <span className={`entry-status entry-status-${entry.detail}`}>{detail}</span>}
                  {!events && Number.isFinite(date) && <span><CalendarDays size={15} aria-hidden="true" /><time dateTime={entry.date}>{dateFormatter.format(date)}</time></span>}
                  {place && !people && <span><MapPin size={15} aria-hidden="true" />{place}</span>}
                  {phone && <a href={`tel:${phone}`}><Phone size={15} aria-hidden="true" />{entry.phone}</a>}
                </div>
              )}
              {body && <p className="municipal-entry-text">{body}</p>}
              {entry.sourceNote && <p>{entry.sourceNote}</p>}
              {href && type !== "gallery" && <a className="facts-source-link" href={href}>{mr ? "दुवा उघडा" : "Open link"}<ArrowUpRight size={14} aria-hidden="true" /></a>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
