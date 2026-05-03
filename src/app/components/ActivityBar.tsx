import React from 'react';
import {
  Files,
  Search,
  GitBranch,
  Package,
  Settings,
  UserCircle,
  Bug,
  FlaskConical,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Theme, getThemeColors } from '../utils/themeConfig';

export type ActivityView = 'explorer' | 'search' | 'git' | 'extensions';

interface ActivityBarProps {
  activeView: ActivityView;
  onViewChange: (view: ActivityView) => void;
  theme: Theme;
  errorCount?: number;
}

interface ActivityItem {
  id: ActivityView;
  icon: React.FC<{ className?: string }>;
  label: string;
  badge?: number;
}

const TOP_ITEMS: ActivityItem[] = [
  { id: 'explorer', icon: Files, label: 'Explorer (Ctrl+Shift+E)' },
  { id: 'search', icon: Search, label: 'Search (Ctrl+Shift+F)' },
  { id: 'git', icon: GitBranch, label: 'Source Control (Ctrl+Shift+G)' },
  { id: 'extensions', icon: Package, label: 'Extensions (Ctrl+Shift+X)' },
];

export const ActivityBar: React.FC<ActivityBarProps> = ({
  activeView,
  onViewChange,
  theme,
  errorCount = 0,
}) => {
  const c = getThemeColors(theme);

  return (
    <div
      className="flex flex-col items-center justify-between w-12 flex-shrink-0 select-none py-1"
      style={{ background: c.bgActivityBar, borderRight: `1px solid ${c.border}` }}
    >
      {/* Top Icons */}
      <div className="flex flex-col items-center gap-0.5 w-full">
        {TOP_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;

          return (
            <div key={item.id} className="relative w-full group" title={item.label}>
              {/* Active indicator line */}
              {isActive && (
                <motion.div
                  layoutId="activity-indicator"
                  className="absolute left-0 top-0 bottom-0 w-0.5 bg-white rounded-r"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <button
                onClick={() => onViewChange(item.id)}
                className="w-full flex justify-center py-3 transition-colors relative"
                style={{
                  color: isActive ? '#ffffff' : 'rgba(255,255,255,0.45)',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.85)';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.45)';
                }}
              >
                <Icon className="w-[22px] h-[22px]" />
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className="absolute top-1.5 right-1.5 min-w-[16px] h-4 flex items-center justify-center rounded-full text-[10px] px-1 bg-blue-500 text-white"
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Bottom Icons */}
      <div className="flex flex-col items-center gap-0.5 w-full pb-1">
        {errorCount > 0 && (
          <div className="relative w-full" title="Problems">
            <button className="w-full flex justify-center py-3 text-red-400 hover:text-red-300 transition-colors relative">
              <Bug className="w-[22px] h-[22px]" />
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 flex items-center justify-center rounded-full text-[10px] px-1 bg-red-500 text-white">
                {errorCount}
              </span>
            </button>
          </div>
        )}
        <div title="Run & Debug">
          <button className="w-full flex justify-center py-3 transition-colors" style={{ color: 'rgba(255,255,255,0.45)' }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.85)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.45)')}
          >
            <FlaskConical className="w-[22px] h-[22px]" />
          </button>
        </div>
        <div title="Settings">
          <button className="w-full flex justify-center py-3 transition-colors" style={{ color: 'rgba(255,255,255,0.45)' }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.85)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.45)')}
          >
            <Settings className="w-[22px] h-[22px]" />
          </button>
        </div>
        <div title="Account">
          <button className="w-full flex justify-center py-3 transition-colors" style={{ color: 'rgba(255,255,255,0.45)' }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.85)')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.45)')}
          >
            <UserCircle className="w-[22px] h-[22px]" />
          </button>
        </div>
      </div>
    </div>
  );
};
