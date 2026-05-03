import { Link } from 'react-router';
import {
  ArrowRight,
  Bot,
  FolderTree,
  TerminalSquare,
  Sun,
  Moon,
  Sparkles,
  Code2,
  PanelsTopLeft,
  ShieldCheck,
  Workflow,
  WandSparkles,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Theme } from '../utils/themeConfig';

interface LandingPageProps {
  theme: Theme;
  onThemeToggle: () => void;
}

const FEATURES = [
  {
    title: 'AI Assistant',
    description: 'Contextual hints, debugging guidance, and completion ideas as you code.',
    icon: Bot,
  },
  {
    title: 'Multi-Tab Monaco Editor',
    description: 'Real IDE behavior with tabbed editing and language-aware syntax highlighting.',
    icon: Code2,
  },
  {
    title: 'Nested File Explorer',
    description: 'Expandable directories with drag-and-drop management for project organization.',
    icon: FolderTree,
  },
  {
    title: 'Execution Console',
    description: 'Simulated runtime logs, outputs, and errors for realistic frontend demos.',
    icon: TerminalSquare,
  },
  {
    title: 'Resizable IDE Layout',
    description: 'Professional panel resizing inspired by modern desktop development tools.',
    icon: PanelsTopLeft,
  },
  {
    title: 'Smooth UX System',
    description: 'Premium transitions, micro-interactions, and responsive behavior across devices.',
    icon: WandSparkles,
  },
];

const STACK = ['React', 'TypeScript', 'Tailwind CSS', 'Monaco Editor', 'Motion', 'Vite'];

const STATS = [
  { label: 'Interactive Panels', value: '4' },
  { label: 'Demo-Ready Features', value: '20+' },
  { label: 'Frontend Only', value: '100%' },
];

