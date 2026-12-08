import { beforeEach, describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { blankEntry, fetchEntries, fetchVillageRecord, saveEntry, saveVillageRecord } from "../lib/municipal-content";
import { getMunicipalSection } from "../lib/municipal-sections";
import { AdminSectionEditor } from "../components/MunicipalAdminEditor";
import { MunicipalRecords } from "../components/MunicipalRecords";
import { TaxPayments } from "../components/TaxPayments";

type Row = Record<string, unknown>;

const backend = vi.hoisted(() => ({ rows: new Map<string, Row[]>() }));

vi.mock("../integrations/supabase/client", async () => {
  const { createClient } = await import("@supabase/supabase-js");
  const supabase = createClient("https://municipal.test", "test-key", {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: async (input, init) => {
      const url = new URL(String(input));
      const table = url.pathname.split("/").at(-1)!;
      const rows = backend.rows.get(table) ?? [];
      backend.rows.set(table, rows);
      const filters = [...url.searchParams].filter(([key]) => !["select", "order", "or"].includes(key));
      let result = rows.filter((row) => filters.every(([key, filter]) => {
        const value = String(row[key] ?? "");
        if (filter.startsWith("eq.")) return value === filter.slice(3);
        if (filter.startsWith("lte.")) return value !== "" && value <= filter.slice(4);
        throw new Error(`Unexpected filter: ${key}=${filter}`);
      }));

      if (init?.method === "POST" || init?.method === "PATCH") {
        const changes = JSON.parse(String(init.body)) as Row;
        if (init.method === "POST") {
          const row = { id: crypto.randomUUID(), ...changes };
          rows.push(row);
          result = [row];
        } else {
          result.forEach((row) => Object.assign(row, changes));
        }
      }
      const objectResponse = new Headers(init?.headers).get("accept")?.startsWith("application/vnd.pgrst.object");
      return Response.json(objectResponse ? result[0] ?? null : result);
    } },
  });
  return { supabase };
});

describe("Municipal publishing", () => {
  beforeEach(() => {
    backend.rows.clear();
  });

  it.each(["health-centres", "notices", "development"])("shows only published records for %s", async (slug) => {
    const section = getMunicipalSection(slug)!;
    await saveEntry(section, { ...blankEntry, titleEn: "Draft record" }, "draft");
    expect(await fetchEntries(section, true)).toEqual([]);

    const [draft] = await fetchEntries(section, false);
    expect(draft?.status).toBe("draft");
    await saveEntry(section, { ...draft!, titleEn: "Public record", url: "https://example.com/record" }, "published");
    const [published] = await fetchEntries(section, true);
    expect(published).toMatchObject({ titleEn: "Public record", status: "published", url: "https://example.com/record" });

    await saveEntry(section, published!, "archived");
    expect(await fetchEntries(section, true)).toEqual([]);
    expect((await fetchEntries(section, false))[0]?.status).toBe("archived");
  });

  it("isolates directory categories and keeps public contact fields", async () => {
    const health = getMunicipalSection("health-centres")!;
    const banks = getMunicipalSection("banks")!;
    await saveEntry(health, { ...blankEntry, titleMr: "आरोग्य केंद्र", phone: "02115 222332", placeMr: "माळशिरस" }, "published");
    await saveEntry(banks, { ...blankEntry, titleEn: "Village bank" }, "published");
    expect(await fetchEntries(health, true)).toMatchObject([{ titleMr: "आरोग्य केंद्र", phone: "02115 222332", placeMr: "माळशिरस" }]);
    expect(await fetchEntries(banks, true)).toMatchObject([{ titleEn: "Village bank" }]);
    await expect(saveEntry(health, { ...blankEntry, titleEn: "Invalid link", url: "javascript:alert(1)" }, "published")).rejects.toThrow("HTTPS");
  });

  it("keeps one published dashboard and rejects a stale update", async () => {
    expect(await fetchVillageRecord()).toBeNull();
    await saveVillageRecord('{"population":3571}');
    const saved = await fetchVillageRecord();
    expect(saved?.content_en).toBe('{"population":3571}');
    await expect(saveVillageRecord('{"population":1}', "2000-01-01T00:00:00Z")).rejects.toThrow("record changed");
    await saveVillageRecord('{"population":3600}', saved?.updated_at);
    expect((await fetchVillageRecord())?.content_en).toBe('{"population":3600}');
    expect(backend.rows.get("news")).toHaveLength(1);
  });

  it("updates the public page after an editor publishes through the form", async () => {
    const section = getMunicipalSection("health-centres")!;
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const view = render(createElement(QueryClientProvider, { client }, [
      createElement(AdminSectionEditor, { key: "admin", section, lang: "en" }),
      createElement(MunicipalRecords, { key: "public", section, lang: "en", standalone: true }),
    ]));

    try {
      const publishButton = screen.getByRole("button", { name: "Publish to website" });
      await waitFor(() => expect(publishButton).toBeEnabled());
      fireEvent.change(screen.getByLabelText("Title (English)"), { target: { value: "Malshiras health centre" } });
      const submit = new Event("submit", { bubbles: true, cancelable: true });
      Object.defineProperty(submit, "submitter", { value: publishButton });
      fireEvent(publishButton.closest("form")!, submit);
      const publicPage = screen.getByRole("region", { name: "Health centres" });
      expect(await within(publicPage).findByRole("heading", { name: "Malshiras health centre" })).toBeInTheDocument();
    } finally {
      view.unmount();
      client.clear();
    }
  });

  it("shows the published staff portrait above the member's name", async () => {
    const section = getMunicipalSection("staff")!;
    const url = "https://example.com/staff-photo.jpg";
    await saveEntry(section, { ...blankEntry, titleEn: "Staff member", placeEn: "Secretary", photoUrl: url }, "published");
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const view = render(createElement(QueryClientProvider, { client }, createElement(MunicipalRecords, { section, lang: "en", standalone: true })));
    try {
      const portrait = await screen.findByRole("img", { name: "Staff member" });
      expect(portrait).toHaveAttribute("src", url);
      const card = portrait.closest<HTMLElement>(".member-card")!;
      expect(within(card).getByRole("heading", { name: "Staff member" })).toBeInTheDocument();
      expect(within(card).getByText("Secretary")).toBeInTheDocument();
    } finally {
      view.unmount();
      client.clear();
    }
  });

  it("requires a dues statement, QR and beneficiary before enabling the public payment page", async () => {
    const section = getMunicipalSection("tax")!;
    const entry = { ...blankEntry, titleEn: "Property and water tax", url: "/test-dues.pdf" };
    await expect(saveEntry(section, entry, "published")).rejects.toThrow("beneficiary name");
    expect(await fetchEntries(section, true)).toEqual([]);
    await saveEntry(section, { ...entry, photoUrl: "/test-qr.png", placeEn: "Test Panchayat" }, "published");
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const view = render(createElement(QueryClientProvider, { client }, createElement(TaxPayments, { section, lang: "en" })));
    try {
      expect(screen.getByTitle("Property and water tax dues PDF")).toHaveAttribute("src", expect.stringContaining("/tax-demo/dues-en.pdf"));
      expect(await screen.findByRole("img", { name: "Gram Panchayat UPI payment QR" })).toHaveAttribute("src", "/test-qr.png");
      expect(screen.getByRole("link", { name: "Open dues statement" })).toHaveAttribute("href", "/test-dues.pdf");
    } finally {
      view.unmount();
      client.clear();
    }
  });
});
