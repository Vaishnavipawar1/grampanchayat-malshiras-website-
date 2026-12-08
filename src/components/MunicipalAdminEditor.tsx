import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowUpRight, Plus } from "lucide-react";
import {
  blankEntry, editorContentKey, fetchEntries, fetchVillageRecord, publicContentKey,
  saveEntry, saveVillageRecord, type MunicipalEntry, type Publication,
} from "../lib/municipal-content";
import { validateVillageDashboard, readVillageDashboard, villageFields } from "../lib/village-dashboard";
import type { Language, MunicipalSection } from "../lib/municipal-sections";
import { campaignMetrics, villageWorkMetrics } from "./VillageProgress";
import { entryTitle } from "./MunicipalRecords";

const noticeKinds = [
  { value: "notice", mr: "सार्वजनिक सूचना", en: "Public notice" },
  { value: "tender", mr: "निविदा", en: "Tender" },
  { value: "recruitment", mr: "भरती व परिपत्रक", en: "Recruitment or circular" },
];
const projectKinds = [
  { value: "proposed", mr: "प्रस्तावित", en: "Proposed" },
  { value: "ongoing", mr: "सुरू", en: "Ongoing" },
  { value: "completed", mr: "पूर्ण", en: "Completed" },
];
const financeKinds = [
  { value: "receipt", mr: "जमा", en: "Receipt" },
  { value: "expense", mr: "खर्च", en: "Expenditure" },
];
const stateLabels = {
  draft: { mr: "मसुदा", en: "Draft" },
  published: { mr: "प्रकाशित", en: "Published" },
  archived: { mr: "अप्रकाशित", en: "Unpublished" },
};

function field(data: FormData, name: string) {
  return String(data.get(name) ?? "").trim();
}

export function AdminSectionEditor({ section, lang }: { section: MunicipalSection; lang: Language }) {
  const mr = lang === "mr";
  const client = useQueryClient();
  const [editing, setEditing] = useState<MunicipalEntry>();
  const [feedback, setFeedback] = useState("");
  const [newFormKey, setNewFormKey] = useState(0);
  const queryKey = [...editorContentKey, section.slug];
  const query = useQuery({ queryKey, queryFn: () => fetchEntries(section, false), retry: false });
  const payment = section.type === "payment";
  const selected = editing ?? (payment ? query.data?.[0] : undefined);
  const save = useMutation({
    mutationFn: ({ entry, status }: { entry: MunicipalEntry; status: Publication }) => saveEntry(section, entry, status),
    onSuccess: async (_, { status }) => {
      setEditing(undefined);
      setNewFormKey((key) => key + 1);
      setFeedback(status === "published"
        ? (mr ? "वेबसाइटवर प्रकाशित केले." : "Published on the public website.")
        : (mr ? "बदल जतन केले." : "Changes saved."));
      await Promise.all([
        client.invalidateQueries({ queryKey }),
        client.invalidateQueries({ queryKey: [...publicContentKey, section.slug] }),
      ]);
    },
  });

  function openEntry(entry?: MunicipalEntry) {
    save.reset();
    setFeedback("");
    setEditing(entry);
    setNewFormKey((key) => key + 1);
  }

  return (
    <div className="municipal-admin-layout">
      <section className="admin-panel municipal-admin-panel">
        <div className="admin-panel-heading">
          <h2>{mr ? "नोंदी" : "Records"}</h2>
          {(!payment || !query.data?.length) && <button type="button" className="admin-primary-button small" onClick={() => openEntry()} disabled={save.isPending}><Plus size={16} />{mr ? "नवीन नोंद" : "New record"}</button>}
        </div>
        {query.isPending && <p>{mr ? "नोंदी लोड होत आहेत…" : "Loading records…"}</p>}
        {query.error && <p className="admin-login-error" role="alert">{query.error.message}</p>}
        {query.data?.length === 0 && <p>{mr ? "अद्याप नोंदी नाहीत." : "No records yet."}</p>}
        <ul className="municipal-admin-records">
          {query.data?.map((entry) => (
            <li key={entry.id}>
              <button type="button" aria-pressed={editing?.id === entry.id} disabled={save.isPending} onClick={() => openEntry(entry)}>
                <strong>{entryTitle(entry, lang)}</strong><span className="admin-status-pill">{stateLabels[entry.status][lang]}</span>
              </button>
            </li>
          ))}
        </ul>
        <a className="admin-public-link" href={`/${section.slug}`}>{mr ? "सार्वजनिक पृष्ठ पहा" : "View public page"}<ArrowUpRight size={15} aria-hidden="true" /></a>
      </section>
      <section className="admin-panel municipal-admin-panel">
        <h2>{payment ? (mr ? "देयक आणि UPI सेटिंग्ज" : "Dues and UPI settings") : selected ? (mr ? "नोंद संपादित करा" : "Edit record") : (mr ? "नवीन नोंद" : "New record")}</h2>
        {!payment && section.type !== "feedback" && <p className="admin-field-help">{mr ? "शीर्षक मराठीत किंवा इंग्रजीत भरा. खाली माहिती लिहा आणि तयार झाल्यावर प्रकाशित करा." : "Enter a title in Marathi or English, add the details below and publish when ready."}</p>}
        {payment && <p>{mr ? "ग्रामपंचायतीच्या खात्याचा अधिकृत QR वापरा. सार्वजनिक PDF मध्ये मिळकत क्रमांक आणि देय रक्कम ठेवा. आधार, मोबाईल किंवा बँक तपशील काढा." : "Use the Gram Panchayat account’s official QR. Publish property references and amounts due in the PDF. Remove Aadhaar numbers, mobile numbers and bank details."}</p>}
        {section.type === "feedback" && <p>{mr ? "इथे अभिप्राय पृष्ठासाठी सार्वजनिक मार्गदर्शन लिहा. नागरिकांचे संदेश व संपर्क तपशील वरच्या इनबॉक्समध्ये आहेत." : "Use this editor for public guidance on the feedback page. Resident messages and contact details are in the inbox above."}</p>}
        {feedback && <p className="admin-save-message" role="status">{feedback}</p>}
        {save.error && <div className="admin-login-error" role="alert">{save.error.message}{editing && <button type="button" onClick={async () => {
          const refreshed = await query.refetch();
          openEntry(refreshed.data?.find((entry) => entry.id === editing.id));
        }}>{mr ? "नोंद पुन्हा लोड करा" : "Reload record"}</button>}</div>}
        <RecordForm key={`${newFormKey}-${payment ? selected?.revision ?? "new" : "entry"}`} entry={selected ?? (payment ? { ...blankEntry, titleMr: section.mr, titleEn: section.en } : blankEntry)} section={section} lang={lang} disabled={save.isPending || !query.isSuccess}
          onSave={(entry, status) => { setFeedback(""); save.mutate({ entry, status }); }} />
      </section>
    </div>
  );
}

