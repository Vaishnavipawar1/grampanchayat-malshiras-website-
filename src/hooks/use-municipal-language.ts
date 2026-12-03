import { useEffect, useState } from "react";

export function useMunicipalLanguage() {
  const [lang, setLang] = useState<"mr" | "en">("mr");

  useEffect(() => {
    setLang(localStorage.getItem("malshiras-language") === "en" ? "en" : "mr");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en-IN" : "mr-IN";
  }, [lang]);

  function toggleLanguage() {
    const next = lang === "mr" ? "en" : "mr";
    setLang(next);
    localStorage.setItem("malshiras-language", next);
  }

  return [lang, toggleLanguage] as const;
}
