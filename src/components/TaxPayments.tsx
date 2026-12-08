import { ArrowUpRight, FileText, QrCode } from "lucide-react";
import { useState } from "react";
import { useLocalDemo, usePublicEntries } from "../hooks/use-municipal-content";
import { publicUrl } from "../lib/municipal-content";
import type { Language, MunicipalSection } from "../lib/municipal-sections";

export function TaxPayments({ section, lang }: { section: MunicipalSection; lang: Language }) {
  const { data, isError } = usePublicEntries(section);
  const localDemo = useLocalDemo();
  const [failedQr, setFailedQr] = useState("");
  const mr = lang === "mr";
  const settings = isError ? undefined : data?.[0];
  const liveDocument = publicUrl(settings?.url ?? "");
  const liveQr = publicUrl(settings?.photoUrl ?? "");
  const beneficiary = settings?.placeEn.trim();
  const demo = localDemo || !liveDocument || !liveQr || !beneficiary || failedQr === liveQr;
  const documentUrl = !demo || (localDemo && liveDocument && !/^\/tax-demo\/dues-(mr|en)\.pdf$/.test(liveDocument)) ? liveDocument : `/tax-demo/dues-${lang}.pdf`;
  const qrUrl = demo ? "/tax-demo/qr.gif" : liveQr;
  const statementDate = !demo && settings?.date ? Date.parse(settings.date) : NaN;
  const instructions = mr ? settings?.bodyMr || settings?.bodyEn : settings?.bodyEn || settings?.bodyMr;

  return (
    <section className="page-module tax-payment" aria-label={section[lang]}>
      <div className="tax-payment-grid">
        <article className="tax-payment-card tax-payment-scan">
          <span className="tax-payment-icon"><QrCode aria-hidden="true" /></span>
          <h2>{demo ? (mr ? "डेमो QR" : "Demo QR") : (mr ? "UPI ने भरा" : "Pay with UPI")}</h2>
          <div className="tax-payment-qr"><img src={qrUrl} alt={demo ? (mr ? "पेमेंटसाठी निष्क्रिय असलेला डेमो QR" : "Non-payment demo QR") : (mr ? "ग्रामपंचायतीचा UPI पेमेंट QR" : "Gram Panchayat UPI payment QR")} width={224} height={224} onError={() => setFailedQr(qrUrl)} /></div>
          {demo ? <p className="tax-payment-demo">{mr ? "फक्त नमुना · या QR ने पैसे भरता येत नाहीत." : "Sample only · This QR cannot accept payments."}</p> : (
            <>
              <p>{mr ? "UPI खातेदार" : "UPI beneficiary"} · <strong>{beneficiary}</strong></p>
              <p>{mr ? "UPI ॲपमध्ये QR स्कॅन करा. खातेदाराचे नाव जुळल्यावर देय रक्कम भरा." : "Scan in your UPI app and verify the beneficiary before paying the amount due."}</p>
              {instructions && <p className="municipal-entry-text">{instructions}</p>}
            </>
          )}
        </article>
        <article className="tax-payment-card tax-payment-statement">
          <span className="tax-payment-icon"><FileText aria-hidden="true" /></span>
          <h2>{demo ? (mr ? "नमुना देयक यादी" : "Sample dues statement") : (mr ? "देयक यादी" : "Dues statement")}</h2>
          {Number.isFinite(statementDate) && <p>{mr ? "यादीचा दिनांक" : "Statement date"} · {new Intl.DateTimeFormat(mr ? "mr-IN" : "en-IN", { dateStyle: "medium", timeZone: "UTC" }).format(statementDate)}</p>}
          <iframe className="tax-payment-pdf" src={`${documentUrl.split("#")[0]}#toolbar=0&navpanes=0&view=FitH`} title={mr ? "घरपट्टी व पाणीपट्टी देयकांची PDF यादी" : "Property and water tax dues PDF"} />
          <a className="tax-pdf-open" href={documentUrl} target="_blank" rel="noopener noreferrer">{mr ? "PDF उघडा" : "Open dues statement"}<ArrowUpRight size={15} aria-hidden="true" /></a>
        </article>
      </div>
    </section>
  );
}
