import React, { useState } from 'react';
import {
  Code2,
  Sun,
  Moon,
  Play,
  Settings,
  Search,
  Bell,
  Loader2,
  Keyboard,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Theme, getThemeColors } from '../utils/themeConfig';

interface TopBarProps {
  theme: Theme;
  onThemeToggle: () => void;
  onRun: () => void;
  onOpenShortcuts: () => void;
  isRunning?: boolean;
  activeFile?: string;
  compact?: boolean;
}

const MENU_ITEMS = ['File', 'Edit', 'Selection', 'View', 'Go', 'Run', 'Terminal', 'Help'];

export const TopBar: React.FC<TopBarProps> = ({
  theme,
  onThemeToggle,
  onRun,
  onOpenShortcuts,
  isRunning = false,
  activeFile,
  compact = false,
}) => {
  const c = getThemeColors(theme);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [showSearch, setShowSearch] = useState(false);

  const menuDropdowns: Record<string, string[]> = {
    File: ['New File  Ctrl+N', 'New Folder', '-', 'Open File  Ctrl+O', 'Save  Ctrl+S', 'Save All'],
    Edit: ['Undo  Ctrl+Z', 'Redo  Ctrl+Y', '-', 'Find  Ctrl+F', 'Replace  Ctrl+H'],
    View: ['Command Palette  Ctrl+Shift+P', '-', 'Toggle Sidebar  Ctrl+B', 'Toggle Panel  Ctrl+J'],
    Run: ['Start Debugging  F5', 'Run Code  Ctrl+Alt+N', 'Stop  Shift+F5'],
    Terminal: ['New Terminal  Ctrl+`', 'Split Terminal', 'Run Task'],
    Help: ['Keyboard Shortcuts  Ctrl+/', 'Release Notes', 'About CodePilot AI'],
  };

  return (
    <div className="flex flex-col flex-shrink-0 select-none" style={{ background: c.bgTitleBar }}>
      <div className="flex h-10 items-center gap-1 px-2" style={{ borderBottom: `1px solid ${c.border}` }}>
        <div className="mr-2 flex items-center gap-2 rounded-lg px-2 py-1" style={{ background: c.bgInput }}>
          <Code2 className="h-4 w-4 text-cyan-400" />
          <span className="text-sm font-semibold" style={{ color: c.textPrimary }}>CodePilot AI</span>
          <Sparkles className="h-3.5 w-3.5 text-blue-400/80" />
        </div>

        {!compact && (
          <div className="flex items-center">
            {MENU_ITEMS.map((item) => {
              const hasDropdown = item in menuDropdowns;
              const isOpen = openMenu === item;
              return (
                <div key={item} className="relative">
                  <button
                    className="rounded px-2.5 py-1 text-xs transition-colors"
                    style={{ color: c.textPrimary, background: isOpen ? c.bgActive : 'transparent' }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background = c.bgHover;
                      if (openMenu && hasDropdown) setOpenMenu(item);
                    }}
                    onMouseLeave={(e) => {
                      if (!isOpen) (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                    }}
                    onClick={() => hasDropdown && setOpenMenu(isOpen ? null : item)}
                  >
                    {item}
                  </button>

                  <AnimatePresence>
                    {isOpen && hasDropdown && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={() => setOpenMenu(null)} />
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.12 }}
                          className="absolute left-0 top-full z-50 mt-0.5 w-64 overflow-hidden rounded-md py-1"
                          style={{
                            background: theme === 'dark' ? '#252526' : '#f3f3f3',
                            border: `1px solid ${c.border}`,
                            boxShadow: '0 12px 24px rgba(0, 0, 0, 0.35)',
                          }}
                        >
                          {menuDropdowns[item].map((menuItem, idx) => (
                            menuItem === '-' ? (
                              <div key={idx} style={{ height: 1, margin: '4px 0', background: c.border }} />
                            ) : (
                              <button
                                key={idx}
                                className="w-full px-4 py-1 text-left text-xs"
                                style={{ color: c.textPrimary }}
                                onMouseEnter={(e) => {
                                  (e.currentTarget as HTMLButtonElement).style.background = '#0078d4';
                                  (e.currentTarget as HTMLButtonElement).style.color = '#ffffff';
                                }}
                                onMouseLeave={(e) => {
                                  (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                                  (e.currentTarget as HTMLButtonElement).style.color = c.textPrimary;
                                }}
                                onClick={() => setOpenMenu(null)}
                              >
                                {menuItem}
                              </button>
                            )
                          ))}
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex flex-1 justify-center">
          {showSearch ? (
            <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: compact ? 180 : 280 }} className="relative">
              <Search className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2" style={{ color: c.textSecondary }} />
              <input
                autoFocus
                placeholder="Search files (Ctrl+P)"
                className="w-full rounded py-1 pl-7 pr-3 text-xs"
                style={{ background: c.bgInput, border: `1px solid ${c.border}`, color: c.textPrimary, outline: 'none' }}
                onBlur={() => setShowSearch(false)}
                onKeyDown={(e) => e.key === 'Escape' && setShowSearch(false)}
              />
            </motion.div>
          ) : (
            <button
              className="flex items-center gap-2 rounded px-3 py-1 text-xs"
              style={{ background: c.bgInput, border: `1px solid ${c.border}`, color: c.textSecondary, width: compact ? 180 : 280 }}
              onClick={() => setShowSearch(true)}
            >
              <Search className="h-3 w-3" />
              <span className="flex-1 truncate text-left">{activeFile || 'Search files (Ctrl+P)'}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-1">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onRun}
            disabled={isRunning}
            className="flex items-center gap-1.5 rounded px-3 py-1 text-xs font-medium text-white"
            style={{ background: isRunning ? '#475569' : '#10b981' }}
          >
            {isRunning ? <Loader2 className="h-3 w-3 animate-spin" /> : <Play className="h-3 w-3 fill-current" />}
            <span>{isRunning ? 'Running' : 'Run'}</span>
          </motion.button>

          <button
            title="Keyboard Shortcuts"
            onClick={onOpenShortcuts}
            className="rounded p-1.5 transition"
            style={{ color: c.textSecondary }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = c.bgHover;
              (e.currentTarget as HTMLButtonElement).style.color = c.textPrimary;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
              (e.currentTarget as HTMLButtonElement).style.color = c.textSecondary;
            }}
          >
            <Keyboard className="h-4 w-4" />
          </button>

          {!compact && (
            <button
              title="Notifications"
              className="rounded p-1.5 transition"
              style={{ color: c.textSecondary }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = c.bgHover;
                (e.currentTarget as HTMLButtonElement).style.color = c.textPrimary;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                (e.currentTarget as HTMLButtonElement).style.color = c.textSecondary;
              }}
            >
              <Bell className="h-4 w-4" />
            </button>
          )}

          <button
            onClick={onThemeToggle}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="rounded p-1.5 transition"
            style={{ color: c.textSecondary }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = c.bgHover;
              (e.currentTarget as HTMLButtonElement).style.color = c.textPrimary;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
              (e.currentTarget as HTMLButtonElement).style.color = c.textSecondary;
            }}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {!compact && (
            <button
              title="Settings"
              className="rounded p-1.5 transition"
              style={{ color: c.textSecondary }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = c.bgHover;
                (e.currentTarget as HTMLButtonElement).style.color = c.textPrimary;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                (e.currentTarget as HTMLButtonElement).style.color = c.textSecondary;
              }}
            >
              <Settings className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
