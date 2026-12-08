import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchEntries, fetchVillageRecord, publicContentKey } from "../lib/municipal-content";
import { getMunicipalSection, type MunicipalSection } from "../lib/municipal-sections";
import { readVillageDashboard } from "../lib/village-dashboard";
import { localDemoActive } from "../lib/local-municipal-demo";

function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  return hydrated;
}

export function useLocalDemo() {
  const hydrated = useHydrated();
  return hydrated && localDemoActive();
}

export function usePublicEntries(section: MunicipalSection) {
  return useQuery({
    queryKey: [...publicContentKey, section.slug],
    queryFn: () => fetchEntries(section, true),
    enabled: useHydrated(),
    refetchInterval: 30_000,
    retry: 1,
  });
}

const notices = getMunicipalSection("notices")!;

export function usePublicNotices() {
  return usePublicEntries(notices);
}

export function usePublicVillage() {
  const query = useQuery({
    queryKey: [...publicContentKey, "ideal-dashboard"],
    queryFn: fetchVillageRecord,
    enabled: useHydrated(),
    refetchInterval: 30_000,
    retry: 1,
  });
  return readVillageDashboard(query.data?.content_en);
}