function RecordForm({ entry, section, lang, disabled, onSave }: {
  entry: MunicipalEntry; section: MunicipalSection; lang: Language; disabled: boolean;
  onSave: (entry: MunicipalEntry, status: Publication) => void;
}) {
  const mr = lang === "mr";
  const kind = section.type;
  const payment = kind === "payment";
  const hasPhoto = kind === "directory" || kind === "people";
  const hasPlace = hasPhoto || kind === "event";
  const hasDate = kind === "event" || kind === "finance" || kind === "notice" || payment;
  const choices = kind === "finance" ? financeKinds : kind === "notice" ? noticeKinds : kind === "project" ? projectKinds : [];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const action = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const status = action?.value === "published" ? "published" : "draft";
    onSave({
      ...entry, titleMr: field(form, "titleMr"), titleEn: field(form, "titleEn"),
      bodyMr: field(form, "bodyMr"), bodyEn: field(form, "bodyEn"), placeMr: field(form, "placeMr"), placeEn: field(form, "placeEn"),
      url: field(form, "url"), photoUrl: field(form, "photoUrl"), date: field(form, "date"), phone: field(form, "phone"), amount: field(form, "amount"), detail: field(form, "detail"),
    }, status);
  }

  return (
    <form className="municipal-admin-form" onSubmit={submit}>
      <fieldset disabled={disabled}>
        <div className="municipal-admin-fields">
          <label>शीर्षक (मराठी)<input name="titleMr" defaultValue={entry.titleMr} maxLength={180} /></label>
          <label>Title (English)<input name="titleEn" defaultValue={entry.titleEn} maxLength={180} /></label>
          <label>तपशील (मराठी)<textarea name="bodyMr" rows={5} defaultValue={entry.bodyMr} maxLength={5000} /></label>
          <label>Details (English)<textarea name="bodyEn" rows={5} defaultValue={entry.bodyEn} maxLength={5000} /></label>
          {hasPlace && <label>ठिकाण / पद (मराठी)<input name="placeMr" defaultValue={entry.placeMr} maxLength={220} /></label>}
          {hasPlace && <label>Location / role (English)<input name="placeEn" defaultValue={entry.placeEn} maxLength={220} /></label>}
          {hasPhoto && <label>{mr ? "सार्वजनिक संपर्क क्रमांक" : "Public phone number"}<input type="tel" name="phone" defaultValue={entry.phone} maxLength={28} /></label>}
          {hasPhoto && <label className="municipal-field-wide">{mr ? "फोटोचा HTTPS दुवा (ऐच्छिक)" : "Photo HTTPS URL (optional)"}<input name="photoUrl" defaultValue={entry.photoUrl} maxLength={2048} /></label>}
          {payment && <label>{mr ? "UPI ॲपमध्ये दिसणारे खातेदाराचे नाव" : "Beneficiary name shown in UPI apps"}<input name="placeEn" defaultValue={entry.placeEn} maxLength={220} /></label>}
          {payment && <label>{mr ? "अधिकृत UPI QR प्रतिमेचा दुवा" : "Official UPI QR image URL"}<input name="photoUrl" defaultValue={entry.photoUrl} maxLength={2048} /></label>}
          {hasDate && <label>{payment ? (mr ? "देयक यादीचा दिनांक (ऐच्छिक)" : "Dues statement date (optional)") : (mr ? "दिनांक" : "Date")}<input type="date" name="date" defaultValue={entry.date} required={kind === "event" || kind === "finance"} /></label>}
          {choices.length > 0 && <label>{kind === "project" ? (mr ? "कामाची स्थिती" : "Work status") : (mr ? "प्रकार" : "Type")}<select name="detail" defaultValue={entry.detail || choices[0]?.value}>
            {choices.map((choice) => <option key={choice.value} value={choice.value}>{choice[lang]}</option>)}
          </select></label>}
          {kind === "finance" && <label>{mr ? "रक्कम (₹)" : "Amount (₹)"}<input name="amount" type="number" step="0.01" min="0" defaultValue={entry.amount} required /></label>}
          <label className="municipal-field-wide">{payment ? (mr ? "घरपट्टी व पाणीपट्टी देयक PDF दुवा" : "Property and water tax dues PDF URL") : kind === "gallery" ? (mr ? "फोटोचा HTTPS दुवा" : "Image HTTPS URL") : (mr ? "संबंधित दुवा / दस्तऐवज" : "Related link / document")}<input name="url" defaultValue={entry.url} maxLength={2048} required={kind === "gallery"} /></label>
        </div>
        <div className="municipal-admin-actions">
          <button type="submit" value="published" className="admin-primary-button small">{mr ? "वेबसाइटवर प्रकाशित करा" : "Publish to website"}</button>
          {entry.status !== "published" && <button type="submit" value="draft">{mr ? "मसुदा जतन करा" : "Save draft"}</button>}
          {entry.id && entry.status === "published" && <button type="button" onClick={() => onSave(entry, "archived")}>{mr ? "प्रकाशन मागे घ्या" : "Unpublish"}</button>}
        </div>
      </fieldset>
    </form>
  );
}

