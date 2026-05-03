import React, { useCallback, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
  FilePlus,
  FolderPlus,
  RefreshCw,
  MoreHorizontal,
  Search,
  GitBranch,
  Package,
  GripVertical,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FileNode } from '../data/mockData';
import { ActivityView } from './ActivityBar';
import { Theme, getThemeColors, getFileIconConfig } from '../utils/themeConfig';

interface FileExplorerProps {
  files: FileNode[];
  onFileSelect: (file: FileNode) => void;
  onMoveNode: (sourceId: string, targetFolderId: string | null) => void;
  activeFileId: string | null;
  theme: Theme;
  activeView: ActivityView;
}

interface TreeNodeProps {
  node: FileNode;
  level: number;
  activeFileId: string | null;
  expanded: Set<string>;
  onToggleFolder: (id: string) => void;
  onFileSelect: (file: FileNode) => void;
  onDragStart: (id: string) => void;
  onDragEnd: () => void;
  onDropToFolder: (folderId: string) => void;
  draggingId: string | null;
  dropTargetId: string | null;
  setDropTargetId: (id: string | null) => void;
  theme: Theme;
}

const SearchPanel: React.FC<{ theme: Theme }> = ({ theme }) => {
  const c = getThemeColors(theme);

  const results = [
    { file: 'Button.tsx', line: 18, text: 'variantStyles[variant]' },
    { file: 'EditorPage.tsx', line: 97, text: 'setConsoleLogs((prev) => [' },
    { file: 'AIChat.tsx', line: 246, text: 'const responseText = getAIResponse(text);' },
  ];

  return (
    <div className="h-full px-3 py-3">
      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5" style={{ color: c.textMuted }} />
        <input
          placeholder="Search in workspace"
          className="w-full rounded px-8 py-2 text-xs"
          style={{ background: c.bgInput, border: `1px solid ${c.border}`, color: c.textPrimary, outline: 'none' }}
        />
      </div>
      <div className="space-y-1">
        {results.map((result) => (
          <button
            key={`${result.file}-${result.line}`}
            className="w-full rounded px-2 py-1.5 text-left text-xs transition"
            style={{ color: c.textPrimary }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = c.bgHover)}
            onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = 'transparent')}
          >
            <p className="truncate text-[11px]" style={{ color: c.textSecondary }}>{result.file}:{result.line}</p>
            <p className="truncate font-mono text-[11px]">{result.text}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

const GitPanel: React.FC<{ theme: Theme }> = ({ theme }) => {
  const c = getThemeColors(theme);
  const changes = [
    { name: 'FileExplorer.tsx', status: 'M', color: '#f59e0b' },
    { name: 'LandingPage.tsx', status: 'M', color: '#f59e0b' },
    { name: 'KeyboardShortcutsModal.tsx', status: 'A', color: '#22c55e' },
  ];

  return (
    <div className="h-full px-3 py-3">
      <textarea
        className="mb-3 min-h-16 w-full rounded px-2 py-2 text-xs"
        placeholder="Commit message"
        style={{ background: c.bgInput, border: `1px solid ${c.border}`, color: c.textPrimary, outline: 'none' }}
      />
      <button className="mb-3 w-full rounded bg-blue-600 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500">
        Commit Changes
      </button>
      <div className="space-y-1">
        {changes.map((change) => (
          <div key={change.name} className="flex items-center rounded px-2 py-1.5 text-xs"
            onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.background = c.bgHover)}
            onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.background = 'transparent')}
          >
            <GitBranch className="mr-2 h-3.5 w-3.5" style={{ color: c.textMuted }} />
            <span className="flex-1 truncate" style={{ color: c.textPrimary }}>{change.name}</span>
            <span className="font-mono text-[11px]" style={{ color: change.color }}>{change.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ExtensionsPanel: React.FC<{ theme: Theme }> = ({ theme }) => {
  const c = getThemeColors(theme);
  const extensions = ['ESLint', 'Prettier', 'GitLens', 'Tailwind CSS IntelliSense', 'Error Lens'];

  return (
    <div className="h-full px-3 py-3">
      <div className="relative mb-3">
        <Package className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5" style={{ color: c.textMuted }} />
        <input
          placeholder="Search extensions"
          className="w-full rounded px-8 py-2 text-xs"
          style={{ background: c.bgInput, border: `1px solid ${c.border}`, color: c.textPrimary, outline: 'none' }}
        />
      </div>
      <div className="space-y-1">
        {extensions.map((name) => (
          <div key={name} className="rounded px-2 py-1.5 text-xs"
            onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.background = c.bgHover)}
            onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.background = 'transparent')}
          >
            <p style={{ color: c.textPrimary }}>{name}</p>
            <p className="text-[11px]" style={{ color: c.textMuted }}>Installed</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const TreeNode: React.FC<TreeNodeProps> = ({
  node,
  level,
  activeFileId,
  expanded,
  onToggleFolder,
  onFileSelect,
  onDragStart,
  onDragEnd,
  onDropToFolder,
  draggingId,
  dropTargetId,
  setDropTargetId,
  theme,
}) => {
  const c = getThemeColors(theme);
  const isFolder = node.type === 'folder';
  const isExpanded = expanded.has(node.id);
  const isActive = activeFileId === node.id;
  const isDropTarget = dropTargetId === node.id;

  const handleClick = () => {
    if (isFolder) {
      onToggleFolder(node.id);
      return;
    }
    onFileSelect(node);
  };

  const iconConfig = getFileIconConfig(node.name);

  return (
    <div>
      <div
        className="group relative mx-1 flex items-center gap-1 rounded-sm py-1"
        style={{
          paddingLeft: 8 + level * 12,
          paddingRight: 6,
          background: isActive ? c.bgActive : isDropTarget ? 'rgba(34,197,94,0.15)' : 'transparent',
          color: isActive ? c.textWhite : c.textPrimary,
          border: isDropTarget ? '1px dashed rgba(34,197,94,0.6)' : '1px solid transparent',
        }}
        draggable
        onDragStart={() => onDragStart(node.id)}
        onDragEnd={onDragEnd}
        onClick={handleClick}
        onMouseEnter={(e) => {
          if (!isActive && !isDropTarget) {
            (e.currentTarget as HTMLDivElement).style.background = c.bgHover;
          }
        }}
        onMouseLeave={(e) => {
          if (!isActive && !isDropTarget) {
            (e.currentTarget as HTMLDivElement).style.background = 'transparent';
          }
        }}
        onDragOver={(e) => {
          if (!isFolder || draggingId === node.id) return;
          e.preventDefault();
          setDropTargetId(node.id);
        }}
        onDrop={(e) => {
          if (!isFolder || draggingId === node.id) return;
          e.preventDefault();
          onDropToFolder(node.id);
        }}
      >
        <GripVertical className="h-3 w-3 opacity-0 transition group-hover:opacity-60" style={{ color: c.textMuted }} />

        {isFolder ? (
          <button className="flex h-4 w-4 items-center justify-center" onClick={(e) => { e.stopPropagation(); onToggleFolder(node.id); }}>
            {isExpanded ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
          </button>
        ) : (
          <span className="h-4 w-4" />
        )}

        {isFolder ? (
          isExpanded ? <FolderOpen className="h-4 w-4 text-amber-400" /> : <Folder className="h-4 w-4 text-amber-400" />
        ) : (
          <span
            className="inline-flex h-4 w-4 items-center justify-center rounded text-[8px] font-bold"
            style={{ background: iconConfig.bg, color: iconConfig.color }}
          >
            {iconConfig.label.slice(0, 2)}
          </span>
        )}

        <span className="truncate text-xs">{node.name}</span>

        {node.modified && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-amber-400" />}
      </div>

      <AnimatePresence initial={false}>
        {isFolder && isExpanded && node.children && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.16, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            {node.children.map((child) => (
              <TreeNode
                key={child.id}
                node={child}
                level={level + 1}
                activeFileId={activeFileId}
                expanded={expanded}
                onToggleFolder={onToggleFolder}
                onFileSelect={onFileSelect}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
                onDropToFolder={onDropToFolder}
                draggingId={draggingId}
                dropTargetId={dropTargetId}
                setDropTargetId={setDropTargetId}
                theme={theme}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FileExplorer: React.FC<FileExplorerProps> = ({
  files,
  onFileSelect,
  onMoveNode,
  activeFileId,
  theme,
  activeView,
}) => {
  const c = getThemeColors(theme);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dropTargetId, setDropTargetId] = useState<string | null>(null);

  const initialExpanded = useMemo(() => {
    const ids = new Set<string>();
    const walk = (nodes: FileNode[], depth: number) => {
      for (const node of nodes) {
        if (node.type === 'folder' && depth < 2) {
          ids.add(node.id);
          if (node.children) walk(node.children, depth + 1);
        }
      }
    };
    walk(files, 0);
    return ids;
  }, [files]);

  const [expanded, setExpanded] = useState<Set<string>>(initialExpanded);

  const onToggleFolder = useCallback((id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const panelTitle: Record<ActivityView, string> = {
    explorer: 'Explorer',
    search: 'Search',
    git: 'Source Control',
    extensions: 'Extensions',
  };

  const handleDropToFolder = (folderId: string) => {
    if (!draggingId) return;
    onMoveNode(draggingId, folderId);
    setDraggingId(null);
    setDropTargetId(null);
  };

  const handleDropToRoot = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!draggingId) return;
    onMoveNode(draggingId, null);
    setDraggingId(null);
    setDropTargetId(null);
  };

  const renderExplorer = () => (
    <div className="h-full overflow-y-auto py-2" style={{ scrollbarWidth: 'thin', scrollbarColor: `${c.scrollbarThumb} transparent` }}>
      <div
        className="mx-2 mb-2 rounded border border-dashed px-2 py-1.5 text-[11px]"
        style={{ borderColor: draggingId ? 'rgba(34,197,94,0.6)' : c.border, color: c.textMuted }}
        onDragOver={(e) => {
          e.preventDefault();
          setDropTargetId(null);
        }}
        onDrop={handleDropToRoot}
      >
        Drag files or folders here to move them to project root
      </div>

      {files.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          level={0}
          activeFileId={activeFileId}
          expanded={expanded}
          onToggleFolder={onToggleFolder}
          onFileSelect={onFileSelect}
          onDragStart={setDraggingId}
          onDragEnd={() => {
            setDraggingId(null);
            setDropTargetId(null);
          }}
          onDropToFolder={handleDropToFolder}
          draggingId={draggingId}
          dropTargetId={dropTargetId}
          setDropTargetId={setDropTargetId}
          theme={theme}
        />
      ))}
    </div>
  );

  return (
    <div className="flex h-full flex-col overflow-hidden" style={{ background: c.bgSidebar, borderRight: `1px solid ${c.border}` }}>
      <div className="flex items-center justify-between px-3 py-2" style={{ borderBottom: `1px solid ${c.border}` }}>
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: c.textSecondary }}>
          {panelTitle[activeView]}
        </span>

        {activeView === 'explorer' && (
          <div className="flex items-center gap-0.5">
            {[FilePlus, FolderPlus, RefreshCw, MoreHorizontal].map((Icon, index) => (
              <button
                key={index}
                className="rounded p-1"
                style={{ color: c.textMuted }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = c.bgHover;
                  (e.currentTarget as HTMLButtonElement).style.color = c.textPrimary;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                  (e.currentTarget as HTMLButtonElement).style.color = c.textMuted;
                }}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        )}
      </div>

      {activeView === 'explorer' && renderExplorer()}
      {activeView === 'search' && <SearchPanel theme={theme} />}
      {activeView === 'git' && <GitPanel theme={theme} />}
      {activeView === 'extensions' && <ExtensionsPanel theme={theme} />}
    </div>
  );
};
