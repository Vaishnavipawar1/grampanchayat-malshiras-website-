import temple from "../assets/bhuleshwar-temple-full.webp";
import hill from "../assets/malshiras-story/01-malshiras-hills-1600.webp";
import serviceCounter from "../assets/malshiras-story/06-citizen-services-1600.webp";
import civicRoad from "../assets/illustrative-civic-road.jpg";
import { bhuleshwarPhotoLicense, bhuleshwarPhotoSource } from "../lib/malshiras";
import type { Language } from "../lib/municipal-sections";

const photos = {
  temple: {
    src: temple, mr: "भुलेश्वर मंदिर, माळशिरस", en: "Bhuleshwar Temple, Malshiras", width: 1600, height: 1200,
    credit: "DesiBoy101", source: bhuleshwarPhotoSource, license: bhuleshwarPhotoLicense, licenseName: "CC BY 4.0",
  },
  hill: {
    src: hill, mr: "माळशिरसहून दिसणारी भुलेश्वर मंदिराची टेकडी", en: "Bhuleshwar Temple hill seen from Malshiras", width: 1600, height: 900,
    credit: "Amit Chippa", source: "https://commons.wikimedia.org/wiki/File:Bhuleshwar_Temple_Malsiras_Pune_longShot.jpg",
    license: "https://creativecommons.org/licenses/by-sa/3.0/", licenseName: "CC BY-SA 3.0",
  },
  services: {
    src: serviceCounter, mr: "नागरिक सेवा केंद्राचे प्रातिनिधिक चित्र", en: "Illustrative image of a citizen service counter", width: 1600, height: 900,
  },
  road: {
    src: civicRoad, mr: "ग्रामीण रस्त्याचे प्रातिनिधिक छायाचित्र", en: "Illustrative photograph of a regional rural road",
  },
} as const;

export function VillagePhoto({ image, lang }: { image: keyof typeof photos; lang: Language }) {
  const photo = photos[image];
  return (
    <figure className={`village-photo village-photo-${image}`}>
      <img src={photo.src} alt={photo[lang]} width={"width" in photo ? photo.width : undefined} height={"height" in photo ? photo.height : undefined} loading="lazy" decoding="async" />
      <figcaption>
        {photo[lang]}
        {"credit" in photo && <span> · <a href={photo.source}>{photo.credit}</a> · <a href={photo.license}>{photo.licenseName}</a></span>}
      </figcaption>
    </figure>
  );
}
