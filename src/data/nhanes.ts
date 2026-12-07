export interface ResearchGroup {
  label: string;
  value: number;
  n: number;
}

export interface ResearchDataset {
  title: string;
  unit: string;
  weighted: boolean;
  sample: string;
  filtering: string;
  missing: string;
  groups: ResearchGroup[];
}

/**
 * Ellenőrzött, ténylegesen beolvasott NHANES-adat helye.
 * Amíg a DR1TOT_L (DR1_320Z) és a demográfiai fájl feldolgozása nem készült el,
 * ez az érték null, és a felület üres állapotot mutat – kitalált eredmény nélkül.
 */
export const researchDataset: ResearchDataset | null = null;
