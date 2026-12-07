import { createContext, useContext, useMemo, useReducer, type ReactNode } from 'react';
import { parseGoal, totalMl, type Entry } from '../lib/intake';

interface State {
  entries: Entry[];
  goalText: string;
  nextId: number;
}

type Action =
  | { type: 'add'; ml: number }
  | { type: 'remove'; id: number }
  | { type: 'reset' }
  | { type: 'goal'; text: string };

const initial: State = { entries: [], goalText: '', nextId: 1 };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'add': {
      const time = new Date().toLocaleTimeString('hu-HU', { hour: '2-digit', minute: '2-digit' });
      return { ...state, nextId: state.nextId + 1, entries: [...state.entries, { id: state.nextId, ml: action.ml, time }] };
    }
    case 'remove':
      return { ...state, entries: state.entries.filter((e) => e.id !== action.id) };
    case 'reset':
      return { ...state, entries: [] };
    case 'goal':
      return { ...state, goalText: action.text };
  }
}

interface IntakeContextValue {
  entries: Entry[];
  total: number;
  goalText: string;
  goalResult: ReturnType<typeof parseGoal>;
  goal: number | null;
  add: (ml: number) => void;
  remove: (id: number) => void;
  reset: () => void;
  setGoalText: (text: string) => void;
}

const IntakeContext = createContext<IntakeContextValue | null>(null);

/** Csak a böngésző aktuális munkamenetében, memóriában él; nem kerül szerverre vagy tárhelyre. */
export function IntakeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const value = useMemo<IntakeContextValue>(() => {
    const goalResult = parseGoal(state.goalText);
    return {
      entries: state.entries,
      total: totalMl(state.entries),
      goalText: state.goalText,
      goalResult,
      goal: goalResult && goalResult.ok ? goalResult.value : null,
      add: (ml) => dispatch({ type: 'add', ml }),
      remove: (id) => dispatch({ type: 'remove', id }),
      reset: () => dispatch({ type: 'reset' }),
      setGoalText: (text) => dispatch({ type: 'goal', text }),
    };
  }, [state]);
  return <IntakeContext.Provider value={value}>{children}</IntakeContext.Provider>;
}

export function useIntake() {
  const ctx = useContext(IntakeContext);
  if (!ctx) throw new Error('IntakeProvider hiányzik.');
  return ctx;
}
