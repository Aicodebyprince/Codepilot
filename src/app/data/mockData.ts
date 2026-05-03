// ─── File System ─────────────────────────────────────────────────────────────
export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  content?: string;
  language?: string;
  modified?: boolean;
}

export const mockFileStructure: FileNode[] = [
  {
    id: '1',
    name: 'src',
    type: 'folder',
    children: [
      {
        id: '2',
        name: 'components',
        type: 'folder',
        children: [
          {
            id: '3',
            name: 'Button.tsx',
            type: 'file',
            language: 'typescript',
            modified: true,
            content: `import React from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  children,
  onClick,
  className = '',
}) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800 focus:ring-gray-400',
    ghost: 'bg-transparent hover:bg-gray-100 text-gray-700 focus:ring-gray-300',
    danger: 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-500',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm gap-1.5',
    md: 'px-4 py-2 text-base gap-2',
    lg: 'px-6 py-3 text-lg gap-2.5',
  };

  return (
    <button
      className={\`\${baseStyles} \${variantStyles[variant]} \${sizeStyles[size]} \${className}\`}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
};

export default Button;`,
          },
          {
            id: '4',
            name: 'Header.tsx',
            type: 'file',
            language: 'typescript',
            content: `import React, { useState } from 'react';
import { Button } from './Button';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Features', href: '#features' },
  { label: 'Docs', href: '#docs' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '#blog' },
];

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg" />
            <span className="text-xl font-bold text-gray-900">CodePilot AI</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm">Sign In</Button>
            <Button variant="primary" size="sm">Get Started Free</Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="w-5 h-0.5 bg-gray-600 mb-1" />
            <div className="w-5 h-0.5 bg-gray-600 mb-1" />
            <div className="w-5 h-0.5 bg-gray-600" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;`,
          },
          {
            id: 'c1',
            name: 'Card.tsx',
            type: 'file',
            language: 'typescript',
            content: `import React from 'react';

interface CardProps {
  title: string;
  description?: string;
  badge?: string;
  badgeColor?: string;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  badge,
  badgeColor = 'blue',
  children,
  className = '',
  onClick,
}) => {
  const badgeColors: Record<string, string> = {
    blue: 'bg-blue-100 text-blue-700',
    green: 'bg-green-100 text-green-700',
    purple: 'bg-purple-100 text-purple-700',
    red: 'bg-red-100 text-red-700',
  };

  return (
    <div
      className={\`bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow \${onClick ? 'cursor-pointer' : ''} \${className}\`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {badge && (
          <span className={\`px-2 py-0.5 rounded-full text-xs font-medium \${badgeColors[badgeColor] || badgeColors.blue}\`}>
            {badge}
          </span>
        )}
      </div>
      {description && (
        <p className="text-gray-500 text-sm mb-4">{description}</p>
      )}
      {children}
    </div>
  );
};

export default Card;`,
          },
          {
            id: 'c2',
            name: 'Modal.tsx',
            type: 'file',
            language: 'typescript',
            content: `import React, { useEffect, useRef } from 'react';
import { Button } from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  footer?: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  footer,
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => e.target === overlayRef.current && onClose()}
    >
      <div className={\`bg-white rounded-2xl shadow-2xl w-full \${sizeClasses[size]} animate-in fade-in slide-in-from-bottom-4\`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-4">{children}</div>

        {/* Footer */}
        {footer && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;`,
          },
        ],
      },
      {
        id: 'h0',
        name: 'hooks',
        type: 'folder',
        children: [
          {
            id: 'h1',
            name: 'useDebounce.ts',
            type: 'file',
            language: 'typescript',
            content: `import { useState, useEffect } from 'react';

/**
 * Debounces a value by the specified delay.
 * Useful for search inputs, API calls, etc.
 */
export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Usage example:
// const [search, setSearch] = useState('');
// const debouncedSearch = useDebounce(search, 500);
// useEffect(() => { fetchResults(debouncedSearch); }, [debouncedSearch]);`,
          },
          {
            id: 'h2',
            name: 'useLocalStorage.ts',
            type: 'file',
            language: 'typescript',
            content: `import { useState, useEffect, Dispatch, SetStateAction } from 'react';

type SetValue<T> = Dispatch<SetStateAction<T>>;

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, SetValue<T>] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      console.warn(\`Error reading localStorage key "\${key}":\`, error);
      return initialValue;
    }
  });

  const setValue: SetValue<T> = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.warn(\`Error setting localStorage key "\${key}":\`, error);
    }
  };

  return [storedValue, setValue];
}`,
          },
        ],
      },
      {
        id: '5',
        name: 'utils',
        type: 'folder',
        children: [
          {
            id: '6',
            name: 'helpers.ts',
            type: 'file',
            language: 'typescript',
            content: `// Date formatting utilities
export const formatDate = (date: Date, format: 'short' | 'long' | 'relative' = 'long'): string => {
  if (format === 'relative') {
    const diff = Date.now() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'just now';
    if (minutes < 60) return \`\${minutes}m ago\`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return \`\${hours}h ago\`;
    return \`\${Math.floor(hours / 24)}d ago\`;
  }

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: format === 'long' ? 'long' : 'short',
    day: 'numeric',
  }).format(date);
};

// Function debounce
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Deep clone utility
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj));
};

// Truncate string
export const truncate = (str: string, maxLength: number): string => {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + '...';
};

// Generate random ID
export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

// Format bytes to human-readable size
export const formatBytes = (bytes: number, decimals: number = 2): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(decimals)) + ' ' + sizes[i];
};`,
          },
        ],
      },
      {
        id: 's0',
        name: 'styles',
        type: 'folder',
        children: [
          {
            id: 's1',
            name: 'globals.css',
            type: 'file',
            language: 'css',
            content: `/* CodePilot AI - Global Styles */
:root {
  --primary: #0078d4;
  --primary-hover: #106ebe;
  --secondary: #6b7280;
  --success: #22c55e;
  --warning: #f59e0b;
  --error: #ef4444;
  --background: #1e1e1e;
  --surface: #252526;
  --surface-hover: #2a2d2e;
  --border: #3c3c3c;
  --text-primary: #cccccc;
  --text-secondary: #858585;
  --text-active: #ffffff;
  --font-mono: 'Cascadia Code', 'Fira Code', 'Consolas', monospace;
  --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.4);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.5);
  --transition: all 0.15s ease;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-sans);
  background-color: var(--background);
  color: var(--text-primary);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--background);
}

::-webkit-scrollbar-thumb {
  background: #424242;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555555;
}

/* Code blocks */
pre, code {
  font-family: var(--font-mono);
  font-size: 13px;
}

/* Smooth transitions */
.transition-smooth {
  transition: var(--transition);
}

/* Focus visible */
*:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 2px;
}`,
          },
        ],
      },
      {
        id: '7',
        name: 'App.tsx',
        type: 'file',
        language: 'typescript',
        content: `import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Card } from './components/Card';
import { Button } from './components/Button';
import { Modal } from './components/Modal';
import { useLocalStorage } from './hooks/useLocalStorage';

interface Feature {
  id: number;
  title: string;
  description: string;
  badge: string;
  badgeColor: string;
}

const FEATURES: Feature[] = [
  {
    id: 1,
    title: 'AI Code Completion',
    description: 'Get intelligent, context-aware completions as you type with our advanced language model.',
    badge: 'Popular',
    badgeColor: 'blue',
  },
  {
    id: 2,
    title: 'Bug Detection',
    description: 'Automatically detect and suggest fixes for common bugs before they reach production.',
    badge: 'New',
    badgeColor: 'green',
  },
  {
    id: 3,
    title: 'Code Refactoring',
    description: 'One-click refactoring suggestions to keep your codebase clean and maintainable.',
    badge: 'Beta',
    badgeColor: 'purple',
  },
];

function App() {
  const [isDarkMode, setIsDarkMode] = useLocalStorage('theme', true);
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const handleFeatureClick = (feature: Feature) => {
    setSelectedFeature(feature);
    setIsModalOpen(true);
  };

  return (
    <div className={\`min-h-screen \${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50'}\`}>
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            Code Smarter with AI
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-8">
            CodePilot AI supercharges your development workflow with real-time
            AI assistance, intelligent completions, and automated code review.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button variant="primary" size="lg">Start Free Trial</Button>
            <Button variant="ghost" size="lg">Watch Demo →</Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <Card
              key={feature.id}
              title={feature.title}
              description={feature.description}
              badge={feature.badge}
              badgeColor={feature.badgeColor}
              onClick={() => handleFeatureClick(feature)}
            />
          ))}
        </div>
      </main>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedFeature?.title || ''}
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Close</Button>
            <Button variant="primary">Learn More</Button>
          </>
        }
      >
        <p className="text-gray-600">{selectedFeature?.description}</p>
        <p className="text-gray-400 text-sm mt-4">
          This feature is available on all plans. Click "Learn More" to see the full documentation.
        </p>
      </Modal>
    </div>
  );
}

export default App;`,
      },
    ],
  },
  {
    id: '8',
    name: 'public',
    type: 'folder',
    children: [
      {
        id: '9',
        name: 'index.html',
        type: 'file',
        language: 'html',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="CodePilot AI - Intelligent code editor powered by AI">
  <meta name="theme-color" content="#007acc">
  <title>CodePilot AI</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="stylesheet" href="/src/styles/globals.css">
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>`,
      },
    ],
  },
  {
    id: 'sc0',
    name: 'scripts',
    type: 'folder',
    children: [
      {
        id: 'sc1',
        name: 'analyze.py',
        type: 'file',
        language: 'python',
        content: `#!/usr/bin/env python3
"""
CodePilot AI - Code Analysis Script
Analyzes TypeScript/JavaScript files and generates a quality report.
"""

import os
import re
import json
import argparse
from pathlib import Path
from typing import Dict, List, Tuple
from dataclasses import dataclass, asdict


@dataclass
class FileMetrics:
    filename: str
    lines_of_code: int
    functions: int
    complexity: int
    issues: List[str]
    score: float


def count_functions(content: str) -> int:
    """Count the number of function definitions in the file."""
    patterns = [
        r'\\bfunction\\s+\\w+',
        r'\\bconst\\s+\\w+\\s*=\\s*(?:async\\s+)?(?:\\(|\\w+\\s*=>)',
        r'\\b(?:async\\s+)?\\w+\\s*\\([^)]*\\)\\s*(?::\\s*\\w+\\s*)?{',
    ]
    count = 0
    for pattern in patterns:
        count += len(re.findall(pattern, content))
    return count


def calculate_complexity(content: str) -> int:
    """Estimate cyclomatic complexity."""
    keywords = ['if', 'else', 'elif', 'for', 'while', 'catch', 'case', '&&', '||', '?']
    complexity = 1
    for keyword in keywords:
        complexity += content.count(keyword)
    return complexity


def detect_issues(content: str, filename: str) -> List[str]:
    """Detect common code quality issues."""
    issues = []
    lines = content.split('\\n')

    for i, line in enumerate(lines, 1):
        # Check for console.log statements
        if 'console.log' in line and not line.strip().startswith('//'):
            issues.append(f"Line {i}: Found console.log - consider removing before production")

        # Check for TODO/FIXME comments
        if re.search(r'\\b(TODO|FIXME|HACK|XXX)\\b', line):
            match = re.search(r'\\b(TODO|FIXME|HACK|XXX)\\b.*', line)
            issues.append(f"Line {i}: {match.group() if match else 'Found marker comment'}")

        # Check for very long lines
        if len(line) > 100:
            issues.append(f"Line {i}: Line exceeds 100 characters ({len(line)} chars)")

        # Check for magic numbers
        if re.search(r'(?<![\\w.])\\d{2,}(?![\\w.])', line) and 'import' not in line:
            issues.append(f"Line {i}: Possible magic number detected")

    return issues[:5]  # Return first 5 issues


def analyze_file(filepath: Path) -> FileMetrics:
    """Analyze a single file and return its metrics."""
    content = filepath.read_text(encoding='utf-8')
    lines = [l for l in content.split('\\n') if l.strip() and not l.strip().startswith('//')]
    loc = len(lines)
    functions = count_functions(content)
    complexity = calculate_complexity(content)
    issues = detect_issues(content, filepath.name)

    # Calculate quality score (0-100)
    score = 100.0
    score -= min(len(issues) * 5, 30)     # Deduct for issues
    score -= min(complexity * 0.5, 20)    # Deduct for complexity
    score -= min(max(0, loc - 200) * 0.1, 20)  # Deduct for large files
    score = max(0, min(100, score))

    return FileMetrics(
        filename=filepath.name,
        lines_of_code=loc,
        functions=functions,
        complexity=complexity,
        issues=issues,
        score=round(score, 1),
    )


def analyze_project(root_dir: str, extensions: Tuple[str, ...] = ('.ts', '.tsx', '.js')) -> Dict:
    """Analyze all files in a project directory."""
    root = Path(root_dir)
    results = []
    skipped = 0

    for filepath in root.rglob('*'):
        if filepath.suffix in extensions and 'node_modules' not in filepath.parts:
            try:
                metrics = analyze_file(filepath)
                results.append(asdict(metrics))
            except Exception as e:
                skipped += 1
                print(f"Warning: Could not analyze {filepath}: {e}")

    total_files = len(results)
    avg_score = sum(r['score'] for r in results) / total_files if total_files else 0
    total_issues = sum(len(r['issues']) for r in results)

    return {
        'summary': {
            'total_files': total_files,
            'skipped_files': skipped,
            'average_score': round(avg_score, 1),
            'total_issues': total_issues,
            'total_loc': sum(r['lines_of_code'] for r in results),
        },
        'files': sorted(results, key=lambda x: x['score']),
    }


def main():
    parser = argparse.ArgumentParser(description='Analyze code quality for a project')
    parser.add_argument('directory', nargs='?', default='.', help='Project root directory')
    parser.add_argument('--format', choices=['json', 'text'], default='text')
    parser.add_argument('--output', '-o', help='Output file path')
    args = parser.parse_args()

    print(f"🔍 Analyzing project at: {os.path.abspath(args.directory)}\\n")
    report = analyze_project(args.directory)

    if args.format == 'json':
        output = json.dumps(report, indent=2)
    else:
        summary = report['summary']
        lines = [
            "=" * 60,
            "  CodePilot AI — Code Quality Report",
            "=" * 60,
            f"  📁 Files analyzed  : {summary['total_files']}",
            f"  📏 Lines of code   : {summary['total_loc']:,}",
            f"  ⚠️  Total issues    : {summary['total_issues']}",
            f"  ⭐ Average score   : {summary['average_score']}/100",
            "=" * 60,
        ]

        for file in report['files']:
            emoji = '🔴' if file['score'] < 60 else '🟡' if file['score'] < 80 else '🟢'
            lines.append(f"  {emoji} {file['filename']:<30} Score: {file['score']}/100")
            for issue in file['issues'][:2]:
                lines.append(f"       ↳ {issue}")

        output = '\\n'.join(lines)

    if args.output:
        Path(args.output).write_text(output)
        print(f"✅ Report saved to: {args.output}")
    else:
        print(output)


if __name__ == '__main__':
    main()`,
      },
    ],
  },
  {
    id: '10',
    name: 'package.json',
    type: 'file',
    language: 'json',
    content: `{
  "name": "codepilot-ai",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "format": "prettier --write .",
    "test": "vitest",
    "test:ui": "vitest --ui",
    "analyze": "python3 scripts/analyze.py src"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@monaco-editor/react": "^4.6.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.263.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "@vitejs/plugin-react": "^4.0.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.45.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "postcss": "^8.4.0",
    "prettier": "^3.0.0",
    "tailwindcss": "^3.3.0",
    "typescript": "^5.0.0",
    "vite": "^5.0.0",
    "vitest": "^1.0.0"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}`,
  },
  {
    id: 'tc1',
    name: 'tailwind.config.ts',
    type: 'file',
    language: 'typescript',
    content: `import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Brand colors
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          900: '#1e3a8a',
        },
        // VS Code inspired palette
        vscode: {
          bg: '#1e1e1e',
          sidebar: '#252526',
          titlebar: '#3c3c3c',
          statusbar: '#007acc',
          editor: '#1e1e1e',
          line: '#2a2d2e',
          selection: '#264f78',
          border: '#474747',
          text: '#cccccc',
          'text-dim': '#858585',
        },
      },
      fontFamily: {
        mono: ['Cascadia Code', 'Fira Code', 'Consolas', 'Monaco', 'monospace'],
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'blink': 'blink 1s step-end infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;`,
  },
  {
    id: '11',
    name: 'README.md',
    type: 'file',
    language: 'markdown',
    content: `# CodePilot AI 🚀

> An AI-powered code editor with intelligent completions, real-time analysis, and automated refactoring.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2-61dafb)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

## ✨ Features

- **🤖 AI Code Completion** – Context-aware suggestions powered by advanced language models
- **🐛 Bug Detection** – Real-time error detection and one-click fixes
- **♻️ Refactoring Tools** – Automated code cleanup and optimization
- **📊 Code Analysis** – Quality metrics and complexity scoring
- **🌙 Dark/Light Mode** – Easy on the eyes, day or night
- **⚡ Blazing Fast** – Built with Vite for instant hot reloads

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18.0.0
- Python 3.8+ (for analysis scripts)

### Installation

\`\`\`bash
# Clone the repo
git clone https://github.com/codepilot/codepilot-ai.git

# Install dependencies
cd codepilot-ai
npm install

# Start development server
npm run dev
\`\`\`

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

\`\`\`
codepilot-ai/
├── src/
│   ├── components/       # React UI components
│   │   ├── Button.tsx
│   │   ├── Header.tsx
│   │   ├── Card.tsx
│   │   └── Modal.tsx
│   ├── hooks/            # Custom React hooks
│   │   ├── useDebounce.ts
│   │   └── useLocalStorage.ts
│   ├── utils/            # Utility functions
│   │   └── helpers.ts
│   ├── styles/           # Global CSS
│   │   └── globals.css
│   └── App.tsx           # Root component
├── scripts/
│   └── analyze.py        # Code quality analyzer
├── public/
│   └── index.html
├── package.json
├── tailwind.config.ts
└── README.md
\`\`\`

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| \`npm run dev\` | Start development server |
| \`npm run build\` | Build for production |
| \`npm run lint\` | Run ESLint |
| \`npm run format\` | Format with Prettier |
| \`npm run test\` | Run unit tests |
| \`npm run analyze\` | Run code quality analysis |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: \`git checkout -b feat/amazing-feature\`
3. Commit your changes: \`git commit -m 'feat: add amazing feature'\`
4. Push to the branch: \`git push origin feat/amazing-feature\`
5. Open a Pull Request

## 📄 License

MIT © [CodePilot AI Team](https://github.com/codepilot)`,
  },
];

// ─── Chat Messages ────────────────────────────────────────────────────────────
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export const mockChatHistory: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: "👋 Hi! I'm **CodePilot AI**, your intelligent coding assistant.\n\nI can help you:\n- 🔍 **Explain** any code in plain English\n- 🐛 **Find & fix** bugs instantly\n- ✨ **Improve** code quality and performance\n- 🧪 **Generate** unit tests automatically\n- 📚 **Document** your functions and APIs\n\nWhat would you like to work on today?",
    timestamp: new Date(Date.now() - 300000),
  },
  {
    id: '2',
    role: 'user',
    content: 'Can you explain the Button component?',
    timestamp: new Date(Date.now() - 240000),
  },
  {
    id: '3',
    role: 'assistant',
    content: "Sure! The `Button.tsx` component is a fully-typed, reusable React button with support for multiple **variants** and **sizes**.\n\n**Key features:**\n- **4 variants**: `primary`, `secondary`, `ghost`, `danger` — each with distinct visual styles\n- **3 sizes**: `sm`, `md`, `lg` with appropriate padding and font sizes\n- **Loading state** with a spinning SVG animation\n- **Disabled state** with reduced opacity and blocked interaction\n- **Focus ring** for accessibility (keyboard navigation support)\n\n```tsx\n// Example usage:\n<Button variant=\"primary\" size=\"lg\" loading={isSubmitting}>\n  Save Changes\n</Button>\n```\n\nThe styles are built with Tailwind utility classes and conditionally composed using template literals. This pattern is clean but for larger projects, consider using `clsx` or `cva` for more maintainable variant management.",
    timestamp: new Date(Date.now() - 180000),
  },
];

