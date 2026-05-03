import React from 'react';
import { Keyboard, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Theme, getThemeColors } from '../utils/themeConfig';

interface ShortcutGroup {
  title: string;
  items: Array<{ action: string; keys: string }>;
}

interface KeyboardShortcutsModalProps {
  open: boolean;
  onClose: () => void;
  theme: Theme;
}

const SHORTCUTS: ShortcutGroup[] = [
  {
    title: 'Navigation',
    items: [
      { action: 'Toggle Explorer', keys: 'Ctrl+Shift+E' },
      { action: 'Toggle Search', keys: 'Ctrl+Shift+F' },
      { action: 'Toggle Source Control', keys: 'Ctrl+Shift+G' },
      { action: 'Toggle Extensions', keys: 'Ctrl+Shift+X' },
    ],
  },
  {
    title: 'Editor',
    items: [
      { action: 'Quick Open', keys: 'Ctrl+P' },
      { action: 'Close Active Tab', keys: 'Ctrl+W' },
      { action: 'Run Code', keys: 'Ctrl+Alt+N' },
      { action: 'Toggle Word Wrap', keys: 'Alt+Z' },
    ],
  },
  {
    title: 'Productivity',
    items: [
      { action: 'Command Palette', keys: 'Ctrl+Shift+P' },
      { action: 'Toggle Theme', keys: 'Ctrl+J' },
      { action: 'Open Shortcuts', keys: 'Ctrl+/' },
      { action: 'Dismiss Overlay', keys: 'Esc' },
    ],
  },
];

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({ open, onClose, theme }) => {
  const c = getThemeColors(theme);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[80]"
            style={{ background: 'rgba(5, 8, 14, 0.65)', backdropFilter: 'blur(6px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            className="fixed left-1/2 top-1/2 z-[90] w-[92vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border"
            style={{
              background: theme === 'dark' ? 'rgba(18, 24, 35, 0.95)' : 'rgba(252, 254, 255, 0.95)',
              borderColor: c.border,
              boxShadow: '0 30px 80px rgba(3, 7, 18, 0.45)',
            }}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="flex items-center justify-between border-b px-5 py-3" style={{ borderColor: c.border }}>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400">
                  <Keyboard className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: c.textWhite }}>Keyboard Shortcuts</p>
                  <p className="text-xs" style={{ color: c.textMuted }}>Fast controls for a pro workflow</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="rounded p-1.5"
                style={{ color: c.textSecondary }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = c.bgHover)}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = 'transparent')}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid gap-4 p-5 md:grid-cols-3">
              {SHORTCUTS.map((group) => (
                <div key={group.title} className="rounded-xl border p-3" style={{ borderColor: c.border, background: c.bgSecondary }}>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: c.textMuted }}>{group.title}</p>
                  <div className="space-y-2">
                    {group.items.map((item) => (
                      <div key={item.action} className="flex items-center justify-between gap-2 text-xs">
                        <span style={{ color: c.textPrimary }}>{item.action}</span>
                        <kbd className="rounded border px-1.5 py-0.5 font-mono text-[11px]"
                          style={{ borderColor: c.border, color: c.textSecondary, background: c.bg }}
                        >
                          {item.keys}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
