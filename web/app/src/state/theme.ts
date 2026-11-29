import { create } from 'zustand';

export type ThemeMode = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'bitchord:theme';

function loadMode(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
  } catch {
    // ignore storage errors
  }
  return 'system';
}

function osPrefersDark(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function resolveTheme(mode: ThemeMode): ResolvedTheme {
  if (mode === 'light' || mode === 'dark') return mode;
  return osPrefersDark() ? 'dark' : 'light';
}

function applyTheme(resolved: ResolvedTheme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.theme = resolved;
  root.classList.toggle('dark', resolved === 'dark');
}

interface ThemeState {
  mode: ThemeMode;
  resolved: ResolvedTheme;
  setMode: (mode: ThemeMode) => void;
}

const initialMode = loadMode();
const initialResolved = resolveTheme(initialMode);

export const useTheme = create<ThemeState>()((set) => ({
  mode: initialMode,
  resolved: initialResolved,
  setMode(mode) {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // ignore storage errors
    }
    const resolved = resolveTheme(mode);
    applyTheme(resolved);
    set({ mode, resolved });
  },
}));

let initialized = false;

/** Applies the saved/OS theme to <html> and listens for OS appearance changes. */
export function initTheme() {
  const { mode } = useTheme.getState();
  applyTheme(resolveTheme(mode));
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', () => {
    const current = useTheme.getState();
    if (current.mode !== 'system') return;
    const resolved = resolveTheme('system');
    applyTheme(resolved);
    useTheme.setState({ resolved });
  });
}