// ─── Console Logs ─────────────────────────────────────────────────────────────
export interface ConsoleLog {
  id: string;
  type: 'info' | 'success' | 'error' | 'warning';
  message: string;
  timestamp: Date;
}

export const mockConsoleLogs: ConsoleLog[] = [
  {
    id: '1',
    type: 'info',
    message: 'Running code...',
    timestamp: new Date(Date.now() - 12000),
  },
  {
    id: '2',
    type: 'success',
    message: 'Output: Hello World',
    timestamp: new Date(Date.now() - 10000),
  },
  {
    id: '3',
    type: 'error',
    message: 'Error: Something went wrong',
    timestamp: new Date(Date.now() - 8000),
  },
  {
    id: '4',
    type: 'info',
    message: 'Waiting for next run...',
    timestamp: new Date(Date.now() - 6000),
  },
];

// ─── Mock Problems ─────────────────────────────────────────────────────────────
export interface ProblemItem {
  id: string;
  severity: 'error' | 'warning' | 'info';
  message: string;
  file: string;
  line: number;
  col: number;
  source: string;
}

export const mockProblems: ProblemItem[] = [
  {
    id: 'p1',
    severity: 'warning',
    message: "'count' is declared but its value is never read.",
    file: 'helpers.ts',
    line: 34,
    col: 7,
    source: 'ts(6133)',
  },
  {
    id: 'p2',
    severity: 'warning',
    message: "Unexpected any. Specify a different type.",
    file: 'helpers.ts',
    line: 12,
    col: 42,
    source: '@typescript-eslint/no-explicit-any',
  },
  {
    id: 'p3',
    severity: 'info',
    message: "Consider adding an explicit return type to this function.",
    file: 'Button.tsx',
    line: 15,
    col: 1,
    source: '@typescript-eslint/explicit-function-return-type',
  },
  {
    id: 'p4',
    severity: 'info',
    message: "Prefer optional chaining over sequential &&",
    file: 'Modal.tsx',
    line: 28,
    col: 10,
    source: 'prefer-optional-chain',
  },
];

