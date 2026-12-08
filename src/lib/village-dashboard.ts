import { z } from "zod";

export const villageFields = [
  { key: "area", mr: "क्षेत्रफळ (चौ. किमी.)", en: "Area (km²)" },
  { key: "population", mr: "लोकसंख्या", en: "Population" },
  { key: "income", mr: "उत्पन्न (₹)", en: "Income (₹)" },
  { key: "properties", mr: "मिळकत संख्या", en: "Number of properties" },
  { key: "rainfall", mr: "वार्षिक पाऊस (मिमी)", en: "Annual rainfall (mm)" },
] as const;

const number = z.number().finite().nonnegative();
const villageSchema = z.object({
  profile: z.object({
    area: number,
    population: number.int(),
    income: number.nullable(),
    properties: number.int().nullable(),
    rainfall: number.nullable(),
    cropsMr: z.string().max(400),
    cropsEn: z.string().max(400),
  }),
  scores: z.array(number.int()).length(8),
  works: z.array(z.object({ value: number, target: number.positive().nullable() })).length(5),
});

export type VillageDashboardData = z.infer<typeof villageSchema>;

export function validateVillageDashboard(data: VillageDashboardData) {
  return villageSchema.parse(data);
}

export function readVillageDashboard(text?: string): VillageDashboardData | undefined {
  if (!text) return undefined;
  try {
    const parsed = villageSchema.safeParse(JSON.parse(text));
    return parsed.success ? parsed.data : undefined;
  } catch {
    return undefined;
  }
}
