import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Terminal,
  Trash2,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  AlertTriangle,
  Info,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ConsoleLog, ProblemItem, mockProblems } from '../data/mockData';
import { Theme, getThemeColors } from '../utils/themeConfig';

type ConsoleTab = 'output' | 'terminal' | 'problems' | 'debug';

interface ConsoleProps {
  logs: ConsoleLog[];
  onClear: () => void;
  theme: Theme;
}

// ─── Log Row ──────────────────────────────────────────────────────────────────
const LogRow: React.FC<{ log: ConsoleLog; theme: Theme }> = ({ log, theme }) => {
  const c = getThemeColors(theme);

  const config = {
    error: { color: '#f87171', bg: 'rgba(248,113,113,0.06)', Icon: AlertCircle },
    warning: { color: '#fbbf24', bg: 'rgba(251,191,36,0.06)', Icon: AlertTriangle },
    success: { color: '#4ade80', bg: 'rgba(74,222,128,0.06)', Icon: CheckCircle2 },
    info: { color: '#60a5fa', bg: 'rgba(96,165,250,0.06)', Icon: Info },
  }[log.type];

  const { Icon } = config;

  return (
    <motion.div
      initial={{ opacity: 0, x: -4 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.12 }}
      className="flex items-start gap-2 px-3 py-1.5 group"
      style={{ background: 'transparent' }}
      onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.background = c.bgHover)}
      onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.background = 'transparent')}
    >
      <Icon className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: config.color }} />
      <span className="text-xs font-mono flex-1 leading-relaxed break-all" style={{ color: c.textPrimary }}>
        {log.message}
      </span>
      <span
        className="text-[10px] font-mono flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ color: c.textMuted }}
      >
        {log.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </span>
    </motion.div>
  );
};

// ─── Terminal ─────────────────────────────────────────────────────────────────
const TerminalPanel: React.FC<{ theme: Theme }> = ({ theme }) => {
  const c = getThemeColors(theme);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'prompt', text: 'user@codepilot:~/project$ npm run dev' },
    { type: 'output', text: '' },
    { type: 'output', text: '> codepilot-ai@1.0.0 dev' },
    { type: 'output', text: '> vite' },
    { type: 'output', text: '' },
    { type: 'success', text: '  VITE v5.0.0  ready in 234 ms' },
    { type: 'output', text: '' },
    { type: 'info', text: '  ➜  Local:   http://localhost:5173/' },
    { type: 'info', text: '  ➜  Network: use --host to expose' },
    { type: 'output', text: '' },
  ]);
  const termEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim();
    const newHistory = [
      ...history,
      { type: 'prompt', text: `user@codepilot:~/project$ ${trimmed}` },
    ];

    const responses: Record<string, { type: string; text: string }[]> = {
      'ls': [
        { type: 'output', text: 'node_modules/  public/  scripts/  src/' },
        { type: 'output', text: 'package.json  README.md  tailwind.config.ts' },
      ],
      'pwd': [{ type: 'output', text: '/home/user/codepilot-project' }],
      'clear': [],
      'npm test': [
        { type: 'output', text: '' },
        { type: 'output', text: '> codepilot-ai@1.0.0 test' },
        { type: 'output', text: '> vitest run' },
        { type: 'output', text: '' },
        { type: 'output', text: ' ✓ src/components/Button.test.tsx (5 tests)' },
        { type: 'output', text: ' ✓ src/utils/helpers.test.ts (8 tests)' },
        { type: 'success', text: ' Test Files  2 passed (2)' },
        { type: 'success', text: ' Tests       13 passed (13)' },
        { type: 'output', text: ' Duration    348ms' },
      ],
      'git status': [
        { type: 'output', text: 'On branch main' },
        { type: 'output', text: 'Changes not staged for commit:' },
        { type: 'warning', text: '  modified:   src/components/Button.tsx' },
        { type: 'warning', text: '  modified:   src/App.tsx' },
        { type: 'info', text: '  new file:   src/hooks/useTheme.ts' },
      ],
      'python3 scripts/analyze.py src': [
        { type: 'output', text: '🔍 Analyzing project at: /home/user/codepilot-project/src' },
        { type: 'output', text: '' },
        { type: 'output', text: '═══════════════════════════════════════════════════════════' },
        { type: 'output', text: '  CodePilot AI — Code Quality Report' },
        { type: 'output', text: '═══════════════════════════════════════════════════════════' },
        { type: 'info', text: '  📁 Files analyzed  : 7' },
        { type: 'info', text: '  📏 Lines of code   : 428' },
        { type: 'warning', text: '  ⚠️  Total issues    : 4' },
        { type: 'success', text: '  ⭐ Average score   : 88.5/100' },
        { type: 'output', text: '═══════════════════════════════════════════════════════════' },
        { type: 'success', text: '  🟢 Button.tsx          Score: 94.5/100' },
        { type: 'success', text: '  🟢 Header.tsx          Score: 91.0/100' },
        { type: 'success', text: '  🟢 App.tsx             Score: 89.5/100' },
        { type: 'warning', text: '  🟡 helpers.ts          Score: 78.0/100' },
      ],
    };

    const reply = trimmed === 'clear'
      ? []
      : (responses[trimmed] || [{ type: 'error', text: `command not found: ${trimmed}` }]);

    setHistory(trimmed === 'clear' ? [] : [...newHistory, ...reply]);
    setInput('');
  }, [history]);

  const textColors: Record<string, string> = {
    prompt: '#4fc3f7',
    output: getThemeColors(theme).textPrimary,
    success: '#4ade80',
    warning: '#fbbf24',
    error: '#f87171',
    info: '#93c5fd',
  };

  return (
    <div className="flex flex-col h-full">
      <div
        className="flex-1 overflow-y-auto p-3 font-mono text-xs"
        style={{ scrollbarWidth: 'thin', scrollbarColor: `${getThemeColors(theme).scrollbarThumb} transparent` }}
      >
        {history.map((line, i) => (
          <div key={i} className="leading-relaxed" style={{ color: textColors[line.type] || textColors.output }}>
            {line.text || <>&nbsp;</>}
          </div>
        ))}
        <div ref={termEndRef} />
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 px-3 py-2 border-t" style={{ borderColor: getThemeColors(theme).border }}>
        <span className="text-xs font-mono" style={{ color: '#4fc3f7' }}>❯</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCommand(input)}
          className="flex-1 bg-transparent text-xs font-mono outline-none"
          style={{ color: getThemeColors(theme).textPrimary }}
          placeholder="Type a command..."
          autoFocus
        />
      </div>
    </div>
  );
};

