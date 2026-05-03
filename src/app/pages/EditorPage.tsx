import { useCallback, useEffect, useMemo, useState } from 'react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '../components/ui/resizable';
import { useIsMobile } from '../components/ui/use-mobile';
import { FileExplorer } from '../components/FileExplorer';
import { CodeEditor } from '../components/CodeEditor';
import { AIChat } from '../components/AIChat';
import { Console } from '../components/Console';
import { TopBar } from '../components/TopBar';
import { ActivityBar, ActivityView } from '../components/ActivityBar';
import { StatusBar } from '../components/StatusBar';
import { KeyboardShortcutsModal } from '../components/KeyboardShortcutsModal';
import { motion, AnimatePresence } from 'motion/react';
import {
  mockFileStructure,
  mockChatHistory,
  mockConsoleLogs,
  mockProblems,
  FileNode,
  ConsoleLog,
} from '../data/mockData';
import { Theme } from '../utils/themeConfig';
import { cloneTree, findNodeById, moveNode } from '../utils/fileTree';

interface EditorPageProps {
  theme: Theme;
  onThemeToggle: () => void;
}

type MobilePanel = 'explorer' | 'chat' | 'console';

const findInitialOpenFiles = (tree: FileNode[]): FileNode[] => {
  const first = findNodeById(tree, '3');
  const second = findNodeById(tree, '4');
  return [first, second].filter(Boolean) as FileNode[];
};