// ─── AI Mock Responses ────────────────────────────────────────────────────────
export const AI_RESPONSES: Record<string, string> = {
  explain: `Let me break down the active file for you.\n\nThis is a **TypeScript React component** that follows the functional component pattern. Here's what's happening:\n\n1. **Props interface** — Defines typed inputs for the component, ensuring type safety at compile time\n2. **Default values** — Parameters use destructuring with defaults to avoid undefined states\n3. **Conditional rendering** — JSX uses ternary operators for conditional class application\n4. **Tailwind CSS** — Styles are composed using utility classes for rapid, responsive design\n\n\`\`\`tsx\n// Pattern used in this component:\nconst MyComponent: React.FC<Props> = ({ value = 'default' }) => {\n  return <div className={clsx(baseStyles, value && activeStyles)}>{value}</div>;\n};\n\`\`\`\n\nThe overall structure is clean and follows React best practices. The component is reusable and well-typed. 👍`,

  fix: `I found **2 potential issues** in the current file:\n\n**Issue 1: Missing dependency in useEffect**\n\`\`\`tsx\n// ❌ Current (missing 'onClose' in deps)\nuseEffect(() => {\n  document.addEventListener('keydown', handleEscape);\n  return () => document.removeEventListener('keydown', handleEscape);\n}, [isOpen]);\n\n// ✅ Fixed\nuseEffect(() => {\n  document.addEventListener('keydown', handleEscape);\n  return () => document.removeEventListener('keydown', handleEscape);\n}, [isOpen, onClose]);\n\`\`\`\n\n**Issue 2: Event handler not memoized**\n\`\`\`tsx\n// ✅ Wrap with useCallback to prevent re-renders\nconst handleEscape = useCallback((e: KeyboardEvent) => {\n  if (e.key === 'Escape') onClose();\n}, [onClose]);\n\`\`\`\n\nThese fixes prevent potential memory leaks and stale closure bugs. Want me to apply them automatically?`,

  improve: `Here are **4 improvements** I'd suggest for better code quality:\n\n**1. Extract variant styles to a config object**\n\`\`\`ts\nconst VARIANT_CLASSES = {\n  primary: 'bg-blue-600 hover:bg-blue-700 text-white',\n  secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',\n} as const;\n\`\`\`\n\n**2. Add proper ARIA attributes**\n\`\`\`tsx\n<button\n  role="button"\n  aria-label={ariaLabel || label}\n  aria-disabled={disabled}\n  aria-busy={loading}\n>\n\`\`\`\n\n**3. Use React.memo for pure components**\n\`\`\`tsx\nexport const Button = React.memo<ButtonProps>(({ ... }) => {\n  // component code\n});\n\`\`\`\n\n**4. Forward ref support for form integration**\n\`\`\`tsx\nexport const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(\n  (props, ref) => <button ref={ref} {...props} />\n);\n\`\`\`\n\nThese changes improve **accessibility**, **performance**, and **API flexibility** significantly.`,

  tests: `Here are **unit tests** for the Button component using Vitest + React Testing Library:\n\n\`\`\`tsx\nimport { describe, it, expect, vi } from 'vitest';\nimport { render, screen, fireEvent } from '@testing-library/react';\nimport { Button } from './Button';\n\ndescribe('Button', () => {\n  it('renders children correctly', () => {\n    render(<Button>Click me</Button>);\n    expect(screen.getByText('Click me')).toBeInTheDocument();\n  });\n\n  it('calls onClick when clicked', () => {\n    const handleClick = vi.fn();\n    render(<Button onClick={handleClick}>Click</Button>);\n    fireEvent.click(screen.getByRole('button'));\n    expect(handleClick).toHaveBeenCalledTimes(1);\n  });\n\n  it('is disabled when loading', () => {\n    render(<Button loading>Submit</Button>);\n    expect(screen.getByRole('button')).toBeDisabled();\n  });\n\n  it('shows spinner when loading', () => {\n    render(<Button loading>Submit</Button>);\n    expect(document.querySelector('svg')).toBeInTheDocument();\n  });\n\n  it('applies correct variant classes', () => {\n    render(<Button variant="danger">Delete</Button>);\n    const btn = screen.getByRole('button');\n    expect(btn.className).toContain('bg-red-600');\n  });\n});\n\`\`\`\n\nRun with: \`npm test\``,

  optimize: `I've analyzed the performance characteristics of this code. Here are **3 optimizations**:\n\n**1. Memoize expensive computations**\n\`\`\`tsx\n// ❌ Recomputes every render\nconst filteredItems = items.filter(item => item.active);\n\n// ✅ Only recomputes when items change\nconst filteredItems = useMemo(\n  () => items.filter(item => item.active),\n  [items]\n);\n\`\`\`\n\n**2. Lazy load heavy components**\n\`\`\`tsx\n// ✅ Split code at component level\nconst Modal = lazy(() => import('./Modal'));\n// Wrap in: <Suspense fallback={<Spinner />}>\n\`\`\`\n\n**3. Virtualize long lists**\n\`\`\`tsx\nimport { FixedSizeList } from 'react-window';\n\n<FixedSizeList\n  height={400}\n  itemCount={items.length}\n  itemSize={40}\n>\n  {({ index, style }) => (\n    <div style={style}>{items[index].name}</div>\n  )}\n</FixedSizeList>\n\`\`\`\n\nThese changes can reduce **initial render time by ~40%** and cut unnecessary re-renders significantly. 🚀`,

  document: `Here's the **JSDoc documentation** for the current component:\n\n\`\`\`tsx\n/**\n * A versatile, fully-accessible Button component.\n *\n * @component\n * @example\n * // Primary action button\n * <Button variant="primary" onClick={handleSave}>\n *   Save Changes\n * </Button>\n *\n * @example\n * // Async loading state\n * <Button loading={isSubmitting} disabled={isSubmitting}>\n *   {isSubmitting ? 'Submitting...' : 'Submit'}\n * </Button>\n */\nexport interface ButtonProps {\n  /** Visual style variant of the button */\n  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';\n\n  /** Controls the padding and font size */\n  size?: 'sm' | 'md' | 'lg';\n\n  /** When true, shows a loading spinner and disables the button */\n  loading?: boolean;\n\n  /** When true, prevents interaction and reduces opacity */\n  disabled?: boolean;\n\n  /** Button content — can be text, icons, or any React node */\n  children: React.ReactNode;\n\n  /** Click handler function */\n  onClick?: () => void;\n\n  /** Additional CSS classes to merge into the button */\n  className?: string;\n}\n\`\`\`\n\nShall I also generate a **Storybook story** for this component?`,

  default: "I'm here to help! Here are some things I can assist with for your current file:\n\n- 💬 **\"Explain this code\"** — Get a plain-English walkthrough\n- 🐛 **\"Fix this bug\"** — Identify and resolve issues\n- ✨ **\"Suggest improvements\"** — Code quality enhancements\n- 🧪 **\"Generate tests\"** — Unit test coverage\n- ⚡ **\"Optimize performance\"** — Speed and efficiency tips\n- 📚 **\"Add documentation\"** — JSDoc and comments\n\nTry clicking one of the quick actions below, or type your question! 👇",
};