// ─── Problems Panel ───────────────────────────────────────────────────────────
const ProblemsPanel: React.FC<{ problems: ProblemItem[]; theme: Theme }> = ({ problems, theme }) => {
  const c = getThemeColors(theme);

  const getSeverityConfig = (severity: ProblemItem['severity']) => ({
    error: { color: '#f87171', Icon: AlertCircle, label: 'Error' },
    warning: { color: '#fbbf24', Icon: AlertTriangle, label: 'Warning' },
    info: { color: '#60a5fa', Icon: Info, label: 'Info' },
  }[severity]);

  if (problems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-2">
        <CheckCircle2 className="w-8 h-8" style={{ color: '#4ade80' }} />
        <p className="text-xs" style={{ color: c.textSecondary }}>No problems detected</p>
      </div>
    );
  }

  return (
    <div className="overflow-y-auto h-full" style={{ scrollbarWidth: 'thin' }}>
      {problems.map((problem) => {
        const config = getSeverityConfig(problem.severity);
        const { Icon } = config;
        return (
          <div
            key={problem.id}
            className="flex items-start gap-2.5 px-3 py-2 cursor-pointer transition-colors border-b"
            style={{ borderColor: c.borderLight }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.background = c.bgHover)}
            onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.background = 'transparent')}
          >
            <Icon className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: config.color }} />
            <div className="flex-1 min-w-0">
              <p className="text-xs" style={{ color: c.textPrimary }}>{problem.message}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] font-mono" style={{ color: c.textMuted }}>
                  {problem.file}:{problem.line}:{problem.col}
                </span>
                <span className="text-[10px]" style={{ color: c.textMuted }}>{problem.source}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ─── Debug Panel ─────────────────────────────────────────────────────────────
