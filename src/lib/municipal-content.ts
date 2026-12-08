import { supabase } from "../integrations/supabase/client";
import type { MunicipalSection } from "./municipal-sections";
import { localDemoActive, readDemoData, writeDemoData } from "./local-municipal-demo";
import { demoEntries, demoVillage } from "./municipal-demo-records";

export const publicContentKey = ["municipal-public"] as const;
export const editorContentKey = ["municipal-editor"] as const;
export const villageSlug = "municipal-village-dashboard";

export type Publication = "draft" | "published" | "archived";
export type MunicipalEntry = {
  id?: string;
  revision?: string;
  titleMr: string;
  titleEn: string;
  bodyMr: string;
  bodyEn: string;
  placeMr: string;
  placeEn: string;
  url: string;
  photoUrl: string;
  date: string;
  phone: string;
  sourceNote: string;
  amount: string;
  detail: string;
  status: Publication;
};

export const blankEntry: MunicipalEntry = {
  titleMr: "", titleEn: "", bodyMr: "", bodyEn: "", placeMr: "", placeEn: "",
  url: "", photoUrl: "", date: "", phone: "", sourceNote: "", amount: "", detail: "", status: "draft",
};

export function noticeAnchor(detail: string) {
  if (detail === "tender" || detail === "tenders") return "tenders";
  if (detail === "recruitment" || detail === "circular") return "recruitment";
  return "public";
}

export function publicUrl(value: string) {
  const url = value.trim();
  if (/^\/(?![\/\\])[^\\\s]*$/.test(url)) return url;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:" && !parsed.username && !parsed.password) return parsed.href;
  } catch { /* A link is optional. */ }
  return "";
}

export function publicPhone(value: string) {
  const phone = value.replace(/[\s()-]/g, "");
  return /^\+?[0-9]{6,16}$/.test(phone) ? phone : "";
}

function publication(status: string): Publication {
  return status === "published" || status === "archived" ? status : "draft";
}

function readDetails(content: string) {
  try {
    const data = JSON.parse(content);
    if (data && typeof data === "object" && data.version === 1) {
      const asText = (value: unknown) => typeof value === "string" ? value : "";
      return {
        bodyEn: asText(data.bodyEn), url: publicUrl(asText(data.url)), photoUrl: publicUrl(asText(data.photoUrl)), date: asText(data.date),
        phone: asText(data.phone), amount: asText(data.amount), detail: asText(data.detail),
      };
    }
  } catch { /* Existing plain-text entries continue to render. */ }
  return { bodyEn: content };
}

export async function fetchEntries(section: MunicipalSection, publicOnly: boolean) {
  if (localDemoActive()) {
    const entries = readDemoData(section.slug, demoEntries(section, blankEntry));
    return publicOnly ? entries.filter((entry) => entry.status === "published") : entries;
  }
  const now = new Date().toISOString();
  if (section.type === "notice") {
    let query = supabase.from("notices").select("id,updated_at,title_mr,title_en,description_mr,description_en,status,category,notice_date,document_url");
    if (publicOnly) {
      const indiaDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(new Date());
      query = query.eq("status", "published").lte("published_at", now).or(`expires_at.is.null,expires_at.gte.${indiaDate}`);
    }
    const { data, error } = await query.order("notice_date", { ascending: false });
    if (error) throw error;
    return data.map((row): MunicipalEntry => ({
      ...blankEntry, id: row.id, revision: row.updated_at, titleMr: row.title_mr, titleEn: row.title_en,
      bodyMr: row.description_mr, bodyEn: row.description_en, status: publication(row.status),
      detail: row.category, date: row.notice_date, url: publicUrl(row.document_url ?? ""),
    }));
  }

  if (section.type === "project") {
    let query = supabase.from("development_projects").select("id,updated_at,title_mr,title_en,description_mr,description_en,project_status,publication_status,source_note");
    if (publicOnly) query = query.eq("publication_status", "published");
    const { data, error } = await query.order("updated_at", { ascending: false });
    if (error) throw error;
    return data.map((row): MunicipalEntry => ({
      ...blankEntry, id: row.id, revision: row.updated_at, titleMr: row.title_mr, titleEn: row.title_en,
      bodyMr: row.description_mr, bodyEn: row.description_en, status: publication(row.publication_status),
      detail: row.project_status, url: publicUrl(row.source_note), sourceNote: publicUrl(row.source_note) ? "" : row.source_note,
    }));
  }

  let query = supabase.from("news")
    .select("id,updated_at,title_mr,title_en,summary_mr,summary_en,content_mr,content_en,status")
    .eq("category", `municipal:${section.slug}`);
  if (publicOnly) query = query.eq("status", "published").lte("published_at", now);
  const { data, error } = await query.order("updated_at", { ascending: false });
  if (error) throw error;
  return data.map((row): MunicipalEntry => ({
    ...blankEntry, ...readDetails(row.content_en), id: row.id, revision: row.updated_at,
    titleMr: row.title_mr, titleEn: row.title_en, placeMr: row.summary_mr, placeEn: row.summary_en,
    bodyMr: row.content_mr, status: publication(row.status),
  }));
}

