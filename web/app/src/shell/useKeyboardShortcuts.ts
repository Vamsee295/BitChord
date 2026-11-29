import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { getPlayhead, usePlayer } from '@/state/player';
import { useUi } from '@/state/ui';

const SEEK_STEP_SEC = 5;

/** Typing in a field shouldn't trigger the player. */
function typing(target: EventTarget | null): boolean {
  const element = target as HTMLElement | null;
  if (!element) return false;
  return element.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(element.tagName);
}

function focusSearch(navigate: ReturnType<typeof useNavigate>) {
  const field = document.querySelector<HTMLInputElement>('input[type="search"]');
  if (field) return field.focus();
  navigate('/search');
  // The search page is lazy: focus its field once it has rendered (for up to 3 s).
  const started = performance.now();
  const attempt = () => {
    const field = document.querySelector<HTMLInputElement>('input[type="search"]');
    if (field) field.focus();
    else if (performance.now() - started < 3000) setTimeout(attempt, 50);
  };
  attempt();
}

/**
 * The web player's shortcuts: Space play/pause; ←/→ seek 5s; ⌘/Ctrl+→/←
 * next/previous; ⌘/Ctrl+↑/↓ volume; M mute; L lyrics; Q/U Up Next;
 * ⌘/Ctrl+F or "/" focuses search; "?" toggles the shortcuts cheat sheet;
 * Esc closes overlays/panels.
 */
export function useKeyboardShortcuts() {
  const navigate = useNavigate();
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey) return;
      const player = usePlayer.getState();
      const ui = useUi.getState();
      const command = event.metaKey || event.ctrlKey;

      if (command && (event.key === 'f' || event.key === 'F')) {
        event.preventDefault();
        return focusSearch(navigate);
      }
      if (typing(event.target)) return;

      if (event.key === ' ' && !command) {
        // A focused button already answers Space itself.
        if ((event.target as HTMLElement | null)?.closest('button, a, [role="slider"]')) return;
        event.preventDefault();
        return player.togglePlay();
      }
      if (event.key === '/' && !command) {
        event.preventDefault();
        return focusSearch(navigate);
      }
      if (event.key === '?' && !command) {
        event.preventDefault();
        return ui.setShowShortcuts(!ui.showShortcuts);
      }
      if (event.key === 'Escape') {
        if (ui.showShortcuts) {
          ui.setShowShortcuts(false);
          return;
        }
        // A menu or dialog over the player closes first, on its own.
        if ((event.target as HTMLElement | null)?.closest('[role="menu"], [role="dialog"]:not([data-full-screen])')) return;
        if (ui.fullScreen) ui.setFullScreen(false);
        else if (ui.sidePanel) ui.closeSidePanel();
        return;
      }

      if (!command) {
        const lower = event.key.toLowerCase();
        if (lower === 'm') {
          event.preventDefault();
          return player.toggleMute();
        }
        if (lower === 'l') {
          event.preventDefault();
          return ui.toggleSidePanel('lyrics');
        }
        if (lower === 'q' || lower === 'u') {
          event.preventDefault();
          return ui.toggleSidePanel('up-next');
        }
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          if ((event.target as HTMLElement | null)?.closest('[role="slider"]')) return;
          const pos = getPlayhead()?.sec;
          if (pos === undefined) return;
          event.preventDefault();
          const duration = player.nowPlaying?.durationSec ?? Infinity;
          const delta = event.key === 'ArrowRight' ? SEEK_STEP_SEC : -SEEK_STEP_SEC;
          return player.seek(Math.min(duration, Math.max(0, pos + delta)));
        }
        return;
      }

      switch (event.key) {
        case 'ArrowRight':
          event.preventDefault();
          return player.next();
        case 'ArrowLeft':
          event.preventDefault();
          return player.previous();
        case 'ArrowUp':
          event.preventDefault();
          return player.setVolume(player.volume + 0.1);
        case 'ArrowDown':
          event.preventDefault();
          return player.setVolume(player.volume - 0.1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate]);
}