const DebugPanel: React.FC<{ theme: Theme }> = ({ theme }) => {
  const c = getThemeColors(theme);
  return (
    <div className="flex flex-col items-center justify-center h-full gap-3 px-6">
      <Lock className="w-8 h-8" style={{ color: c.textMuted }} />
      <p className="text-xs text-center" style={{ color: c.textSecondary }}>
        No debug session active
      </p>
      <button className="px-4 py-1.5 rounded text-xs text-white"
        style={{ background: '#007acc' }}>
        Start Debugging (F5)
      </button>
    </div>
  );
};

// ─── Main Console ─────────────────────────────────────────────────────────────
export const Console: React.FC<ConsoleProps> = ({ logs, onClear, theme }) => {
  const c = getThemeColors(theme);
  const [activeTab, setActiveTab] = useState<ConsoleTab>('output');
  const [isMinimized, setIsMinimized] = useState(false);
  const logsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTab === 'output') {
      logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, activeTab]);

  const errorCount = mockProblems.filter((p) => p.severity === 'error').length;
  const warningCount = mockProblems.filter((p) => p.severity === 'warning').length;

  const TABS: {
    id: ConsoleTab;
    label: string;
    badge?: number;
    badgeColor?: string;
  }[] = [
    { id: 'output', label: 'OUTPUT' },
    { id: 'terminal', label: 'TERMINAL' },
    {
      id: 'problems',
      label: 'PROBLEMS',
      badge: errorCount + warningCount,
      badgeColor: errorCount > 0 ? '#f87171' : '#fbbf24',
    },
    { id: 'debug', label: 'DEBUG CONSOLE' },
  ];

  return (
    <div
      className="flex flex-col"
      style={{
        height: isMinimized ? 36 : '100%',
        background: c.bgConsole,
        borderTop: `1px solid ${c.border}`,
        transition: 'height 0.2s ease',
        overflow: 'hidden',
      }}
    >
      {/* Tab Bar */}
      <div
        className="flex items-center flex-shrink-0"
        style={{
          background: c.bgSecondary,
          borderBottom: isMinimized ? 'none' : `1px solid ${c.border}`,
          height: 36,
        }}
      >
        <div className="flex items-center flex-1 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setIsMinimized(false);
                }}
                className="flex items-center gap-1.5 px-4 h-full text-[11px] relative transition-colors flex-shrink-0"
                style={{
                  color: isActive ? c.textWhite : c.textSecondary,
                  borderBottom: isActive ? `2px solid #007acc` : '2px solid transparent',
                }}
              >
                {tab.label}
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span
                    className="px-1.5 py-0.5 rounded-full text-[9px] font-bold text-white"
                    style={{ background: tab.badgeColor }}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-0.5 px-2 flex-shrink-0">
          {activeTab === 'output' && (
            <button
              onClick={onClear}
              title="Clear Output"
              className="p-1.5 rounded transition-colors"
              style={{ color: c.textMuted }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = c.textPrimary;
                (e.currentTarget as HTMLButtonElement).style.background = c.bgHover;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = c.textMuted;
                (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
              }}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={() => setIsMinimized((m) => !m)}
            title={isMinimized ? 'Maximize' : 'Minimize'}
            className="p-1.5 rounded transition-colors"
            style={{ color: c.textMuted }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = c.textPrimary;
              (e.currentTarget as HTMLButtonElement).style.background = c.bgHover;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = c.textMuted;
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
            }}
          >
            {isMinimized ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Panel Content */}
      {!isMinimized && (
        <div className="flex-1 overflow-hidden">
          {activeTab === 'output' && (
            <div
              className="h-full overflow-y-auto py-1"
              style={{ scrollbarWidth: 'thin', scrollbarColor: `${c.scrollbarThumb} transparent` }}
            >
              {logs.length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <p className="text-xs" style={{ color: c.textMuted }}>No output to display</p>
                </div>
              ) : (
                <>
                  <AnimatePresence>
                    {logs.map((log) => (
                      <LogRow key={log.id} log={log} theme={theme} />
                    ))}
                  </AnimatePresence>
                  <div ref={logsEndRef} />
                </>
              )}
            </div>
          )}

          {activeTab === 'terminal' && <TerminalPanel theme={theme} />}

          {activeTab === 'problems' && (
            <ProblemsPanel problems={mockProblems} theme={theme} />
          )}

          {activeTab === 'debug' && <DebugPanel theme={theme} />}
        </div>
      )}
    </div>
  );
};
