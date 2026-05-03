import React, { useState, useCallback, useRef } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import { X, ChevronRight, WrapText, Map, ZoomIn, ZoomOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FileNode } from '../data/mockData';
import { Theme, getThemeColors, getFileIconConfig } from '../utils/themeConfig';

interface CodeEditorProps {
  openFiles: FileNode[];
  activeFileId: string | null;
  onFileClose: (fileId: string) => void;
  onTabChange: (fileId: string) => void;
  theme: Theme;
  onCursorChange?: (line: number, col: number) => void;
}

// File type icon badge (small, for tabs)
const TabFileIcon: React.FC<{ filename: string }> = ({ filename }) => {
  const config = getFileIconConfig(filename);
  return (
    <span
      className="inline-flex items-center justify-center rounded flex-shrink-0"
      style={{
        width: 14,
        height: 14,
        background: config.bg,
        color: config.color,
        fontSize: 7,
        fontWeight: 700,
      }}
    >
      {config.label.slice(0, 2)}
    </span>
  );
};

// Breadcrumb component
const Breadcrumb: React.FC<{ file: FileNode; theme: Theme }> = ({ file, theme }) => {
  const c = getThemeColors(theme);
  const config = getFileIconConfig(file.name);

  // Simulate a path based on language
  const pathMap: Record<string, string[]> = {
    typescript: ['src', 'components'],
    css: ['src', 'styles'],
    python: ['scripts'],
    html: ['public'],
    json: [],
    markdown: [],
  };

  const segments = pathMap[file.language || ''] || ['src'];

  return (
    <div
      className="flex items-center gap-0.5 px-3 py-1 text-xs overflow-hidden"
      style={{
        background: c.bgSecondary,
        borderBottom: `1px solid ${c.border}`,
        color: c.textSecondary,
      }}
    >
      {segments.map((seg, i) => (
        <React.Fragment key={i}>
          <span className="hover:opacity-80 cursor-pointer truncate">{seg}</span>
          <ChevronRight className="w-3 h-3 flex-shrink-0" style={{ color: c.textMuted }} />
        </React.Fragment>
      ))}
      <span
        className="flex items-center gap-1"
        style={{ color: config.color }}
      >
        <span
          className="inline-flex items-center justify-center rounded"
          style={{ width: 12, height: 12, background: config.bg, color: config.color, fontSize: 7, fontWeight: 700 }}
        >
          {config.label.slice(0, 2)}
        </span>
        {file.name}
      </span>
    </div>
  );
};