const sectionMotion = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function LandingPage({ theme, onThemeToggle }: LandingPageProps) {
  const isDark = theme === 'dark';

  const colors = {
    bodyBg: isDark
      ? 'radial-gradient(850px 450px at 8% -10%, rgba(56,189,248,0.18), transparent 58%), radial-gradient(950px 480px at 95% 8%, rgba(16,185,129,0.14), transparent 60%), #070b14'
      : 'radial-gradient(850px 450px at 8% -10%, rgba(56,189,248,0.22), transparent 58%), radial-gradient(950px 480px at 95% 8%, rgba(16,185,129,0.15), transparent 60%), #eef6fc',
    textMain: isDark ? '#e8f0fc' : '#0f2437',
    textMuted: isDark ? '#9fb2ca' : '#45627b',
    glass: isDark ? 'rgba(13, 20, 33, 0.66)' : 'rgba(255, 255, 255, 0.72)',
    glassBorder: isDark ? 'rgba(140, 168, 197, 0.24)' : 'rgba(120, 146, 170, 0.4)',
    glow: isDark ? '0 22px 60px rgba(5, 9, 18, 0.52)' : '0 18px 45px rgba(99, 138, 168, 0.28)',
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background: colors.bodyBg,
        color: colors.textMain,
        fontFamily: '"Space Grotesk", "Segoe UI", sans-serif',
      }}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <header
          className="mb-10 flex items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur-md"
          style={{ background: colors.glass, borderColor: colors.glassBorder, boxShadow: colors.glow }}
        >
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/90 text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide">CodePilot AI</p>
              <p className="text-[11px]" style={{ color: colors.textMuted }}>Premium AI Developer Interface</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onThemeToggle}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border transition"
              style={{ borderColor: colors.glassBorder, background: colors.glass }}
              title="Toggle theme"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              to="/editor"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-400"
            >
              Open Editor
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </header>

        <motion.section
          initial="hidden"
          animate="visible"
          variants={sectionMotion}
          className="mb-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.16em]"
              style={{ borderColor: colors.glassBorder, color: colors.textMuted }}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Frontend Only - Demo Ready
            </p>

            <h1 className="mb-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              The AI-native IDE interface that feels production grade from day one.
            </h1>

            <p className="mb-6 max-w-2xl text-sm sm:text-base" style={{ color: colors.textMuted }}>
              CodePilot AI combines a modern editor, assistant, explorer, and console into one highly interactive frontend experience designed to impress users and judges instantly.
            </p>

            <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/editor"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
              >
                Launch Interactive Editor
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold transition"
                style={{ borderColor: colors.glassBorder, background: colors.glass }}
              >
                Watch UI Preview
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border px-4 py-3"
                  style={{ background: colors.glass, borderColor: colors.glassBorder }}
                >
                  <p className="text-xl font-bold">{stat.value}</p>
                  <p className="text-xs" style={{ color: colors.textMuted }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            className="rounded-3xl border p-4"
            style={{ background: colors.glass, borderColor: colors.glassBorder, boxShadow: colors.glow }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="mb-3 flex items-center justify-between rounded-xl border px-3 py-2"
              style={{ borderColor: colors.glassBorder, background: isDark ? '#0f172a' : '#dde9f5' }}
            >
              <span className="text-xs font-semibold">Live Experience Snapshot</span>
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] text-emerald-400">Online</span>
            </div>

            <div className="grid gap-3">
              {[
                'AI suggestions panel with animated responses',
                'Resizable IDE zones with pro controls',
                'Drag and drop file organization in explorer',
                'Keyboard shortcuts and theme switch system',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 rounded-lg border px-3 py-2"
                  style={{ borderColor: colors.glassBorder, background: isDark ? '#0f1a2d' : '#edf4fb' }}
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-cyan-400" />
                  <span className="text-sm" style={{ color: colors.textMuted }}>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          id="features"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionMotion}
          className="mb-14"
        >
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Feature System</h2>
            <span className="text-xs uppercase tracking-[0.14em]" style={{ color: colors.textMuted }}>Professional IDE UX</span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  key={feature.title}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border p-5"
                  style={{ background: colors.glass, borderColor: colors.glassBorder, boxShadow: colors.glow }}
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm" style={{ color: colors.textMuted }}>{feature.description}</p>
                </motion.article>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          id="demo"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionMotion}
          className="mb-14 rounded-3xl border p-4 sm:p-6"
          style={{ background: colors.glass, borderColor: colors.glassBorder, boxShadow: colors.glow }}
        >
          <div className="mb-4 flex items-center gap-2">
            <Workflow className="h-5 w-5 text-cyan-400" />
            <h2 className="text-xl font-semibold">Premium IDE Demo Preview</h2>
          </div>

          <div className="overflow-hidden rounded-2xl border" style={{ borderColor: colors.glassBorder }}>
            <div className="flex items-center gap-2 border-b px-3 py-2" style={{ borderColor: colors.glassBorder, background: isDark ? '#0f172a' : '#e1ebf6' }}>
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="ml-2 text-xs" style={{ color: colors.textMuted }}>codepilot-demo-session</span>
            </div>

            <div className="grid min-h-[280px] grid-cols-12">
              <aside className="col-span-3 border-r p-3" style={{ borderColor: colors.glassBorder, background: isDark ? '#0d1628' : '#edf4fb' }}>
                <p className="mb-2 text-[11px] uppercase tracking-[0.14em]" style={{ color: colors.textMuted }}>Explorer</p>
                <div className="space-y-1 text-xs">
                  {['src/', 'components/', 'FileExplorer.tsx', 'CodeEditor.tsx', 'LandingPage.tsx'].map((node, idx) => (
                    <div key={node} className="rounded px-2 py-1"
                      style={{ background: idx === 2 ? (isDark ? '#1f2937' : '#d7e6f4') : 'transparent' }}
                    >
                      {node}
                    </div>
                  ))}
                </div>
              </aside>

              <main className="col-span-6 border-r p-3" style={{ borderColor: colors.glassBorder, background: isDark ? '#0a1220' : '#f8fbff' }}>
                <div className="mb-2 flex gap-2 text-xs">
                  {['FileExplorer.tsx', 'EditorPage.tsx', 'AIChat.tsx'].map((tab, idx) => (
                    <span key={tab} className="rounded px-2 py-1"
                      style={{ background: idx === 1 ? (isDark ? '#233049' : '#dce8f5') : (isDark ? '#18253b' : '#ebf2f9') }}
                    >
                      {tab}
                    </span>
                  ))}
                </div>
                <pre className="text-[11px] leading-relaxed" style={{ color: colors.textMuted, fontFamily: '"IBM Plex Mono", monospace' }}>
{`const handleDrop = (source, folder) => {
  moveNode(source.id, folder.id);
  addLog('Moved file successfully');
};`}
                </pre>
              </main>

              <aside className="col-span-3 p-3" style={{ background: isDark ? '#0f1a2d' : '#edf4fb' }}>
                <p className="mb-2 text-[11px] uppercase tracking-[0.14em]" style={{ color: colors.textMuted }}>AI Assistant</p>
                <div className="space-y-2 text-xs">
                  <div className="rounded-xl px-2 py-1.5" style={{ background: isDark ? '#1c2c45' : '#dceaf7' }}>Can you optimize this drag logic?</div>
                  <div className="rounded-xl bg-cyan-500 px-2 py-1.5 text-white">Use immutable tree update helpers and memoized handlers.</div>
                  <div className="rounded-xl px-2 py-1.5" style={{ background: isDark ? '#1c2c45' : '#dceaf7' }}>Add keyboard shortcut hint too.</div>
                </div>
              </aside>
            </div>
          </div>
        </motion.section>

        <motion.section
          id="stack"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionMotion}
          className="mb-14"
        >
          <h2 className="mb-4 text-center text-2xl font-semibold">Tech Stack</h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {STACK.map((item) => (
              <span
                key={item}
                className="rounded-full border px-4 py-2 text-sm"
                style={{ background: colors.glass, borderColor: colors.glassBorder }}
              >
                {item}
              </span>
            ))}
          </div>
        </motion.section>

        <footer
          className="rounded-2xl border px-4 py-5 text-center text-xs"
          style={{ background: colors.glass, borderColor: colors.glassBorder, color: colors.textMuted }}
        >
          CodePilot AI - premium landing plus interactive IDE interface with frontend-only architecture.
        </footer>
      </div>
    </div>
  );
}