export default function EditorPage({ theme, onThemeToggle }: EditorPageProps) {
  const isMobile = useIsMobile();
  const initialTree = useMemo(() => cloneTree(mockFileStructure), []);

  const [fileTree, setFileTree] = useState<FileNode[]>(initialTree);
  const [openFiles, setOpenFiles] = useState<FileNode[]>(() => findInitialOpenFiles(initialTree));
  const [activeFileId, setActiveFileId] = useState<string | null>(() => findInitialOpenFiles(initialTree)[0]?.id ?? null);

  const [consoleLogs, setConsoleLogs] = useState<ConsoleLog[]>(mockConsoleLogs);
  const [isRunning, setIsRunning] = useState(false);
  const [activeView, setActiveView] = useState<ActivityView>('explorer');
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<MobilePanel>('chat');
  const [showMobilePanel, setShowMobilePanel] = useState(true);

  useEffect(() => {
    setOpenFiles((prev) =>
      prev
        .map((file) => findNodeById(fileTree, file.id) ?? file)
        .filter((item): item is FileNode => Boolean(item))
    );
  }, [fileTree]);

  const handleFileSelect = useCallback((file: FileNode) => {
    if (file.type !== 'file') return;

    setOpenFiles((prev) => {
      if (prev.some((f) => f.id === file.id)) return prev;
      return [...prev, file];
    });

    setActiveFileId(file.id);
    if (isMobile) {
      setShowMobilePanel(false);
    }
  }, [isMobile]);

  const handleFileClose = useCallback((fileId: string) => {
    setOpenFiles((prev) => {
      const next = prev.filter((f) => f.id !== fileId);
      if (activeFileId === fileId) {
        setActiveFileId(next.length > 0 ? next[next.length - 1].id : null);
      }
      return next;
    });
  }, [activeFileId]);

  const handleTabChange = useCallback((fileId: string) => {
    setActiveFileId(fileId);
    setCursorPos({ line: 1, col: 1 });
  }, []);

  const handleRun = useCallback(() => {
    if (isRunning) return;

    setIsRunning(true);
    setConsoleLogs((prev) => [
      ...prev,
      {
        id: `run-${Date.now()}`,
        type: 'info',
        message: 'Running code...',
        timestamp: new Date(),
      },
    ]);

    setTimeout(() => {
      setConsoleLogs((prev) => [
        ...prev,
        {
          id: `run-out-${Date.now()}`,
          type: 'success',
          message: 'Output: Hello World',
          timestamp: new Date(),
        },
        {
          id: `run-err-${Date.now()}`,
          type: 'error',
          message: 'Error: Something went wrong',
          timestamp: new Date(),
        },
      ]);
      setIsRunning(false);
    }, 1400);
  }, [isRunning]);

  const handleMoveNode = useCallback((sourceId: string, targetFolderId: string | null) => {
    let movedName: string | null = null;
    let moved = false;

    setFileTree((prev) => {
      const result = moveNode(prev, sourceId, targetFolderId);
      if (!result.moved) return prev;
      moved = true;
      movedName = findNodeById(prev, sourceId)?.name ?? 'item';

      return result.nodes;
    });

    if (moved) {
      setConsoleLogs((logs) => [
        ...logs,
        {
          id: `move-${Date.now()}`,
          type: 'info',
          message: `Moved ${movedName ?? 'item'} to ${targetFolderId ? 'folder' : 'project root'}.`,
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  const handleClearConsole = useCallback(() => {
    setConsoleLogs([]);
  }, []);

  const handleCursorChange = useCallback((line: number, col: number) => {
    setCursorPos({ line, col });
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();

      if (event.ctrlKey && key === '/') {
        event.preventDefault();
        setIsShortcutsOpen((prev) => !prev);
      }

      if (event.ctrlKey && event.shiftKey && key === 'e') {
        event.preventDefault();
        setActiveView('explorer');
      }
      if (event.ctrlKey && event.shiftKey && key === 'f') {
        event.preventDefault();
        setActiveView('search');
      }
      if (event.ctrlKey && event.shiftKey && key === 'g') {
        event.preventDefault();
        setActiveView('git');
      }
      if (event.ctrlKey && event.shiftKey && key === 'x') {
        event.preventDefault();
        setActiveView('extensions');
      }
      if (event.ctrlKey && key === 'j') {
        event.preventDefault();
        onThemeToggle();
      }
      if (event.ctrlKey && event.altKey && key === 'n') {
        event.preventDefault();
        handleRun();
      }
      if (event.key === 'Escape') {
        setIsShortcutsOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleRun, onThemeToggle]);

  const errorCount = mockProblems.filter((p) => p.severity === 'error').length;
  const warningCount = mockProblems.filter((p) => p.severity === 'warning').length;

  const activeFile = openFiles.find((f) => f.id === activeFileId);

  const getLanguageDisplay = (file?: FileNode): string => {
    const map: Record<string, string> = {
      typescript: 'TypeScript',
      javascript: 'JavaScript',
      python: 'Python',
      css: 'CSS',
      html: 'HTML',
      json: 'JSON',
      markdown: 'Markdown',
    };
    return map[file?.language || ''] || 'Plain Text';
  };

  const isDark = theme === 'dark';

  const mobilePanelButtonClass = (panel: MobilePanel): string =>
    `rounded-md px-3 py-1.5 text-xs font-medium transition ${mobilePanel === panel ? 'bg-cyan-500 text-white' : ''}`;

  return (
    <div
      className="relative flex h-screen w-screen flex-col overflow-hidden"
      style={{ background: isDark ? '#0f1723' : '#f5f8fc', color: isDark ? '#d0d8e2' : '#1f2b3a' }}
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <TopBar
        theme={theme}
        onThemeToggle={onThemeToggle}
        onRun={handleRun}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        isRunning={isRunning}
        activeFile={activeFile?.name}
        compact={isMobile}
      />

      {!isMobile && (
        <div className="relative z-10 flex flex-1 overflow-hidden">
          <ActivityBar
            activeView={activeView}
            onViewChange={setActiveView}
            theme={theme}
            errorCount={errorCount}
          />

          <div className="flex-1 overflow-hidden">
            <ResizablePanelGroup direction="horizontal" className="h-full">
              <ResizablePanel defaultSize={18} minSize={12} maxSize={36}>
                <FileExplorer
                  files={fileTree}
                  onFileSelect={handleFileSelect}
                  onMoveNode={handleMoveNode}
                  activeFileId={activeFileId}
                  theme={theme}
                  activeView={activeView}
                />
              </ResizablePanel>

              <ResizableHandle withHandle />

              <ResizablePanel defaultSize={52} minSize={30}>
                <ResizablePanelGroup direction="vertical" className="h-full">
                  <ResizablePanel defaultSize={68} minSize={30}>
                    <CodeEditor
                      openFiles={openFiles}
                      activeFileId={activeFileId}
                      onFileClose={handleFileClose}
                      onTabChange={handleTabChange}
                      theme={theme}
                      onCursorChange={handleCursorChange}
                    />
                  </ResizablePanel>

                  <ResizableHandle withHandle />

                  <ResizablePanel defaultSize={32} minSize={12} maxSize={65}>
                    <Console logs={consoleLogs} onClear={handleClearConsole} theme={theme} />
                  </ResizablePanel>
                </ResizablePanelGroup>
              </ResizablePanel>

              <ResizableHandle withHandle />

              <ResizablePanel defaultSize={30} minSize={22} maxSize={45}>
                <AIChat initialMessages={mockChatHistory} theme={theme} />
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
        </div>
      )}

      {isMobile && (
        <div className="relative z-10 flex flex-1 flex-col overflow-hidden">
          <div className="flex items-center gap-2 border-b px-2 py-2" style={{ borderColor: isDark ? '#334155' : '#c9d5e3' }}>
            <button
              className={mobilePanelButtonClass('explorer')}
              style={mobilePanel === 'explorer' ? undefined : { background: isDark ? '#1f2937' : '#dfe8f3' }}
              onClick={() => { setMobilePanel('explorer'); setActiveView('explorer'); setShowMobilePanel(true); }}
            >
              Explorer
            </button>
            <button
              className={mobilePanelButtonClass('chat')}
              style={mobilePanel === 'chat' ? undefined : { background: isDark ? '#1f2937' : '#dfe8f3' }}
              onClick={() => { setMobilePanel('chat'); setShowMobilePanel(true); }}
            >
              AI Chat
            </button>
            <button
              className={mobilePanelButtonClass('console')}
              style={mobilePanel === 'console' ? undefined : { background: isDark ? '#1f2937' : '#dfe8f3' }}
              onClick={() => { setMobilePanel('console'); setShowMobilePanel(true); }}
            >
              Console
            </button>
            <button
              className="ml-auto rounded-md px-2 py-1 text-xs"
              style={{ background: isDark ? '#1f2937' : '#dfe8f3' }}
              onClick={() => setShowMobilePanel((prev) => !prev)}
            >
              {showMobilePanel ? 'Hide Panel' : 'Show Panel'}
            </button>
          </div>

          <motion.div layout className="overflow-hidden" style={{ height: showMobilePanel ? '54%' : '100%' }}>
            <CodeEditor
              openFiles={openFiles}
              activeFileId={activeFileId}
              onFileClose={handleFileClose}
              onTabChange={handleTabChange}
              theme={theme}
              onCursorChange={handleCursorChange}
            />
          </motion.div>

          <AnimatePresence>
            {showMobilePanel && (
              <motion.div
                className="overflow-hidden border-t"
                style={{ borderColor: isDark ? '#334155' : '#c9d5e3', height: '46%' }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.2 }}
              >
                {mobilePanel === 'explorer' && (
                  <FileExplorer
                    files={fileTree}
                    onFileSelect={handleFileSelect}
                    onMoveNode={handleMoveNode}
                    activeFileId={activeFileId}
                    theme={theme}
                    activeView={activeView}
                  />
                )}
                {mobilePanel === 'chat' && <AIChat initialMessages={mockChatHistory} theme={theme} />}
                {mobilePanel === 'console' && <Console logs={consoleLogs} onClear={handleClearConsole} theme={theme} />}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <StatusBar
        theme={theme}
        language={getLanguageDisplay(activeFile)}
        lineCol={cursorPos}
        errors={errorCount}
        warnings={warningCount}
        branch="main"
        isRunning={isRunning}
        onThemeToggle={onThemeToggle}
      />

      <KeyboardShortcutsModal open={isShortcutsOpen} onClose={() => setIsShortcutsOpen(false)} theme={theme} />
    </div>
  );
}
