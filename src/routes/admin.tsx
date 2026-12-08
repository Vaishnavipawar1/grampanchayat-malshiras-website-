import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { Session } from "@supabase/supabase-js";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Activity, Bell, CalendarDays, ChevronRight, ClipboardList, Home, Image, Landmark, Languages, LayoutDashboard, LogOut, MapPin, MessageSquareText, ShieldCheck, Users, Wallet, type LucideIcon } from "lucide-react";
import { FeedbackInbox } from "../components/MunicipalFeedback";
import { AdminSectionEditor, AdminVillageEditor } from "../components/MunicipalAdminEditor";
import { useMunicipalLanguage } from "../hooks/use-municipal-language";
import { supabase } from "../integrations/supabase/client";
import { editorContentKey, publicContentKey } from "../lib/municipal-content";
import { endLocalDemo, hostedDemoAvailable, localDemoAvailable, localDemoCredentials, localDemoSignedIn, openBrowserDemo, startLocalDemo } from "../lib/local-municipal-demo";
import { getMunicipalSection, municipalSections, type Language, type RecordType } from "../lib/municipal-sections";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Administration | Malshiras Gram Panchayat" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  validateSearch: (search: Record<string, unknown>) => {
    const slug = search["section"];
    return { section: typeof slug === "string" && getMunicipalSection(slug) ? slug : undefined };
  },
  component: MunicipalAdmin,
});

const icons: Record<RecordType, LucideIcon> = {
  village: Landmark, directory: MapPin, people: Users, service: ClipboardList, notice: Bell,
  project: Activity, gallery: Image, feedback: MessageSquareText, event: CalendarDays, finance: Wallet, payment: Wallet,
};

