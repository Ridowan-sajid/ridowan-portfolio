import type { FormEvent, MouseEvent as ReactMouseEvent, ReactNode, RefObject } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Check,
  Copy,
  Files,
  Folder,
  FolderOpen,
  GitBranch,
  Menu,
  Search,
  Terminal as TerminalIcon,
  X,
  Zap
} from 'lucide-react';

export interface ExplorerFile {
  id: string;
  name: string;
  path: string;
  icon: 'md' | 'tsx' | 'log' | 'json' | 'ts';
  color: string;
}

export interface TerminalEntry {
  type: 'system' | 'cmd' | 'out' | 'err';
  text: string;
}

export interface CommandAction {
  id: string;
  label: string;
  shortcut: string;
  action: () => void;
}

interface TitleBarProps {
  onToggleSidebar: () => void;
  onOpenCommands: () => void;
}

export function TitleBar({ onToggleSidebar, onOpenCommands }: TitleBarProps) {
  return (
    <header className="ide-titlebar">
      <div className="titlebar-left">
        <button className="mobile-menu-btn" onClick={onToggleSidebar} aria-label="Toggle Explorer">
          <Menu size={16} />
        </button>
        <div className="window-dots">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
      </div>

      <button className="titlebar-search-trigger" onClick={onOpenCommands}>
        <span className="titlebar-search-left">
          <Search size={13} color="#38bdf8" />
          <span>portfolio-workspace — Search files or commands...</span>
        </span>
        <span className="kbd-badge">Ctrl K</span>
      </button>

      <div className="titlebar-right">
        <span>UTF-8</span>
        <span>•</span>
        <span>v2026.12</span>
      </div>
    </header>
  );
}

interface ActivityBarProps {
  sidebarOpen: boolean;
  activeFile: string | null;
  terminalOpen: boolean;
  onToggleSidebar: () => void;
  onOpenCommands: () => void;
  onOpenExperience: () => void;
  onToggleTerminal: () => void;
}

export function ActivityBar({
  sidebarOpen,
  activeFile,
  terminalOpen,
  onToggleSidebar,
  onOpenCommands,
  onOpenExperience,
  onToggleTerminal
}: ActivityBarProps) {
  return (
    <aside className="activity-bar">
      <div className="activity-group">
        <button
          className={`activity-btn ${sidebarOpen ? 'active' : ''}`}
          onClick={onToggleSidebar}
          title="Explorer (Files)"
        >
          <Files size={20} />
        </button>
        <button
          className="activity-btn"
          onClick={onOpenCommands}
          title="Search & Command Palette (Ctrl+K)"
        >
          <Search size={20} />
        </button>
        <button
          className={`activity-btn ${activeFile === 'experience.log' ? 'active' : ''}`}
          onClick={onOpenExperience}
          title="Source Control / Career Git Log"
        >
          <GitBranch size={20} />
        </button>
      </div>

      <div className="activity-group">
        <button
          className={`activity-btn ${terminalOpen ? 'active' : ''}`}
          onClick={onToggleTerminal}
          title="Toggle Terminal Drawer"
        >
          <TerminalIcon size={20} />
        </button>
      </div>
    </aside>
  );
}

interface ExplorerSidebarProps<FileKey extends string> {
  files: (ExplorerFile & { id: FileKey })[];
  activeFile: FileKey | null;
  folderExpanded: boolean;
  emailAddress: string;
  renderFileIcon: (file: ExplorerFile & { id: FileKey }) => ReactNode;
  onToggleFolder: () => void;
  onOpenFile: (fileId: FileKey) => void;
  onCopyEmail: () => void;
}

