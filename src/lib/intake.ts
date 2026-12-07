export const MAX_ENTRY_ML = 5000;
export const MAX_GOAL_ML = 20000;

export interface Entry {
  id: number;
  ml: number;
  time: string;
}

export type ParseResult = { ok: true; value: number } | { ok: false; error: string };

function parsePositive(text: string, max: number, label: string): ParseResult {
  const cleaned = text.trim().replace(',', '.');
  if (cleaned === '') return { ok: false, error: `Add meg a ${label} milliliterben.` };
  if (!/^\d+(\.\d+)?$/.test(cleaned)) {
    return { ok: false, error: 'Csak pozitív számot adj meg, például 200.' };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value) || value <= 0) {
    return { ok: false, error: 'A mennyiségnek nullánál nagyobbnak kell lennie.' };
  }
  if (value > max) {
    return { ok: false, error: `Legfeljebb ${max.toLocaleString('hu-HU')} ml adható meg.` };
  }
  return { ok: true, value };
}

export const parseAmount = (text: string) => parsePositive(text, MAX_ENTRY_ML, 'mennyiséget');

/** Üres szöveg = nincs cél (nem hiba). */
export function parseGoal(text: string): ParseResult | null {
  if (text.trim() === '') return null;
  return parsePositive(text, MAX_GOAL_ML, 'célt');
}

export const totalMl = (entries: Entry[]) => entries.reduce((sum, e) => sum + e.ml, 0);

/** Haladás a megadott célhoz; érvénytelen cél esetén null. A valós arány nincs 100%-ra vágva. */
export function progress(total: number, goal: number | null): { percent: number; barFraction: number } | null {
  if (goal === null || !Number.isFinite(goal) || goal <= 0) return null;
  const ratio = total / goal;
  return { percent: Math.round(ratio * 100), barFraction: Math.min(ratio, 1) };
}

export const formatMl = (ml: number) =>
  `${ml.toLocaleString('hu-HU', { maximumFractionDigits: 1 })} ml`;
