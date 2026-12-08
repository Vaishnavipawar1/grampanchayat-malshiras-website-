import type { CSSProperties } from "react";
import type { VillageDashboardData } from "../lib/village-dashboard";
import {
  ArrowLeftRight, Building2, CircleCheck, Droplet, Globe, Hammer, Landmark,
  Leaf, Scale, Toilet, Users, Workflow, Zap,
} from "lucide-react";

export const campaignMetrics = [
  { mr: "सुशासनयुक्त पंचायत", en: "Good governance", value: 16, target: 16, Icon: Globe },
  { mr: "सक्षम पंचायत", en: "Capable Panchayat", value: 7, target: 10, Icon: Landmark },
  { mr: "जलसमृद्ध, स्वच्छ व हरित गाव", en: "Water-secure, clean and green village", value: 16, target: 19, Icon: Leaf },
  { mr: "मनरेगा व इतर योजनांचे अभिसरण", en: "Integration of MGNREGA and other schemes", value: 2, target: 6, Icon: Hammer },
  { mr: "ग्रामपंचायत स्तरावरील संस्था सक्षमीकरण", en: "Strengthening village institutions", value: 16, target: 16, Icon: Building2 },
  { mr: "उपजीविका विकास व सामाजिक न्याय", en: "Livelihood development and social justice", value: 17, target: 23, Icon: Scale },
  { mr: "लोकसहभाग व श्रमदानातून लोकचळवळ", en: "Community participation and volunteering", value: 5, target: 5, Icon: Users },
  { mr: "नाविन्यपूर्ण उपक्रम", en: "Innovative initiatives", value: 5, target: 5, Icon: CircleCheck },
];

export const villageWorkMetrics = [
  { mr: "बांधलेल्या सांडपाणी वाहिन्या", en: "Wastewater drains built", value: 384, target: 384, unit: "distance", Icon: Workflow },
  { mr: "बांधलेले रस्ते", en: "Roads built", value: 55, target: 80, unit: "distance", Icon: ArrowLeftRight },
  { mr: "बांधलेली शौचालये", en: "Toilets built", value: 712, target: 712, Icon: Toilet },
  { mr: "बसवलेली पाणी जोडणी", en: "Water connections installed", value: 612, target: null, Icon: Droplet },
  { mr: "विद्युतीकृत घरे", en: "Homes connected to electricity", value: 1308, target: 1280, Icon: Zap },
] as const;

const copy = {
  mr: {
    heading: "प्रगती मीटर",
    campaign: "मुख्यमंत्री समृद्ध पंचायतराज अभियान",
    score: "अभियानाचे एकूण गुण",
    works: "गावातील इतर विकासकामांची स्थिती",
    points: "गुण",
    distance: "किमी",
    target: "ध्येय",
    noTarget: "ध्येय उपलब्ध नाही",
    upcoming: "प्रधानमंत्री आवास योजना, एलईडी पथदिवे आणि इतर कामांची माहिती लवकरच.",
    source: "संदर्भातील नमुना आकडेवारी.",
  },
  en: {
    heading: "Progress meter",
    campaign: "Chief Minister’s Samruddha Panchayati Raj Campaign",
    score: "Overall campaign score",
    works: "Other village development works",
    points: "pts",
    distance: "km",
    target: "Target",
    noTarget: "Target unavailable",
    upcoming: "Updates on Pradhan Mantri Awas Yojana, LED streetlights and other works are coming soon.",
    source: "Sample figures from the reference.",
  },
} as const;

type Language = keyof typeof copy;

export function VillageProgress({ lang, data }: { lang: Language; data?: VillageDashboardData | undefined }) {
  const t = copy[lang];
  const locale = lang === "mr" ? "mr-IN" : "en-IN";
  const number = new Intl.NumberFormat(locale);
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 2 });
  const campaign = campaignMetrics.map((item, index) => ({ ...item, value: data?.scores[index] ?? item.value }));
  const works = villageWorkMetrics.map((item, index) => ({ ...item, ...data?.works[index] }));
  const totalScore = campaign.reduce((sum, item) => sum + item.value, 0);
  const totalTarget = campaign.reduce((sum, item) => sum + item.target, 0);

  function renderMetric(item: (typeof campaign)[number] | (typeof works)[number], unit?: string) {
    const { value, target, Icon } = item;
    const completion = target === null ? 0 : value / target;

    return (
      <li className="home-progress-card" key={item.en}>
        <span className="home-icon"><Icon size={19} aria-hidden="true" /></span>
        <div className="home-progress-metric">
          <h4>{item[lang]}</h4>
          <p className="home-progress-value"><strong>{number.format(value)}</strong> {unit}</p>
          {target === null ? (
            <p className="home-progress-detail">{t.noTarget}</p>
          ) : (
            <>
              <div className="home-progress-track" aria-hidden="true">
                <span style={{ width: `${Math.min(completion, 1) * 100}%` }} />
              </div>
              <p className="home-progress-detail">
                <span>{percent.format(completion)}</span>
                <span>{t.target} {number.format(target)} {unit}</span>
              </p>
            </>
          )}
        </div>
      </li>
    );
  }

  return (
    <section className="site-container home-progress" aria-labelledby="village-progress-title">
      <header className="home-section-heading">
        <h2 id="village-progress-title">{t.heading}</h2>
      </header>
      <div className="home-progress-panel">
        <div className="home-progress-summary">
          <h3>{t.campaign}</h3>
          <div className="home-progress-ring" style={{ "--progress-score": `${100 * Math.min(totalScore / totalTarget, 1)}%` } as CSSProperties}>
            <p><strong>{number.format(totalScore)}</strong><span> / {number.format(totalTarget)}</span></p>
          </div>
          <p>{t.score}</p>
        </div>
        <ul className="home-progress-grid home-progress-campaign">
          {campaign.map((item) => renderMetric(item, t.points))}
        </ul>
      </div>
      <div className="home-progress-panel">
        <h3 className="home-progress-works-title">{t.works}</h3>
        <ul className="home-progress-grid home-progress-works">
          {works.map((item) => renderMetric(item, "unit" in item ? t[item.unit] : undefined))}
          <li className="home-progress-upcoming">{t.upcoming}</li>
        </ul>
      </div>
      {!data && <p className="home-progress-source">{t.source}</p>}
    </section>
  );
}