export function ExplorerSidebar<FileKey extends string>({
  files,
  activeFile,
  folderExpanded,
  emailAddress,
  renderFileIcon,
  onToggleFolder,
  onOpenFile,
  onCopyEmail
}: ExplorerSidebarProps<FileKey>) {
  return (
    <nav className="explorer-sidebar">
      <div className="explorer-header">
        <span>EXPLORER</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px' }}>PORTFOLIO</span>
      </div>

      <div className="folder-group">
        <div className="folder-header" onClick={onToggleFolder}>
          {folderExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          {folderExpanded ? (
            <FolderOpen size={15} color="#38bdf8" />
          ) : (
            <Folder size={15} color="#38bdf8" />
          )}
          <span>src</span>
        </div>

        {folderExpanded && (
          <div className="file-list">
            {files.map((file) => (
              <div
                key={file.id}
                className={`file-item ${activeFile === file.id ? 'active' : ''}`}
                onClick={() => onOpenFile(file.id)}
              >
                {renderFileIcon(file)}
                <span>{file.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="sidebar-footer-card">
        <div className="sidebar-footer-title">
          <span className="pulse-dot" />
          <span>SYSTEM STATUS: ONLINE</span>
        </div>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '10px' }}>
          Full-Stack Engineer building scalable .NET/PostgreSQL backends & custom React interfaces.
        </p>
        <button
          className="btn-secondary"
          style={{ width: '100%', justifyContent: 'center', padding: '6px 10px' }}
          onClick={onCopyEmail}
          title={emailAddress}
        >
          <Copy size={13} />
          <span>Copy Email</span>
        </button>
      </div>
    </nav>
  );
}

interface EditorTabsProps<FileKey extends string> {
  tabs: FileKey[];
  files: (ExplorerFile & { id: FileKey })[];
  activeFile: FileKey | null;
  renderFileIcon: (file: ExplorerFile & { id: FileKey }) => ReactNode;
  onActivate: (fileId: FileKey) => void;
  onClose: (event: ReactMouseEvent<HTMLElement>, fileId: FileKey) => void;
}

export function EditorTabs<FileKey extends string>({
  tabs,
  files,
  activeFile,
  renderFileIcon,
  onActivate,
  onClose
}: EditorTabsProps<FileKey>) {
  return (
    <div className="editor-tabs">
      {tabs.map((tabId) => {
        const file = files.find((item) => item.id === tabId);
        if (!file) return null;

        return (
          <div
            key={file.id}
            className={`tab-item ${activeFile === file.id ? 'active' : ''}`}
            onClick={() => onActivate(file.id)}
          >
            {renderFileIcon(file)}
            <span>{file.name}</span>
            <span
              className="tab-close"
              onClick={(event) => onClose(event, file.id)}
              title="Close Tab"
            >
              <X size={13} />
            </span>
          </div>
        );
      })}
    </div>
  );
}

interface TerminalDrawerProps {
  history: TerminalEntry[];
  input: string;
  endRef: RefObject<HTMLDivElement | null>;
  onInputChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onClose: () => void;
}

export function TerminalDrawer({
  history,
  input,
  endRef,
  onInputChange,
  onSubmit,
  onClose
}: TerminalDrawerProps) {
  return (
    <section className="terminal-drawer">
      <div className="terminal-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <span style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>TERMINAL</span>
          <span>bash — portfolio-cli</span>
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer'
          }}
          title="Close Terminal"
        >
          <X size={14} />
        </button>
      </div>

      <div className="terminal-body">
        {history.map((entry, index) => (
          <div
            key={index}
            style={{
              color:
                entry.type === 'cmd'
                  ? '#e4e4e7'
                  : entry.type === 'err'
                    ? '#f87171'
                    : entry.type === 'system'
                      ? '#38bdf8'
                      : '#a1a1aa'
            }}
          >
            {entry.text}
          </div>
        ))}

        <form onSubmit={onSubmit} className="terminal-input-line">
          <span style={{ color: 'var(--accent-emerald)' }}>visitor@portfolio:~/src$</span>
          <input
            type="text"
            className="terminal-input"
            placeholder={'Type "help", "ls", "projects", or "whoami"...'}
            value={input}
            onChange={(event) => onInputChange(event.target.value)}
            autoFocus
          />
        </form>
        <div ref={endRef} />
      </div>
    </section>
  );
}

interface StatusBarProps {
  terminalOpen: boolean;
  onOpenExperience: () => void;
  onToggleTerminal: () => void;
}

export function StatusBar({
  terminalOpen,
  onOpenExperience,
  onToggleTerminal
}: StatusBarProps) {
  return (
    <footer className="ide-statusbar">
      <div className="status-group">
        <span className="status-item" onClick={onOpenExperience}>
          <GitBranch size={12} />
          <span>main*</span>
        </span>
        <span className="status-item" onClick={onToggleTerminal}>
          <TerminalIcon size={12} />
          <span>{terminalOpen ? 'Hide Terminal' : 'Terminal'}</span>
        </span>
      </div>

      <div className="status-group">
        <span className="status-item">React + Custom CSS</span>
        <span className="status-item" style={{ color: '#34d399' }}>
          ● UTC+6 • Available
        </span>
      </div>
    </footer>
  );
}

interface CommandPaletteProps {
  commands: CommandAction[];
  query: string;
  onQueryChange: (value: string) => void;
  onClose: () => void;
  onRunCommand: (command: CommandAction) => void;
}

export function CommandPalette({
  commands,
  query,
  onQueryChange,
  onClose,
  onRunCommand
}: CommandPaletteProps) {
  const filteredCommands = commands.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="cmd-backdrop" onClick={onClose}>
      <div className="cmd-modal" onClick={(event) => event.stopPropagation()}>
        <div className="cmd-input-wrap">
          <Search size={16} color="#38bdf8" />
          <input
            type="text"
            className="cmd-input"
            placeholder="Type a command or file name..."
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            autoFocus
          />
          <span className="kbd-badge">ESC</span>
        </div>

        <div className="cmd-list">
          {filteredCommands.length === 0 ? (
            <div
              style={{
                padding: '14px',
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontSize: '13px'
              }}
            >
              No matching commands found.
            </div>
          ) : (
            filteredCommands.map((command) => (
              <div
                key={command.id}
                className="cmd-option"
                onClick={() => onRunCommand(command)}
              >
                <div className="cmd-option-left">
                  <Zap size={14} color="#38bdf8" />
                  <span>{command.label}</span>
                </div>
                <span className="kbd-badge">{command.shortcut}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function ToastBanner({ message }: { message: string }) {
  return (
    <div className="toast-banner">
      <Check size={15} color="#34d399" />
      <span>{message}</span>
    </div>
  );
}