export async function saveEntry(section: MunicipalSection, entry: MunicipalEntry, status: Publication) {
  const now = new Date().toISOString();
  const id = entry.id ?? crypto.randomUUID();
  const title = { title_mr: entry.titleMr.trim() || entry.titleEn.trim(), title_en: entry.titleEn.trim() || entry.titleMr.trim() };
  if (!title.title_mr) throw new Error("Enter a title in Marathi or English.");
  if (entry.url.trim() && !publicUrl(entry.url)) throw new Error("Enter an HTTPS URL or a path on this website.");
  if (entry.photoUrl.trim() && !publicUrl(entry.photoUrl)) throw new Error("Enter an HTTPS photo URL or a path on this website.");
  if (entry.phone.trim() && !publicPhone(entry.phone)) throw new Error("Enter a valid phone number.");
  if (section.type === "gallery" && !entry.url.trim()) throw new Error("Enter the image URL.");
  if (section.type === "payment" && status === "published" && (!entry.url.trim() || !entry.photoUrl.trim() || !entry.placeEn.trim())) {
    throw new Error("Add the dues document, the official UPI QR and the UPI beneficiary name before publishing.");
  }
  if (section.type === "finance" && (!entry.amount || !Number.isFinite(Number(entry.amount)) || Number(entry.amount) < 0)) throw new Error("Enter a non-negative amount.");
  if (localDemoActive()) {
    const records = readDemoData(section.slug, demoEntries(section, blankEntry));
    if (section.type === "payment" && !entry.id && records.length) throw new Error("Edit the existing payment settings.");
    if (entry.id && !records.some((record) => record.id === id && record.revision === entry.revision)) {
      throw new Error("The record changed. Reload it and try again.");
    }
    const updated = {
      ...entry, id, revision: crypto.randomUUID(), status, titleMr: title.title_mr, titleEn: title.title_en,
      url: publicUrl(entry.url), photoUrl: publicUrl(entry.photoUrl),
      date: entry.date || (section.type === "notice" ? new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(new Date()) : ""),
      detail: entry.detail || (section.type === "project" ? "proposed" : ""),
    };
    writeDemoData(section.slug, [updated, ...records.filter((record) => record.id !== id)]);
    return;
  }
  const publishedAt = status === "published" ? now : null;
  const description = { description_mr: entry.bodyMr.trim(), description_en: entry.bodyEn.trim() };
  const timestamps = { updated_at: now };
  const common = { ...title, ...timestamps };
  const slug = section.type === "payment" ? "municipal-tax-payment" : `municipal-${section.slug}-${id}`;

  // Matching the revision prevents editors from overwriting a newer saved version.
  if (section.type === "notice") {
    const values = {
      ...common, ...description, status, published_at: publishedAt,
      notice_date: entry.date || new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(new Date()),
      category: entry.detail || "notice", document_url: publicUrl(entry.url) || null,
    };
    const result = entry.id
      ? await supabase.from("notices").update(values).eq("id", id).eq("updated_at", entry.revision ?? "").select("id").maybeSingle()
      : await supabase.from("notices").insert({ ...values, id, slug }).select("id").single();
    confirmWrite(result);
    return;
  }

  if (section.type === "project") {
    const values = { ...common, ...description, publication_status: status, project_status: entry.detail || "proposed", source_note: publicUrl(entry.url) || entry.sourceNote };
    const result = entry.id
      ? await supabase.from("development_projects").update(values).eq("id", id).eq("updated_at", entry.revision ?? "").select("id").maybeSingle()
      : await supabase.from("development_projects").insert({ ...values, id, slug }).select("id").single();
    confirmWrite(result);
    return;
  }

  const values = {
    ...common, category: `municipal:${section.slug}`, status, published_at: publishedAt,
    summary_mr: entry.placeMr.trim(), summary_en: entry.placeEn.trim(), content_mr: entry.bodyMr.trim(),
    content_en: JSON.stringify({
      version: 1, bodyEn: entry.bodyEn.trim(), url: publicUrl(entry.url), photoUrl: publicUrl(entry.photoUrl), date: entry.date,
      phone: entry.phone.trim(), amount: entry.amount, detail: entry.detail,
    }),
  };
  const result = entry.id
    ? await supabase.from("news").update(values).eq("id", id).eq("category", values.category).eq("updated_at", entry.revision ?? "").select("id").maybeSingle()
    : await supabase.from("news").insert({ ...values, id, slug }).select("id").single();
  confirmWrite(result);
}

export function confirmWrite(result: { data: unknown; error: { message: string } | null }) {
  if (result.error) throw new Error(result.error.message);
  if (!result.data) throw new Error("The record changed or could not be updated. Reload it and try again.");
}

export async function fetchVillageRecord() {
  if (localDemoActive()) return readDemoData(villageSlug, { content_en: JSON.stringify(demoVillage), updated_at: "sample" });
  const { data, error } = await supabase.from("news").select("content_en,updated_at")
    .eq("slug", villageSlug).eq("status", "published").lte("published_at", new Date().toISOString()).maybeSingle();
  if (error) throw error;
  return data;
}

export async function saveVillageRecord(content: string, revision?: string) {
  if (localDemoActive()) {
    const current = await fetchVillageRecord();
    if (current?.updated_at !== revision) throw new Error("The figures changed. Reload them and try again.");
    writeDemoData(villageSlug, { content_en: content, updated_at: crypto.randomUUID() });
    return;
  }
  const now = new Date().toISOString();
  const values = { content_en: content, updated_at: now, published_at: now, status: "published" };
  const result = revision
    ? await supabase.from("news").update(values).eq("slug", villageSlug).eq("updated_at", revision).select("updated_at").maybeSingle()
    : await supabase.from("news").insert({ ...values, slug: villageSlug, category: "municipal:ideal-dashboard", title_mr: "आदर्श तक्ता", title_en: "Village dashboard" }).select("updated_at").single();
  confirmWrite(result);
}
