import { ArrowRight } from "lucide-react";

const department = {
  mr: "ग्रामविकास व पंचायतराज विभाग",
  en: "Rural Development and Panchayat Raj",
};

const deputyChiefMinister = {
  mr: "माननीय उपमुख्यमंत्री",
  en: "Hon’ble Deputy Chief Minister",
};

const chiefMinister = {
  photo: "devendra-fadnavis.png",
  mr: { name: "देवेंद्र फडणवीस", role: "माननीय मुख्यमंत्री" },
  en: { name: "Devendra Fadnavis", role: "Hon’ble Chief Minister" },
};

const ministers = [
  {
    photo: "eknath-shinde.jpeg",
    mr: { name: "एकनाथ शिंदे", role: deputyChiefMinister.mr },
    en: { name: "Eknath Shinde", role: deputyChiefMinister.en },
  },
  {
    photo: "sunetra-pawar.jpg",
    mr: { name: "सुनेत्रा अजित पवार", role: deputyChiefMinister.mr },
    en: { name: "Sunetra Ajit Pawar", role: deputyChiefMinister.en },
  },
  {
    photo: "jayakumar-gore.png",
    mr: { name: "जयकुमार गोरे", role: `माननीय मंत्री, ${department.mr}` },
    en: { name: "Jayakumar Gore", role: `Hon’ble Minister, ${department.en}` },
  },
  {
    photo: "yogesh-kadam.png",
    mr: { name: "योगेश कदम", role: `माननीय राज्यमंत्री, ${department.mr}` },
    en: { name: "Yogesh Kadam", role: `Hon’ble Minister of State, ${department.en}` },
  },
];

const administrators = [
  {
    photo: "chandrakant-pulkundwar.png",
    mr: { name: "डॉ. चंद्रकांत पुलकुंडवार", role: `सचिव, ${department.mr}` },
    en: { name: "Dr. Chandrakant Pulkundwar", role: `Secretary, ${department.en}` },
  },
  {
    photo: "sheetal-teli-ugale.jpeg",
    mr: { name: "शीतल तेली-उगले", role: "विभागीय आयुक्त, पुणे" },
    en: { name: "Sheetal Teli-Ugale", role: "Divisional Commissioner, Pune" },
  },
  {
    photo: "gajanan-patil.png",
    mr: { name: "गजानन पाटील", role: "मुख्य कार्यकारी अधिकारी, पुणे जिल्हा परिषद" },
    en: { name: "Gajanan Patil", role: "Chief Executive Officer, Pune Zilla Parishad" },
  },
];

type Language = "mr" | "en";

function OfficialCard({ official, lang, featured = false }: {
  official: typeof chiefMinister;
  lang: Language;
  featured?: boolean;
}) {
  const { name, role } = official[lang];

  return (
    <li className={featured ? "home-official home-official-featured" : "home-official"}>
      <img src={`/officials/${official.photo}`} alt="" width={110} height={136} loading="lazy" decoding="async" />
      <div>
        <h4>{name}</h4>
        <p>{role}</p>
      </div>
    </li>
  );
}

export function MunicipalOfficials({ lang }: { lang: Language }) {
  const mr = lang === "mr";

  return (
    <section className="site-container home-officials-section" aria-labelledby="officials-title">
      <header className="home-section-heading">
        <h2 id="officials-title">{mr ? "माननीय मंत्री व पदाधिकारी" : "Hon’ble Ministers and Officials"}</h2>
      </header>
      <div className="home-officials-groups">
        <section className="home-officials-group" aria-labelledby="ministers-title">
          <h3 id="ministers-title">{mr ? "महाराष्ट्र शासनाचे मंत्री" : "Maharashtra Government Ministers"}</h3>
          <ul className="home-officials-list home-officials-ministers">
            <OfficialCard official={chiefMinister} lang={lang} featured />
            {ministers.map((official) => <OfficialCard key={official.photo} official={official} lang={lang} />)}
          </ul>
        </section>
        <section className="home-officials-group home-officials-administration" aria-labelledby="officials-administration-title">
          <h3 id="officials-administration-title">{mr ? "प्रशासकीय पदाधिकारी" : "Administrative Officials"}</h3>
          <ul className="home-officials-list">
            {administrators.map((official) => <OfficialCard key={official.photo} official={official} lang={lang} />)}
          </ul>
        </section>
      </div>
      <a className="home-link" href="/administration#representatives">
        {mr ? "माळशिरस ग्रामपंचायतीचे पदाधिकारी" : "Malshiras Gram Panchayat officials"}
        <ArrowRight size={17} aria-hidden="true" />
      </a>
    </section>
  );
}
