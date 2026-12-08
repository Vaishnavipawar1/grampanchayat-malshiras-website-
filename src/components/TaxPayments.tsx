import { ArrowUpRight, FileText, QrCode } from "lucide-react";
import { useState } from "react";
import { usePublicEntries } from "../hooks/use-municipal-content";
import { localDemoActive } from "../lib/local-municipal-demo";
import { publicUrl } from "../lib/municipal-content";
import type { Language, MunicipalSection } from "../lib/municipal-sections";

export function TaxPayments({ section, lang }: { section: MunicipalSection; lang: Language }) {
  const { data, isError, isPending } = usePublicEntries(section);
  const [failedQr, setFailedQr] = useState("");
  const mr = lang === "mr";
  const settings = isError ? undefined : data?.[0];
  const documentUrl = publicUrl(settings?.url ?? "");
  const qrUrl = publicUrl(settings?.photoUrl ?? "");
  const beneficiary = settings?.placeEn.trim();
  const showQr = Boolean(documentUrl && qrUrl && beneficiary && failedQr !== qrUrl);
  const statementDate = settings?.date ? Date.parse(settings.date) : NaN;
  const instructions = mr ? settings?.bodyMr || settings?.bodyEn : settings?.bodyEn || settings?.bodyMr;

  return (
    <section className="page-module tax-payment" aria-label={section[lang]}>
      {localDemoActive() && <p>{mr ? "स्थानिक डेमो · खरे पैसे पाठवू नका." : "Local demo · Do not send real payments."}</p>}
      {isError && <p role="status">{mr ? "देयकाची माहिती लोड झाली नाही. ग्रामपंचायत कार्यालयाशी संपर्क साधा." : "Could not load payment details. Contact the Gram Panchayat office."}</p>}
      <div className="tax-payment-grid">
        <article className="tax-payment-card">
          <span className="tax-payment-icon"><FileText aria-hidden="true" /></span>
          <h2>{mr ? "देय रक्कम पहा" : "Check your dues"}</h2>
          <p>{mr ? "यादीत तुमचा मिळकत क्रमांक शोधा आणि घरपट्टी, पाणीपट्टी व एकूण देय रक्कम तपासा." : "Find your property reference in the statement and check the property tax, water tax and total amount due."}</p>
          {Number.isFinite(statementDate) && <p>{mr ? "यादीचा दिनांक" : "Statement date"} · {new Intl.DateTimeFormat(mr ? "mr-IN" : "en-IN", { dateStyle: "medium", timeZone: "UTC" }).format(statementDate)}</p>}
          {documentUrl ? <a className="button button-saffron" href={documentUrl} target="_blank" rel="noopener noreferrer">{mr ? "देयक यादी उघडा" : "Open dues statement"}<ArrowUpRight size={17} aria-hidden="true" /></a> : !isError && <p>{isPending ? (mr ? "देयक यादी लोड होत आहे…" : "Loading the dues statement…") : (mr ? "देयक यादी अद्याप प्रकाशित झालेली नाही." : "The dues statement has not been published yet.")}</p>}
        </article>
        <article className="tax-payment-card">
          <span className="tax-payment-icon"><QrCode aria-hidden="true" /></span>
          <h2>{mr ? "UPI ने भरा" : "Pay with UPI"}</h2>
          {showQr ? (
            <>
              <div className="tax-payment-qr"><img src={qrUrl} alt={mr ? "ग्रामपंचायतीचा UPI पेमेंट QR" : "Gram Panchayat UPI payment QR"} width={224} height={224} onError={() => setFailedQr(qrUrl)} /></div>
              <p>{mr ? "UPI खातेदार" : "UPI beneficiary"} · <strong>{beneficiary}</strong></p>
              <p>{mr ? "UPI ॲपमध्ये QR स्कॅन करा. खातेदाराचे नाव जुळल्यावर देय रक्कम भरा आणि व्यवहार क्रमांक जतन करा." : "Scan the QR in your UPI app. Check the beneficiary name, enter the amount due and save the transaction reference."}</p>
            </>
          ) : <p>{isPending ? (mr ? "पेमेंटची माहिती लोड होत आहे…" : "Loading payment details…") : (mr ? "ऑनलाइन पेमेंटचा QR सध्या उपलब्ध नाही." : "The online payment QR is currently unavailable.")}</p>}
        </article>
      </div>
      {instructions && <p className="municipal-entry-text">{instructions}</p>}
      <a className="facts-source-link" href="/contact">{mr ? "देयक किंवा पावतीबाबत कार्यालयाशी संपर्क करा" : "Contact the office about dues or receipts"}<ArrowUpRight size={15} aria-hidden="true" /></a>
    </section>
  );
}
