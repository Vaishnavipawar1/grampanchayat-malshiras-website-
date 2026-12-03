import {
  ClipboardList, Droplets, FileCheck, MessageSquareText, ReceiptText, WalletCards,
} from "lucide-react";
const images = import.meta.glob("../assets/malshiras-story/{01-malshiras-hills,02-sugarcane-farmers,03-bhuleshwar-temple,04-vegetable-market,05-regional-road,05-nazare-dam,06-citizen-services,07-purandar-landscape}-*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});

function photo(name, { author, source, license, location, alt, caption, position = "center" }) {
  const file = (width) => images[`../assets/malshiras-story/${name}-${width}.webp`];
  const desktop = file(1600);
  const compact = file(720);
  return {
    src: desktop || compact,
    compact: desktop && compact ? compact : undefined,
    credit: (desktop || compact) && source ? { author, source, license, location } : undefined,
    alt: desktop || compact ? alt : null,
    caption,
    position,
  };
}

const commons = "https://commons.wikimedia.org/wiki/File:";
const shareAlike = "https://creativecommons.org/licenses/by-sa/4.0/";

export const chapters = [
  {
    id: "land", at: 0, color: "#243a2a", motion: { from: { scale: 1.02 }, to: { scale: 1.1, yPercent: -2 } },
    photo: photo("01-malshiras-hills", {
      author: "Amit Chippa", source: `${commons}Bhuleshwar_Temple_Malsiras_Pune_longShot.jpg`, license: "https://creativecommons.org/licenses/by-sa/3.0/",
      location: ["माळशिरस · पुरंदर", "Malshiras · Purandar"],
      alt: ["माळशिरस गावाकडून दिसणारी भुलेश्वर मंदिराची टेकडी", "The Bhuleshwar Temple hill seen from Malshiras village"],
      position: "center 47%",
    }),
  },
  {
    id: "farming", at: 14, color: "#214735", motion: { from: { scale: 1.03, xPercent: 1 }, to: { scale: 1.12, xPercent: -2 } },
    photo: photo("02-sugarcane-farmers", {
      author: "Omar AV", source: `${commons}Village_life_,_Farmers_on_Sugar_cane_field_-_panoramio.jpg`,
      license: "https://creativecommons.org/licenses/by/3.0/",
      location: ["आंबवडे · प्रातिनिधिक", "Ambavade · illustrative"],
      alt: ["उसाच्या शेतात काम करणारे शेतकरी", "Farmers working in a sugarcane field"],
      position: "center 62%",
    }),
  },
  {
    id: "heritage", at: 28, color: "#573720", motion: { from: { scale: 1.11, xPercent: -4 }, to: { scale: 1.11, xPercent: 4 } },
    photo: photo("03-bhuleshwar-temple", {
      author: "DesiBoy101", source: `${commons}Bhuleshwar_Temple,_Malshiras_(59766).jpg`, license: "https://creativecommons.org/licenses/by/4.0/",
      location: ["भुलेश्वर मंदिर · माळशिरस", "Bhuleshwar Temple · Malshiras"],
      alt: ["माळशिरस येथील भुलेश्वर मंदिर", "Bhuleshwar Temple in Malshiras"],
      position: "center 52%",
    }),
  },
  {
    id: "market", at: 42, color: "#56382b", motion: { from: { scale: 1.06, xPercent: 2 }, to: { scale: 1.16, xPercent: -3 } },
    photo: photo("04-vegetable-market", {
      author: "François Zeller", source: `${commons}Veggies_street_market_-_Mumbai_(Maharashtra,_India)_(33533867162).jpg`,
      license: "https://creativecommons.org/licenses/by-sa/2.0/",
      location: ["मुंबई · प्रातिनिधिक", "Mumbai · illustrative"],
      alt: ["महाराष्ट्रातील फेरीविक्रेत्याच्या गाडीवरील भाजीपाला", "Vegetables on a Maharashtra street vendor’s cart"],
      position: "center 54%",
    }),
  },
  {
    id: "development", at: 56, color: "#193d36", motion: { from: { scale: 1.04, yPercent: 1 }, to: { scale: 1.13, yPercent: -2 } },
    photo: photo("05-regional-road", {
      author: "Sharada Prasad CS", source: `${commons}An_Indian_highway_in_rural_Maharashtra.jpg`,
      license: "https://creativecommons.org/licenses/by/2.0/",
      location: ["महाराष्ट्र · प्रातिनिधिक", "Maharashtra · illustrative"],
      alt: ["ग्रामीण महाराष्ट्रातील डोंगररांगांमधून जाणारा रस्ता", "A road through the hills of rural Maharashtra"],
      position: "center 58%",
    }),
    detail: photo("05-nazare-dam", {
      author: "Bagdane Kailas", source: `${commons}Nazare_Dam,_Jejuri,_Tal._Purandar_Dist._Pune.jpg`, license: shareAlike,
      location: ["नाझरे धरण · पुरंदर", "Nazare Dam · Purandar"],
      alt: ["जेजुरीजवळील नाझरे धरण", "Nazare Dam near Jejuri"],
    }),
  },
  {
    id: "services", at: 70, color: "#123c2b",
    photo: photo("06-citizen-services", {
      alt: ["सेवा काउंटरवर अर्ज भरताना नागरिक आणि कागदपत्रे तपासणारे कर्मचारी", "A resident fills out an application while a staff member checks documents"],
      caption: ["AI-निर्मित प्रातिनिधिक चित्र", "AI-generated illustration"],
      position: "center 54%",
    }),
  },
  {
    id: "welcome", at: 85, color: "#453a27", motion: { from: { scale: 1.15 }, to: { scale: 1.01 } },
    photo: photo("07-purandar-landscape", {
      author: "Aryan Prajapati 18", source: `${commons}Scenery_from_kanifnath_Temple_of_purandar_fort.jpg`, license: "https://creativecommons.org/publicdomain/zero/1.0/",
      location: ["पुरंदर किल्ला परिसर · पुणे", "Purandar Fort area · Pune"],
      alt: ["पुरंदर किल्ल्याच्या परिसरातील निसर्गदृश्य", "A view of the landscape around Purandar Fort"],
      position: "center 45%",
    }),
  },
];

export const storyServices = [
  { id: "certificates", href: "/birth-certificate", Icon: FileCheck },
  { id: "tax", href: "/tax", Icon: ReceiptText },
  { id: "water", href: "/water-sanitation", Icon: Droplets },
  { id: "complaints", href: "/complaints", Icon: MessageSquareText },
  { id: "schemes", href: "/schemes", Icon: WalletCards },
  { id: "notices", href: "#public-notices", Icon: ClipboardList },
];

export const storyCopy = {
  mr: {
    district: "ता. पुरंदर · जि. पुणे",
    title: "माळशिरस ग्रामपंचायत",
    intro: "मातीशी नातं, संस्कृतीशी जिव्हाळा आणि प्रगतीची वाटचाल.",
    scroll: "माळशिरसचा प्रवास अनुभवण्यासाठी खाली स्क्रोल करा",
    about: "गावाची ओळख",
    representative: "प्रातिनिधिक दृश्य",
    imageCredit: "छायाचित्रांचे श्रेय",
    license: "परवाना",
    photoChanges: "क्रॉप आणि आकार बदलले आहेत",
    welcome: "आपले सहर्ष स्वागत",
    municipality: "माळशिरस ग्रामपंचायत",
    chapters: {
      farming: ["कष्टातून समृद्धीकडे", "शेती आणि कष्टकरी हातांच्या बळावर समृद्धीची वाटचाल."],
      heritage: ["भुलेश्वरचा वारसा", "माळशिरसच्या टेकडीवरचं भुलेश्वर मंदिर गावाची सांस्कृतिक ओळख आहे."],
      market: ["गावचं जनजीवन", "स्थानिक व्यापार आणि नागरिकांच्या सहकार्यातून गावाचं दैनंदिन जीवन घडतं."],
      development: ["विकासाचा नवा अध्याय", "नागरी सुविधा आणि शाश्वत विकासासाठी सातत्यपूर्ण प्रयत्न."],
      services: ["नागरिकांच्या सेवेसाठी सदैव तत्पर", "सुलभ सेवा, पारदर्शक प्रशासन आणि डिजिटल सुविधांकडे वाटचाल."],
      welcome: ["परंपरेचा वारसा, विकासाचा ध्यास."],
    },
    serviceLabels: { certificates: "प्रमाणपत्र सेवा", tax: "मालमत्ता कर", water: "पाणीपुरवठा", complaints: "तक्रारीबाबत माहिती", schemes: "शासकीय योजना", notices: "सूचना व माहिती" },
  },
  en: {
    district: "Purandar Taluka · Pune District",
    title: "Malshiras Gram Panchayat",
    intro: "Rooted in the land, connected by culture and looking towards the future.",
    scroll: "Scroll for the next scene",
    about: "About Malshiras",
    representative: "Illustrative image",
    imageCredit: "Photo credits",
    license: "Licence",
    photoChanges: "Cropped and resized",
    welcome: "Welcome to",
    municipality: "Malshiras Gram Panchayat",
    chapters: {
      farming: ["Growing through hard work", "Agriculture and the people who work the land help build a more prosperous future."],
      heritage: ["The heritage of Bhuleshwar", "The hilltop Bhuleshwar Temple is part of Malshiras village’s cultural identity."],
      market: ["Village life", "Local trade and everyday cooperation shape life in the village."],
      development: ["A new chapter in development", "Steady work towards better civic amenities and sustainable development."],
      services: ["Here to serve our citizens", "Easier access to services, transparent administration and a move towards digital access."],
      welcome: ["A heritage to cherish, a future to build."],
    },
    serviceLabels: { certificates: "Certificates", tax: "Property tax", water: "Water supply", complaints: "Grievance information", schemes: "Government schemes", notices: "Notices and information" },
  },
};
