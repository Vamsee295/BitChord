import { X } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useUi } from '@/state/ui';

interface ShortcutItem {
  keys: string[];
  label: string;
}

const PLAYBACK_SHORTCUTS: readonly ShortcutItem[] = [
  { keys: ['Space'], label: 'Play / Pause' },
  { keys: ['←', '→'], label: 'Seek back / forward 5 seconds' },
  { keys: ['⌘ / Ctrl', '→'], label: 'Next track' },
  { keys: ['⌘ / Ctrl', '←'], label: 'Previous track' },
  { keys: ['⌘ / Ctrl', '↑ / ↓'], label: 'Volume up / down' },
  { keys: ['M'], label: 'Mute / Unmute' },
];

const NAVIGATION_SHORTCUTS: readonly ShortcutItem[] = [
  { keys: ['⌘ / Ctrl', 'F'], label: 'Focus search' },
  { keys: ['/'], label: 'Focus search' },
  { keys: ['L'], label: 'Toggle Lyrics panel' },
  { keys: ['Q', 'U'], label: 'Toggle Up Next queue' },
  { keys: ['Esc'], label: 'Close dialog, full screen, or panel' },
  { keys: ['?'], label: 'Show keyboard shortcuts' },
];

function ShortcutGroup({ title, items }: { title: string; items: readonly ShortcutItem[] }) {
  return (
    <div>
      <h3 className="mx-1 mt-3 mb-1.5 type-subhead-emphasized uppercase text-secondary">{title}</h3>
      <ul className="overflow-hidden rounded-[10px] bg-quinary">
        {items.map((item) => (
          <li
            key={item.label + item.keys.join('+')}
            className="flex items-center justify-between gap-3 px-3 py-2.5 [&+&]:border-t-[0.5px] [&+&]:border-t-divider"
          >
            <span className="type-body text-primary">{item.label}</span>
            <span className="flex flex-none items-center gap-1">
              {item.keys.map((k, idx) => (
                <kbd
                  key={`${k}-${idx}`}
                  className="inline-flex min-w-6 items-center justify-center rounded-[5px] bg-quaternary px-1.5 py-0.5 type-caption-2 font-mono text-primary"
                >
                  {k}
                </kbd>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Modal cheat-sheet of keyboard shortcuts, opened with "?" or from Settings. */
export function KeyboardShortcutsModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-(--z-modal) grid animate-fade place-items-center bg-scrim"
      onPointerDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="flex max-h-[min(640px,calc(100vh-48px))] w-[min(620px,calc(100vw-32px))] animate-zoom flex-col rounded-[14px] bg-page shadow-glass"
        role="dialog"
        aria-modal="true"
        aria-label="Keyboard shortcuts"
      >
        <header className="flex items-center justify-between px-5 pt-[18px] pb-2">
          <h2 className="type-title-2-emphasized">Keyboard Shortcuts</h2>
          <button
            className="grid size-[30px] place-items-center rounded-full bg-quinary text-secondary hover:bg-quaternary"
            aria-label="Close"
            onClick={onClose}
          >
            <X size={16} />
          </button>
        </header>

        <div className="grid gap-4 overflow-y-auto px-5 pb-5 sm:grid-cols-2">
          <ShortcutGroup title="Playback" items={PLAYBACK_SHORTCUTS} />
          <ShortcutGroup title="Navigation & Panels" items={NAVIGATION_SHORTCUTS} />
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function useShowShortcuts() {
  return useUi((s) => s.showShortcuts);
}