const initialVillage = {
  profile: { area: 34.91, population: 3571, income: 3318102, properties: 1390, rainfall: 320, cropsMr: "बाजरी, ज्वारी, गहू, कांदा, ऊस", cropsEn: "Pearl millet, sorghum, wheat, onions and sugarcane" },
  scores: campaignMetrics.map(({ value }) => value),
  works: villageWorkMetrics.map(({ value, target }) => ({ value, target })),
};

export function AdminVillageEditor({ lang }: { lang: Language }) {
  const mr = lang === "mr";
  const client = useQueryClient();
  const key = [...editorContentKey, "ideal-dashboard"];
  const query = useQuery({ queryKey: key, queryFn: fetchVillageRecord, retry: false });
  const save = useMutation({
    mutationFn: async (form: FormData) => {
      const nullable = (name: string) => field(form, name) === "" ? null : Number(field(form, name));
      const data = validateVillageDashboard({
        profile: {
          area: Number(field(form, "area")), population: Number(field(form, "population")),
          income: nullable("income"), properties: nullable("properties"), rainfall: nullable("rainfall"),
          cropsMr: field(form, "cropsMr"), cropsEn: field(form, "cropsEn"),
        },
        scores: campaignMetrics.map((_, index) => Number(field(form, `score-${index}`))),
        works: villageWorkMetrics.map((_, index) => ({ value: Number(field(form, `work-${index}`)), target: nullable(`target-${index}`) })),
      });
      if (campaignMetrics.some(({ target }, index) => (data.scores[index] ?? 0) > target)) throw new Error("A campaign score cannot exceed its maximum.");
      await saveVillageRecord(JSON.stringify(data), query.data?.updated_at);
    },
    onSuccess: async () => {
      await Promise.all([
        client.invalidateQueries({ queryKey: key }),
        client.invalidateQueries({ queryKey: [...publicContentKey, "ideal-dashboard"] }),
      ]);
    },
  });
  const data = readVillageDashboard(query.data?.content_en) ?? initialVillage;
  return (
    <section className="admin-panel municipal-admin-panel">
      {query.isPending && <p>{mr ? "आकडेवारी लोड होत आहे…" : "Loading village data…"}</p>}
      {query.error && <p className="admin-login-error" role="alert">{query.error.message}</p>}
      {query.isSuccess && (
        <form className="municipal-admin-form" key={query.data?.updated_at ?? "new"} onSubmit={(event) => { event.preventDefault(); save.mutate(new FormData(event.currentTarget)); }}>
          {!query.data && <p>{mr ? "जुन्या तक्त्यातील आकडे भरले आहेत. प्रकाशित करण्यापूर्वी तपासा." : "The old dashboard figures are filled in. Review them before publishing."}</p>}
          <fieldset disabled={save.isPending}>
            <legend>{mr ? "आमचं गाव" : "Our village"}</legend>
            <div className="municipal-admin-fields">
              {villageFields.map(({ key: name, [lang]: label }) => (
                <label key={name}>{label}<input name={name} type="number" min="0" step={name === "population" || name === "properties" ? "1" : "0.01"} required={name === "area" || name === "population"} defaultValue={data.profile[name] ?? ""} /></label>
              ))}
              <label>पिके (मराठी)<input name="cropsMr" defaultValue={data.profile.cropsMr} maxLength={400} /></label>
              <label>Crops (English)<input name="cropsEn" defaultValue={data.profile.cropsEn} maxLength={400} /></label>
            </div>
          </fieldset>
          <fieldset disabled={save.isPending}>
            <legend>{mr ? "प्रगती मीटर" : "Progress meter"}</legend>
            <div className="municipal-admin-fields">
              {campaignMetrics.map((metric, index) => (
                <label key={metric.en}>{metric[lang]} (/{metric.target})<input name={`score-${index}`} type="number" min="0" max={metric.target} required defaultValue={data.scores[index]} /></label>
              ))}
            </div>
          </fieldset>
          <fieldset disabled={save.isPending}>
            <legend>{mr ? "गावातील विकासकामांची आकडेवारी" : "Village works figures"}</legend>
            <div className="municipal-admin-fields">
              {villageWorkMetrics.map((metric, index) => (
                <div className="municipal-work-fields" key={metric.en}>
                  <strong>{metric[lang]}</strong>
                  <label>{mr ? "झालेले काम" : "Completed"}<input name={`work-${index}`} type="number" step="any" min="0" required defaultValue={data.works[index]?.value} /></label>
                  <label>{mr ? "ध्येय (ऐच्छिक)" : "Target (optional)"}<input name={`target-${index}`} type="number" step="any" min="0.00001" defaultValue={data.works[index]?.target ?? ""} /></label>
                </div>
              ))}
            </div>
          </fieldset>
          {save.error && <div className="admin-login-error" role="alert">{save.error.message}<button type="button" onClick={() => void query.refetch()}>{mr ? "आकडेवारी पुन्हा लोड करा" : "Reload figures"}</button></div>}
          {save.isSuccess && <p className="admin-save-message" role="status">{mr ? "आदर्श तक्ता आणि मुखपृष्ठावरील प्रगती मीटर अद्ययावत केला." : "The village dashboard and homepage progress meter have been updated."}</p>}
          <div className="municipal-admin-actions">
            <button type="submit" className="admin-primary-button small" disabled={save.isPending}>{mr ? "आकडेवारी प्रकाशित करा" : "Publish figures"}</button>
            <a className="admin-public-link" href="/ideal-dashboard">{mr ? "सार्वजनिक पृष्ठ पहा" : "View public page"}<ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </form>
      )}
    </section>
  );
}