function MunicipalAdmin() {
  const [lang, toggleLanguage] = useMunicipalLanguage();
  const mr = lang === "mr";
  const { section: slug } = Route.useSearch();
  const section = slug ? getMunicipalSection(slug) : undefined;
  const title = section?.[lang] ?? (mr ? "डॅशबोर्ड" : "Dashboard");
  const [session, setSession] = useState<Session | null | undefined>();
  const [demo, setDemo] = useState(false);
  const [demoAvailable, setDemoAvailable] = useState(false);
  const [authError, setAuthError] = useState("");
  const previousUser = useRef<string | undefined>(undefined);
  const client = useQueryClient();

  useEffect(() => {
    setDemoAvailable(localDemoAvailable());
    setDemo(localDemoSignedIn());
    if (hostedDemoAvailable()) {
      setSession(null);
      return undefined;
    }
    try {
      const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
        const nextUser = nextSession?.user.id;
        if (previousUser.current && previousUser.current !== nextUser) {
          client.removeQueries({ queryKey: editorContentKey });
          client.removeQueries({ queryKey: ["municipal-editor-role", previousUser.current] });
        }
        previousUser.current = nextUser;
        setSession(nextSession);
      });
      return () => data.subscription.unsubscribe();
    } catch (error) {
      setAuthError(error instanceof Error ? error.message : "Authentication is unavailable.");
      setSession(null);
      return undefined;
    }
  }, [client]);

  const user = session?.user;
  const role = useQuery({
    queryKey: ["municipal-editor-role", user?.id],
    enabled: Boolean(user) && !demo, retry: false,
    queryFn: async () => {
      const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", user!.id);
      if (error) throw new Error(error.message);
      return data.some(({ role }) => role === "super_admin" || role === "content_editor");
    },
  });

  async function signOut() {
    if (demo) {
      endLocalDemo();
      client.removeQueries({ queryKey: editorContentKey });
      void client.invalidateQueries({ queryKey: publicContentKey });
      setDemo(false);
      return;
    }
    const { error } = await supabase.auth.signOut();
    if (error) setAuthError(error.message);
  }

  if (!demo && ((session === undefined && !demoAvailable) || (session && role.isPending))) {
    return <main className="admin-gate" lang={lang}><p role="status">{mr ? "प्रशासन पॅनेल उघडत आहे…" : "Opening administration…"}</p></main>;
  }
  if (!demo && !session) return <AdminLogin lang={lang} toggleLanguage={toggleLanguage} setupError={authError} onDemoLogin={() => {
    client.removeQueries({ queryKey: editorContentKey });
    void client.invalidateQueries({ queryKey: publicContentKey });
    setDemo(true);
  }} />;
  if (!demo && !role.data) return (
    <main className="admin-gate" lang={lang}>
      <div className="admin-login-card">
        <h1>{mr ? "प्रशासन प्रवेश" : "Administration access"}</h1>
        <p role="alert">{role.error?.message ?? (mr ? "या खात्यासाठी सामग्री संपादनाची परवानगी नाही." : "This account does not have content editing permissions.")}</p>
        {authError && <p role="alert">{authError}</p>}
        <button className="admin-primary-button small" type="button" onClick={() => void signOut()}>{mr ? "बाहेर पडा" : "Sign out"}</button>
      </div>
    </main>
  );

  return (
    <main className="admin-app municipal-admin" lang={lang}>
      <aside className="admin-sidebar">
        <Link to="/admin" search={{ section: undefined }} className="admin-brand">
          <span className="admin-emblem"><ShieldCheck aria-hidden="true" /></span>
          <span><strong>{mr ? "ग्रामपंचायत माळशिरस" : "Malshiras Gram Panchayat"}</strong><small>{mr ? "प्रशासन" : "Administration"}</small></span>
        </Link>
        <nav aria-label={mr ? "प्रशासन विभाग" : "Administration sections"}>
          <Link to="/admin" search={{ section: undefined }} activeOptions={{ exact: true, explicitUndefined: true }} className={section ? "" : "active"} aria-current={section ? undefined : "page"}>
            <LayoutDashboard size={17} aria-hidden="true" />{mr ? "डॅशबोर्ड" : "Dashboard"}
          </Link>
          {municipalSections.map((item) => {
            const Icon = icons[item.type];
            const active = item.slug === section?.slug;
            return <Link to="/admin" search={{ section: item.slug }} key={item.slug} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>
              <Icon size={17} aria-hidden="true" />{item[lang]}
            </Link>;
          })}
        </nav>
      </aside>
      <section className="admin-workspace">
        <header className="admin-topbar">
          <div><strong>{title}</strong></div>
          <div className="admin-top-actions">
            <button type="button" onClick={toggleLanguage} aria-label={mr ? "Switch to English" : "मराठी निवडा"}><Languages size={17} aria-hidden="true" />{mr ? "EN" : "मराठी"}</button>
            <a href="/" aria-label={mr ? "सार्वजनिक वेबसाइट" : "Public website"}><Home size={17} /></a>
            <button type="button" onClick={() => void signOut()} aria-label={mr ? "बाहेर पडा" : "Sign out"}><LogOut size={17} /></button>
          </div>
        </header>
        <div className="admin-main">
          <div className="admin-page-heading"><h1>{title}</h1></div>
          {demo && <div className="admin-local-demo-banner">
            <strong>{mr ? "स्थानिक डेमो" : "Local demo"}</strong>
            <p>{mr ? "प्रत्येक विभागात नमुना दिला आहे. तुम्ही केलेले बदल याच ब्राउझरमध्ये दिसतील." : "Every section has sample content. Your changes appear in this browser."}</p>
            <a className="admin-public-link" href={section ? `/${section.slug}` : "/"}>{mr ? "वेबसाइटवर कसं दिसतं ते पहा" : "See how it looks on the website"}<ChevronRight size={16} aria-hidden="true" /></a>
          </div>}
          {!demo && authError && <p className="admin-login-error" role="alert">{authError}</p>}
          {!section ? <AdminOverview lang={lang} demo={demo} /> : section.type === "village" ? <AdminVillageEditor lang={lang} /> : (
            <div className="municipal-admin-section" key={section.slug}>
              {section.type === "feedback" && <FeedbackInbox lang={lang} />}
              <AdminSectionEditor section={section} lang={lang} />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

function AdminOverview({ lang, demo }: { lang: Language; demo: boolean }) {
  const mr = lang === "mr";
  const featuredSections = municipalSections.filter(({ slug }) => ["ideal-dashboard", "notices", "tax", "development", "gallery", "feedback"].includes(slug));
  return (
    <>
    {demo && <section className="admin-panel municipal-admin-panel demo-guide">
      <h2>{mr ? "माहिती कशी टाकायची?" : "How to add information"}</h2>
      <ol>
        <li>{mr ? "डाव्या बाजूने विभाग निवडा. पहिल्यांदा ‘सूचना’ उघडून पाहा." : "Choose a section from the menu. Start with Notices."}</li>
        <li>{mr ? "नमुना नोंदीवर क्लिक करा किंवा ‘नवीन नोंद’ दाबा. नाव आणि माहिती भरा." : "Choose a sample to edit or click New record. Enter a name and the details."}</li>
        <li>{mr ? "‘वेबसाइटवर प्रकाशित करा’ दाबा. मग ‘वेबसाइटवर कसं दिसतं ते पहा’ उघडा." : "Click Publish to website, then open See how it looks on the website."}</li>
      </ol>
    </section>}
    <div className="admin-stat-grid">
      {featuredSections.map((section) => {
        const Icon = icons[section.type];
        return <Link className="admin-stat-card" to="/admin" search={{ section: section.slug }} key={section.slug}>
          <Icon size={24} aria-hidden="true" /><strong>{section[lang]}</strong>
        </Link>;
      })}
    </div>
    </>
  );
}

function AdminLogin({ lang, toggleLanguage, setupError, onDemoLogin }: { lang: Language; toggleLanguage: () => void; setupError: string; onDemoLogin: () => void }) {
  const mr = lang === "mr";
  const hostedDemo = hostedDemoAvailable();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function signIn(email: string, password: string) {
    setPending(true);
    setError("");
    try {
      if (startLocalDemo(email, password)) {
        onDemoLogin();
        return;
      }
      if (localDemoAvailable() && email.toLowerCase() === localDemoCredentials.email) {
        setError(mr ? "खाली दिलेला डेमो पासवर्ड वापरा." : "Use the demo password shown below.");
        return;
      }
      const response = await supabase.auth.signInWithPassword({ email, password });
      if (response.error) throw response.error;
      endLocalDemo();
    } catch (error) {
      const fallback = mr ? "प्रवेश करता आला नाही." : "Sign-in failed.";
      const message = error instanceof Error ? error.message : fallback;
      setError(message.includes("530") ? (mr ? "ऑनलाइन लॉगिन सध्या उपलब्ध नाही (530)." : "Online sign-in is currently unavailable (530).") : message);
    } finally { setPending(false); }
  }

  function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    void signIn(String(form.get("email")).trim(), String(form.get("password")));
  }

  return (
    <main className="admin-login-page" lang={lang}>
      <section className="admin-login-story">
        <a className="admin-brand" href="/"><span className="admin-emblem"><ShieldCheck /></span><span><strong>{mr ? "ग्रामपंचायत माळशिरस" : "Malshiras Gram Panchayat"}</strong><small>{mr ? "प्रशासन" : "Administration"}</small></span></a>
        <div className="admin-story-copy"><h1>{mr ? "ग्रामपंचायत वेबसाइट व्यवस्थापन" : "Manage the Gram Panchayat website"}</h1></div>
      </section>
      <section className="admin-login-area">
        <div className="admin-login-card">
          <a className="admin-mobile-brand" href="/">{mr ? "ग्रामपंचायत माळशिरस" : "Malshiras Gram Panchayat"}</a>
          <button type="button" className="admin-language-button" onClick={toggleLanguage}><Languages size={17} aria-hidden="true" />{mr ? "English" : "मराठी"}</button>
          <h2>{hostedDemo ? (mr ? "डेमो Admin" : "Demo admin") : (mr ? "प्रशासन प्रवेश" : "Admin sign-in")}</h2>
          {hostedDemo ? <div className="admin-login-form">
            <p>{mr ? "नमुना माहिती पाहा, बदल करा आणि ती वेबसाइटवर कशी दिसते ते तपासा. बदल याच ब्राउझरमध्ये जतन होतात." : "Explore sample records, edit them and see how they look on the website. Changes are saved in this browser."}</p>
            {error && <p className="admin-login-error" role="alert">{error}</p>}
            <button className="admin-primary-button" type="button" onClick={() => {
              try {
                openBrowserDemo();
                onDemoLogin();
              } catch {
                setError(mr ? "डेमो उघडण्यासाठी ब्राउझरमध्ये साइटचा डेटा जतन करण्याची परवानगी द्या." : "Allow this site to save data in your browser to open the demo.");
              }
            }}>{mr ? "डेमो उघडा" : "Open demo"}</button>
          </div> : <form onSubmit={login} className="admin-login-form">
            <label>{mr ? "ईमेल" : "Email"}<input name="email" type="email" autoComplete="username" required /></label>
            <label>{mr ? "पासवर्ड" : "Password"}<input name="password" type="password" autoComplete="current-password" required /></label>
            {(error || setupError) && <p className="admin-login-error" role="alert">{error || setupError}</p>}
            <button className="admin-primary-button" type="submit" disabled={pending}>{pending ? (mr ? "प्रवेश करत आहे…" : "Signing in…") : (mr ? "प्रवेश करा" : "Sign in")}</button>
          </form>}
          {import.meta.env.DEV && !hostedDemo && localDemoAvailable() && (
            <div className="admin-demo-credentials">
              <strong>{mr ? "स्थानिक डेमो लॉगिन" : "Local demo login"}</strong>
              <span>{mr ? "ईमेल" : "Email"} <code>{localDemoCredentials.email}</code></span>
              <span>{mr ? "पासवर्ड" : "Password"} <code>{localDemoCredentials.password}</code></span>
              <button className="admin-language-button" type="button" disabled={pending} onClick={() => void signIn(localDemoCredentials.email, localDemoCredentials.password)}>
                {mr ? "डेमोने प्रवेश करा" : "Sign in to demo"}
              </button>
              <small>{mr ? "डेमोतील बदल याच ब्राउझरमध्ये जतन होतात." : "Demo changes are saved in this browser."}</small>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
