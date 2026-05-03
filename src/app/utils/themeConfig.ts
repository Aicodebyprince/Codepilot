export type Theme = 'dark' | 'light';

export interface ThemeColors {
  bg: string;
  bgSidebar: string;
  bgSecondary: string;
  bgTertiary: string;
  bgTabActive: string;
  bgTabInactive: string;
  bgHover: string;
  bgActive: string;
  bgInput: string;
  bgStatusBar: string;
  bgActivityBar: string;
  bgTitleBar: string;
  bgConsole: string;
  bgCodeBlock: string;
  border: string;
  borderLight: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textWhite: string;
  scrollbar: string;
  scrollbarThumb: string;
}

export const getThemeColors = (theme: Theme): ThemeColors => {
  const isDark = theme === 'dark';
  return {
    bg: isDark ? '#1e1e1e' : '#ffffff',
    bgSidebar: isDark ? '#1e1e1e' : '#f3f3f3',
    bgSecondary: isDark ? '#252526' : '#f0f0f0',
    bgTertiary: isDark ? '#2d2d30' : '#e8e8e8',
    bgTabActive: isDark ? '#1e1e1e' : '#ffffff',
    bgTabInactive: isDark ? '#2d2d30' : '#ececec',
    bgHover: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
    bgActive: isDark ? '#37373d' : '#d6ebff',
    bgInput: isDark ? '#3c3c3c' : '#ffffff',
    bgStatusBar: '#007acc',
    bgActivityBar: isDark ? '#333333' : '#2c2c2c',
    bgTitleBar: isDark ? '#323233' : '#dddddd',
    bgConsole: isDark ? '#1e1e1e' : '#f8f8f8',
    bgCodeBlock: isDark ? '#0d0d0d' : '#f5f5f5',
    border: isDark ? '#3c3c3c' : '#d4d4d4',
    borderLight: isDark ? '#2d2d2d' : '#e5e5e5',
    textPrimary: isDark ? '#cccccc' : '#333333',
    textSecondary: isDark ? '#9d9d9d' : '#6b6b6b',
    textMuted: isDark ? '#6a6a6a' : '#9a9a9a',
    textWhite: isDark ? '#ffffff' : '#1a1a1a',
    scrollbar: isDark ? '#1e1e1e' : '#f0f0f0',
    scrollbarThumb: isDark ? '#424242' : '#c1c1c1',
  };
};

export const FILE_ICON_COLORS: Record<string, { color: string; bg: string; label: string }> = {
  tsx: { color: '#61dafb', bg: 'rgba(97,218,251,0.12)', label: 'TS' },
  ts: { color: '#3178c6', bg: 'rgba(49,120,198,0.12)', label: 'TS' },
  jsx: { color: '#f0db4f', bg: 'rgba(240,219,79,0.12)', label: 'JS' },
  js: { color: '#f0db4f', bg: 'rgba(240,219,79,0.12)', label: 'JS' },
  css: { color: '#a855f7', bg: 'rgba(168,85,247,0.12)', label: 'CSS' },
  scss: { color: '#cc6699', bg: 'rgba(204,102,153,0.12)', label: 'SCSS' },
  html: { color: '#f97316', bg: 'rgba(249,115,22,0.12)', label: 'HTML' },
  json: { color: '#22c55e', bg: 'rgba(34,197,94,0.12)', label: 'JSON' },
  md: { color: '#64748b', bg: 'rgba(100,116,139,0.12)', label: 'MD' },
  py: { color: '#3b82f6', bg: 'rgba(59,130,246,0.12)', label: 'PY' },
  txt: { color: '#9ca3af', bg: 'rgba(156,163,175,0.12)', label: 'TXT' },
};

export const getFileIconConfig = (filename: string) => {
  const ext = filename.split('.').pop()?.toLowerCase() ?? '';
  return FILE_ICON_COLORS[ext] ?? { color: '#9ca3af', bg: 'rgba(156,163,175,0.12)', label: 'FILE' };
};