// Empty state
const EmptyState: React.FC<{ theme: Theme }> = ({ theme }) => {
  const c = getThemeColors(theme);
  const shortcuts = [
    { key: 'Ctrl+N', action: 'New File' },
    { key: 'Ctrl+O', action: 'Open File' },
    { key: 'Ctrl+P', action: 'Quick Open' },
    { key: 'Ctrl+Shift+P', action: 'Command Palette' },
    { key: 'Ctrl+`', action: 'New Terminal' },
  ];

  return (
    <div className="h-full flex flex-col items-center justify-center gap-8">
      <div className="flex flex-col items-center gap-3">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
          style={{ background: 'rgba(0,120,212,0.15)', border: '1px solid rgba(0,120,212,0.3)' }}>
          <span className="text-3xl">⚡</span>
        </div>
        <div className="text-center">
          <h2 className="mb-1" style={{ color: c.textPrimary, fontSize: 20, fontWeight: 600 }}>
            CodePilot AI
          </h2>
          <p className="text-xs" style={{ color: c.textSecondary }}>
            Open a file from the explorer to start coding
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-1 w-72">
        <p className="text-xs mb-2 text-center" style={{ color: c.textMuted }}>KEYBOARD SHORTCUTS</p>
        {shortcuts.map(({ key, action }) => (
          <div key={key} className="flex items-center justify-between px-3 py-1.5 rounded"
            style={{ background: c.bgSecondary }}>
            <span className="text-xs" style={{ color: c.textSecondary }}>{action}</span>
            <kbd className="px-2 py-0.5 rounded text-[10px]"
              style={{ background: c.bgTertiary, color: c.textPrimary, border: `1px solid ${c.border}` }}>
              {key}
            </kbd>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CodeEditor: React.FC<CodeEditorProps> = ({
  openFiles,
  activeFileId,
  onFileClose,
  onTabChange,
  theme,
  onCursorChange,
}) => {
  const c = getThemeColors(theme);
  const activeFile = openFiles.find((f) => f.id === activeFileId);
  const [fontSize, setFontSize] = useState(14);
  const [wordWrap, setWordWrap] = useState<'on' | 'off'>('on');
  const [showMinimap, setShowMinimap] = useState(true);
  const editorRef = useRef<any>(null);

  const handleEditorMount: OnMount = useCallback(
    (editor) => {
      editorRef.current = editor;
      editor.onDidChangeCursorPosition((e: any) => {
        if (onCursorChange) {
          onCursorChange(e.position.lineNumber, e.position.column);
        }
      });
    },
    [onCursorChange]
  );

  const getLanguageId = (file: FileNode): string => {
    const map: Record<string, string> = {
      typescript: 'typescript',
      javascript: 'javascript',
      python: 'python',
      css: 'css',
      html: 'html',
      json: 'json',
      markdown: 'markdown',
    };
    return map[file.language || ''] ?? 'plaintext';
  };

  return (
    <div
      className="h-full flex flex-col"
      style={{ background: c.bg }}
    >
      {/* Tab Bar */}
      <div
        className="flex items-center overflow-x-auto flex-shrink-0"
        style={{
          background: c.bgSecondary,
          borderBottom: `1px solid ${c.border}`,
          minHeight: 35,
          scrollbarWidth: 'none',
        }}
      >
        <AnimatePresence>
          {openFiles.map((file) => {
            const isActive = file.id === activeFileId;
            const fileConfig = getFileIconConfig(file.name);

            return (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.12 }}
                className="flex items-center gap-1.5 px-3 cursor-pointer group relative flex-shrink-0"
                style={{
                  height: 35,
                  minWidth: 100,
                  maxWidth: 180,
                  background: isActive ? c.bgTabActive : c.bgTabInactive,
                  borderRight: `1px solid ${c.border}`,
                  color: isActive ? c.textWhite : c.textSecondary,
                }}
                onClick={() => onTabChange(file.id)}
              >
                {/* Active tab top indicator */}
                {isActive && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{ background: fileConfig.color }}
                  />
                )}

                <TabFileIcon filename={file.name} />
                <span className="text-xs truncate flex-1">{file.name}</span>

                {/* Modified dot OR close button */}
                <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                  {file.modified ? (
                    <span
                      className="w-2 h-2 rounded-full group-hover:hidden"
                      style={{ background: '#e2c08d' }}
                    />
                  ) : null}
                  <button
                    className={`w-4 h-4 items-center justify-center rounded hover:opacity-80 ${file.modified ? 'hidden group-hover:flex' : 'opacity-0 group-hover:opacity-100 flex'}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onFileClose(file.id);
                    }}
                    style={{ color: c.textSecondary }}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Editor Actions */}
        {openFiles.length > 0 && (
          <div className="ml-auto flex items-center gap-0.5 px-2 flex-shrink-0">
            <button
              title={`Word Wrap: ${wordWrap}`}
              className="p-1 rounded transition-opacity hover:opacity-80"
              style={{ color: wordWrap === 'on' ? '#007acc' : c.textMuted }}
              onClick={() => setWordWrap((w) => (w === 'on' ? 'off' : 'on'))}
            >
              <WrapText className="w-3.5 h-3.5" />
            </button>
            <button
              title="Toggle Minimap"
              className="p-1 rounded transition-opacity hover:opacity-80"
              style={{ color: showMinimap ? '#007acc' : c.textMuted }}
              onClick={() => setShowMinimap((m) => !m)}
            >
              <Map className="w-3.5 h-3.5" />
            </button>
            <button title="Zoom Out" className="p-1 rounded hover:opacity-80"
              style={{ color: c.textMuted }}
              onClick={() => setFontSize((s) => Math.max(10, s - 1))}>
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] w-6 text-center" style={{ color: c.textMuted }}>{fontSize}</span>
            <button title="Zoom In" className="p-1 rounded hover:opacity-80"
              style={{ color: c.textMuted }}
              onClick={() => setFontSize((s) => Math.min(24, s + 1))}>
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Breadcrumb */}
      {activeFile && <Breadcrumb file={activeFile} theme={theme} />}

      {/* Editor Content */}
      <div className="flex-1 overflow-hidden">
        {activeFile ? (
          <Editor
            height="100%"
            language={getLanguageId(activeFile)}
            value={activeFile.content || ''}
            theme={theme === 'dark' ? 'vs-dark' : 'light'}
            onMount={handleEditorMount}
            options={{
              fontSize,
              fontFamily: "'Cascadia Code', 'Fira Code', Consolas, monospace",
              fontLigatures: true,
              minimap: { enabled: showMinimap },
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 2,
              wordWrap,
              lineNumbers: 'on',
              renderLineHighlight: 'gutter',
              cursorStyle: 'line',
              cursorBlinking: 'smooth',
              smoothScrolling: true,
              contextmenu: true,
              folding: true,
              showFoldingControls: 'mouseover',
              renderWhitespace: 'none',
              bracketPairColorization: { enabled: true },
              guides: {
                bracketPairs: true,
                indentation: true,
              },
              padding: { top: 12, bottom: 12 },
            }}
          />
        ) : (
          <EmptyState theme={theme} />
        )}
      </div>
    </div>
  );
};