import { describe, expect, it } from 'vitest';
import { parseAmount, parseGoal, progress, totalMl } from './intake';

describe('parseAmount', () => {
  it('elfogad pozitív számokat, vesszővel is', () => {
    expect(parseAmount('250')).toEqual({ ok: true, value: 250 });
    expect(parseAmount(' 120,5 ')).toEqual({ ok: true, value: 120.5 });
  });
  it.each(['', 'abc', '0', '-5', 'NaN', 'Infinity', '1e9', '99999'])('elutasítja: %s', (v) => {
    expect(parseAmount(v).ok).toBe(false);
  });
});

describe('parseGoal', () => {
  it('üres cél nem hiba', () => expect(parseGoal('  ')).toBeNull());
  it('érvénytelen cél hibát ad', () => expect(parseGoal('0')).toMatchObject({ ok: false }));
});

describe('progress', () => {
  it('cél nélkül vagy érvénytelen célnál null', () => {
    expect(progress(500, null)).toBeNull();
    expect(progress(500, 0)).toBeNull();
    expect(progress(500, NaN)).toBeNull();
  });
  it('a sáv 100%-nál telít, a valós arány megmarad', () => {
    expect(progress(1500, 1000)).toEqual({ percent: 150, barFraction: 1 });
    expect(progress(250, 1000)).toEqual({ percent: 25, barFraction: 0.25 });
  });
});

describe('totalMl', () => {
  it('a bejegyzésekből számol', () => {
    expect(totalMl([])).toBe(0);
    expect(totalMl([{ id: 1, ml: 150, time: '' }, { id: 2, ml: 250, time: '' }])).toBe(400);
  });
});
