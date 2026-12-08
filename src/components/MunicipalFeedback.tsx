import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../integrations/supabase/client";
import type { Language } from "../lib/municipal-sections";
import { confirmWrite, editorContentKey } from "../lib/municipal-content";
import { localDemoActive, readDemoData, writeDemoData } from "../lib/local-municipal-demo";
import { useLocalDemo } from "../hooks/use-municipal-content";

const inboxKey = [...editorContentKey, "feedback-inbox"] as const;
const demoInboxKey = "feedback-inbox";
const sampleMessages = [{ id: "sample-feedback", subject: "घंटागाडीची वेळ · नमुना", message: "कृपया घंटागाडी येण्याची वेळ वेबसाइटवर दाखवा.", first_name: "नमुना नागरिक", mobile: "", email: "", status: "new" }];
const statuses = [
  { value: "new", mr: "नवीन", en: "New" },
  { value: "reviewing", mr: "तपासणी सुरू", en: "Reviewing" },
  { value: "responded", mr: "उत्तर दिले", en: "Responded" },
  { value: "closed", mr: "बंद", en: "Closed" },
];

export function FeedbackForm({ lang }: { lang: Language }) {
  const mr = lang === "mr";
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const demo = useLocalDemo();
  const client = useQueryClient();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) ?? "").trim();
    setError("");
    if (field("first_name").length < 1 || field("subject").length < 1 || field("message").length < 10) {
      setError(mr ? "नाव, विषय आणि किमान १० अक्षरांचा अभिप्राय भरा." : "Enter a name, subject and at least 10 characters of feedback.");
      return;
    }
    setPending(true);
    try {
      if (localDemoActive()) {
        const records = readDemoData(demoInboxKey, sampleMessages);
        writeDemoData(demoInboxKey, [{ id: crypto.randomUUID(), subject: field("subject"), message: field("message"), first_name: field("first_name"), mobile: "", email: "", status: "new" }, ...records]);
        void client.invalidateQueries({ queryKey: inboxKey });
        setSent(true);
        return;
      }
      const { error: failure } = await supabase.from("feedback").insert({
        first_name: field("first_name"), mobile: field("mobile"), email: field("email"),
        subject: field("subject"), message: field("message"), category: "general", consent: form.has("consent"),
      });
      if (failure) throw failure;
      setSent(true);
    } catch {
      setError(mr ? "अभिप्राय पाठवता आला नाही. पुन्हा प्रयत्न करा." : "Could not send your feedback. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (sent) return <p className="success-message" role="status">{demo ? (mr ? "नमुना अभिप्राय Admin मध्ये दिसेल." : "The sample feedback is now in the admin inbox.") : (mr ? "आपला अभिप्राय ग्रामपंचायतीकडे पाठवला आहे." : "Your feedback has been sent to the Gram Panchayat.")}</p>;

  return (
    <form className="citizen-form" onSubmit={submit}>
      {demo && <p>{mr ? "डेमोसाठी काल्पनिक नाव आणि संदेश वापरा." : "Use a fictional name and message for the demo."}</p>}
      <label>{mr ? "आपले नाव" : "Your name"}<input name="first_name" autoComplete="given-name" required maxLength={80} /></label>
      {!demo && <><label>{mr ? "मोबाईल क्रमांक" : "Mobile number"}<input type="tel" name="mobile" autoComplete="tel" required pattern="[+]?[0-9]{10,15}" maxLength={16} /></label>
      <label>{mr ? "ईमेल (ऐच्छिक)" : "Email (optional)"}<input type="email" name="email" autoComplete="email" maxLength={254} /></label></>}
      <label>{mr ? "विषय" : "Subject"}<input name="subject" required maxLength={160} /></label>
      <label>{mr ? "आपला अभिप्राय" : "Your feedback"}<textarea name="message" required rows={5} minLength={10} maxLength={5000} /></label>
      {!demo && <label className="feedback-consent"><input type="checkbox" name="consent" required />{mr ? "अभिप्रायावर कार्यवाही करण्यासाठी ग्रामपंचायतीला माझे संपर्क तपशील वापरण्यास मी संमती देतो/देते." : "I consent to the Gram Panchayat using my contact details to respond to this feedback."}</label>}
      {error && <p role="alert">{error}</p>}
      <button className="button button-saffron" type="submit" disabled={pending}>{pending ? (mr ? "पाठवत आहे…" : "Sending…") : (mr ? "अभिप्राय पाठवा" : "Send feedback")}</button>
    </form>
  );
}

export function FeedbackInbox({ lang }: { lang: Language }) {
  const client = useQueryClient();
  const mr = lang === "mr";
  const inbox = useQuery({
    queryKey: inboxKey,
    queryFn: async () => {
      if (localDemoActive()) return readDemoData(demoInboxKey, sampleMessages);
      const { data, error } = await supabase.from("feedback").select("id,subject,message,first_name,mobile,email,status")
        .order("created_at", { ascending: false });
      if (error) throw new Error(error.message);
      return data;
    },
  });
  const update = useMutation({
    mutationFn: async ({ id, status, current }: { id: string; status: string; current: string }) => {
      if (localDemoActive()) {
        const records = readDemoData(demoInboxKey, sampleMessages);
        if (!records.some((record) => record.id === id && record.status === current)) throw new Error("The message has changed. Reload and try again.");
        writeDemoData(demoInboxKey, records.map((record) => record.id === id ? { ...record, status } : record));
        return;
      }
      const result = await supabase.from("feedback").update({ status }).eq("id", id).eq("status", current).select("id").maybeSingle();
      confirmWrite(result);
    },
    onSuccess: () => client.invalidateQueries({ queryKey: inboxKey }),
  });
  return (
    <section className="admin-panel municipal-admin-panel">
      <h2>{mr ? "प्राप्त अभिप्राय" : "Submitted feedback"}</h2>
      {inbox.isPending && <p>{mr ? "अभिप्राय लोड होत आहे…" : "Loading feedback…"}</p>}
      {(inbox.error || update.error) && <p className="admin-login-error" role="alert">{inbox.error?.message || update.error?.message}</p>}
      {inbox.data?.length === 0 && <p>{mr ? "अभिप्राय प्राप्त झालेला नाही." : "No feedback received."}</p>}
      {inbox.data?.map((item) => (
        <article className="admin-feedback-record" key={item.id}>
          <div><h3>{item.subject}</h3><p>{item.message}</p><small>{[item.first_name, item.mobile, item.email].filter(Boolean).join(" · ")}</small></div>
          <label>{mr ? "स्थिती" : "Status"}<select value={item.status} disabled={update.isPending} onChange={(event) => update.mutate({ id: item.id, status: event.target.value, current: item.status })}>
            {statuses.map((status) => <option key={status.value} value={status.value}>{status[lang]}</option>)}
          </select></label>
        </article>
      ))}
    </section>
  );
}
