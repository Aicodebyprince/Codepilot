import React from 'react';
import {
  GitBranch,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Wifi,
} from 'lucide-react';
import { Theme } from '../utils/themeConfig';

interface StatusBarProps {
  theme: Theme;
  language?: string;
  lineCol?: { line: number; col: number };
  errors?: number;
  warnings?: number;
  branch?: string;
  isRunning?: boolean;
  onThemeToggle?: () => void;
}

export const StatusBar: React.FC<StatusBarProps> = ({
  theme,
  language = 'TypeScript',
  lineCol = { line: 1, col: 1 },
  errors = 0,
  warnings = 1,
  branch = 'main',
  isRunning = false,
  onThemeToggle,
}) => {
  const statusBg = '#007acc';
  const textColor = 'rgba(255,255,255,0.9)';
  const itemHover = 'rgba(255,255,255,0.12)';

  const StatusItem: React.FC<{
    children: React.ReactNode;
    title?: string;
    onClick?: () => void;
    className?: string;
  }> = ({ children, title, onClick, className = '' }) => (
    <button
      title={title}
      onClick={onClick}
      className={`flex items-center gap-1 px-2 py-0.5 h-full text-xs transition-colors rounded-sm ${className}`}
      style={{ color: textColor }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.background = itemHover;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
      }}
    >
      {children}
    </button>
  );

  return (
    <div
      className="flex items-center justify-between h-[22px] px-1 flex-shrink-0 select-none overflow-hidden"
      style={{ background: statusBg }}
    >
      {/* Left section */}
      <div className="flex items-center h-full">
        <StatusItem title={`Branch: ${branch}`}>
          <GitBranch className="w-3 h-3" />
          <span>{branch}</span>
        </StatusItem>

        {isRunning ? (
          <StatusItem title="Building...">
            <Loader2 className="w-3 h-3 animate-spin" />
            <span>Building</span>
          </StatusItem>
        ) : (
          <StatusItem title="No build running">
            <CheckCircle2 className="w-3 h-3" />
          </StatusItem>
        )}

        <StatusItem
          title={`${errors} Error${errors !== 1 ? 's' : ''}`}
          className={errors > 0 ? 'text-red-200' : ''}
        >
          <AlertCircle className="w-3 h-3" />
          <span>{errors}</span>
        </StatusItem>

        <StatusItem
          title={`${warnings} Warning${warnings !== 1 ? 's' : ''}`}
          className={warnings > 0 ? 'text-yellow-200' : ''}
        >
          <AlertTriangle className="w-3 h-3" />
          <span>{warnings}</span>
        </StatusItem>
      </div>

      {/* Right section */}
      <div className="flex items-center h-full">
        <StatusItem title="Go to Line/Column">
          <span>Ln {lineCol.line}, Col {lineCol.col}</span>
        </StatusItem>

        <StatusItem title="Select Indentation">
          <span>Spaces: 2</span>
        </StatusItem>

        <StatusItem title="Select Encoding">
          <span>UTF-8</span>
        </StatusItem>

        <StatusItem title="Select End of Line Sequence">
          <span>LF</span>
        </StatusItem>

        <StatusItem title={`Language Mode: ${language}`}>
          <span>{language}</span>
        </StatusItem>

        <StatusItem title="Toggle Theme" onClick={onThemeToggle}>
          <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
        </StatusItem>

        <StatusItem title="Remote Connection">
          <Wifi className="w-3 h-3" />
          <span>localhost:5173</span>
        </StatusItem>

        <StatusItem title="Notifications">
          <RefreshCw className="w-3 h-3" />
        </StatusItem>
      </div>
    </div>
  );
};

