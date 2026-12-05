import { useEffect, useRef, useState } from 'react';
import type { FormEvent, MouseEvent as ReactMouseEvent } from 'react';
import './App.css';
import gaming_web_1 from './assets/images/gaming_web_1.png';
import gaming_web_2 from './assets/images/gaming_web_2.png';
import alayna_1 from './assets/images/alayna_1.png';
import alayna_2 from './assets/images/alayna_2.png';
import {
  FileCode,
  FileText,
  FileJson,
  GitBranch
} from 'lucide-react';
import {
  ActivityBar,
  CommandPalette,
  EditorTabs,
  ExplorerSidebar,
  StatusBar,
  TerminalDrawer,
  ToastBanner,
  TitleBar
} from './components/IDEChrome';
import { EditorFileContent } from './components/EditorFileContent';
import type { CommandAction, ExplorerFile, TerminalEntry } from './components/IDEChrome';
import type {
  ContactForm,
  ExperienceRecord,
  FileId,
  PackageDependencies,
  ProjectCategory,
  ProjectRecord
} from './types/portfolio';

// ============================================================================
// DATA DEFINITIONS
// ============================================================================
type FileRecord = ExplorerFile & { id: FileId };

const FILES: FileRecord[] = [
  { id: 'README.md', name: 'README.md', path: 'portfolio > src > README.md', icon: 'md', color: '#38bdf8' },
  { id: 'projects.tsx', name: 'projects.tsx', path: 'portfolio > src > projects.tsx', icon: 'tsx', color: '#38bdf8' },
  { id: 'experience.log', name: 'experience.log', path: 'portfolio > src > experience.log', icon: 'log', color: '#fbbf24' },
  { id: 'package.json', name: 'package.json', path: 'portfolio > src > package.json', icon: 'json', color: '#34d399' },
  { id: 'contact.ts', name: 'contact.ts', path: 'portfolio > src > contact.ts', icon: 'ts', color: '#c084fc' }
];

const PROJECTS_DATA: ProjectRecord[] = [
  // {
  //   id: 'erp-crm',
  //   title: 'Enterprise ERP & CRM Operations Suite',
  //   category: 'Full-Stack',
  //   description:
  //     'Engineered multi-module enterprise resource planning and customer relationship workflows featuring high-density Syncfusion EJ2 data grids, role-based access control, and optimized PostgreSQL reporting pipelines.',
  //   metrics: ['⚡ -65% Query Execution Time', '📊 50k+ Daily Records Processed', '🔒 RBAC & Audit Logging'],
  //   tech: ['C#', '.NET Core', 'PostgreSQL', 'Syncfusion EJ2', 'jQuery', 'REST API'],
  //   url: 'https://erp-demo.internal.dev',
  //   mockupStats: [
  //     { label: 'Active Orders', val: '1,428' },
  //     { label: 'Avg Query Latency', val: '38 ms' },
  //     { label: 'SLA Uptime', val: '99.96%' }
  //   ],
  // },
  {
    id: 'gaming-community',
    title: 'Gaming Community Website',
    category: 'Full-Stack',
    description:
      'Built a responsive gaming community where users can register, log in, publish game posts, browse categories such as Action, search for posts, and discuss them through threaded comments and replies.',
    metrics: [
      'User registration & login',
      'Game posts with threaded replies',
      'Search, categories & responsive UI'
    ],
    tech: ['Python', 'Django', 'HTML', 'CSS', 'Bootstrap', 'JavaScript', 'SQLite'],
    image: [gaming_web_1, gaming_web_2],
    url: 'Gaming Community Website',
    mockupStats: [
      { label: 'Community', val: 'Game discussions' },
      { label: 'Categories', val: 'Action & more' },
      { label: 'Posts', val: 'Comments & replies' }
    ],
  },
  // {
  //   id: 'whatsapp-automation',
  //   title: 'Meta WhatsApp Cloud API Automation Engine',
  //   category: 'Backend / APIs',
  //   description:
  //     'Built an automated customer messaging and webhook processing service integrating Meta WhatsApp Cloud API templates, dynamic parameter injection, delivery status tracking, and retry queues.',
  //   metrics: ['📨 10k+ Webhook Events/Day', '⏱️ <120ms Webhook Ack', '🔄 Idempotent Retry Queue'],
  //   tech: ['Node.js', '.NET', 'Meta WhatsApp API', 'Webhooks', 'PostgreSQL', 'JSON'],
  //   url: 'https://api.messaging-engine.dev/webhooks',
  //   mockupStats: [
  //     { label: 'Templates Sent', val: '12,840' },
  //     { label: 'Delivery Rate', val: '99.4%' },
  //     { label: 'Webhook Latency', val: '84 ms' }
  //   ],
  // },
  {
    id: 'alynas-resort',
    title: "Hotel the Grand Alayna",
    category: 'Frontend',
    description:
      'Designed and built a high-craft, responsive hospitality web platform with custom CSS architecture, interactive room booking previews, smooth page transitions, and zero layout shift.',
    metrics: ['🚀 99 Lighthouse Performance', '📱 100% Responsive Fluid Grid', '✨ Custom CSS Design System'],
    tech: ['React', 'Vite', 'Supabase', 'Responsive UI', 'Vercel'],
    image: [alayna_1, alayna_2],
    url: 'https://hotelthegrandalayna.com/',
    mockupStats: [
      { label: 'First Contentful Paint', val: '0.6 s' },
      { label: 'Layout Shift (CLS)', val: '0.00' },
      { label: 'Mobile Score', val: '99 / 100' }
    ],
  },
  {
    id: 'altiosforce',
    title: 'AltiosForce (AltiosDev)',
    category: 'Full-Stack',
    description:
      'Contributed as part of a three-engineer team to a project management and financial operations platform, implementing project creation, task management, and financial data handling.',
    metrics: [
      'Contributed in a 3-engineer team',
      'Project creation & task management',
      'Financial operations'
    ],
    tech: ['.NET 7', 'MySQL', 'JavaScript', 'jQuery'],
    url: 'AltiosForce project',
    mockupStats: [
      { label: 'Projects', val: 'Create & manage' },
      { label: 'Tasks', val: 'Track work' },
      { label: 'Operations', val: 'Financial data' }
    ],
  },
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Website',
    category: 'Backend / APIs',
    description:
      'Built an e-commerce platform with JWT-secured Admin and User roles, full CRUD order management with product and user details, and APIs documented and tested through Swagger.',
    metrics: [
      'JWT-secured Admin & User roles',
      'Full CRUD order management',
      'Swagger API documentation & testing'
    ],
    tech: ['ASP.NET Core', 'Web API', 'JWT', 'Swagger'],
    url: 'E-Commerce API',
    mockupStats: [
      { label: 'Access', val: 'Admin & User' },
      { label: 'Orders', val: 'CRUD management' },
      { label: 'API Docs', val: 'Swagger' }
    ],
  },
  {
    id: 'academiahub',
    title: 'AcademiaHub',
    category: 'Full-Stack',
    description:
      'Developed an online academy for course creation and enrollment with Student, Teacher, and Admin access, plus group discussions and content sharing for collaboration.',
    metrics: [
      'Course creation & enrollment',
      'Student, Teacher & Admin roles',
      'Group discussions & content sharing'
    ],
    tech: [],
    url: 'AcademiaHub platform',
    mockupStats: [
      { label: 'Learning', val: 'Courses & enrollment' },
      { label: 'Access', val: 'Three user roles' },
      { label: 'Community', val: 'Discussions & sharing' }
    ],
  }
];

const EXPERIENCE_DATA: ExperienceRecord[] = [
  {
    hash: 'a7f2e1c',
    branch: 'HEAD -> main',
    role: 'Software Engineer',
    company: 'Impulse (BD) Ltd.',
    period: ' 09/2025 – Present',
    bullets: [
      'Develop and maintain dynamic web applications using .NET, PHP, and JavaScript.',
      'Write and optimize PostgreSQL (PSQL) queries for complex data retrieval, reporting, and performance improvements.',
      'Worked with Meta cloud APIs to implement WhatsApp messaging and webhook integrations.',
      'Troubleshoot data and application issues, fix bugs, and enhance system functionality in collaboration with cross-functional teams.'
      
    ],
    diffBefore: '- Legacy unindexed SQL reports taking 2.4s under concurrent load',
    diffAfter: '+ Indexed PostgreSQL queries & server pagination cutting latency to 320ms'
  },
  {
    hash: '4d9b3e1',
    branch: 'tag: v3.0-release',
    role: 'Junior Software Engineer',
    company: 'Impulse (BD) Ltd.',
    period: '01/2025 – 08/2025',
    bullets: [
      'Wrote PostgreSQL queries for data retrieval and reporting while developing web applications using .NET, PHP, and JavaScript.',
        ],
    diffBefore: '',
    diffAfter: ''
  },
  {
    hash: '4d9b3e1',
    branch: 'tag: v2.0-release',
    role: 'Junior Software Engineer',
    company: 'BizznTek Ltd.',
    period: '02/2024 – 12/2024',
    bullets: [
      'Enhanced a data-driven web application using .NET Core MVC, Web API, jQuery, Azure, and MSSQL, increasing user engagement by 15% and reducing page load times by 20%.',
      'Fixed critical bugs, improving application efficiency by 20%.',
      'Worked across two production applications in a fast-paced environment.'
    ],
    diffBefore: '',
    diffAfter: ''
  },
  {
    hash: '4d9b3e1',
    branch: 'tag: v1.0-release',
    role: 'Intern Software Engineer',
    company: 'BizznTek Ltd.',
    period: '10/2023 – 01/2024',
    bullets: [
      'Developed and maintained applications using .NET MVC and .NET Core Web API'
    ],
    diffBefore: '',
    diffAfter: ''
  }
];

const PACKAGE_DEPS: PackageDependencies = {
  backendAndApis: [
    { name: 'csharp-dotnet-core', version: '^8.0.0', note: 'Enterprise REST APIs, background workers & business logic' },
    { name: 'meta-whatsapp-cloud-api', version: '^19.0.0', note: 'Template messaging, webhook signature verification & delivery tracking' },
    { name: 'nodejs-express', version: '^20.11.0', note: 'Lightweight microservices & webhook event relays' }
  ],
  frontendAndUi: [
    { name: 'react', version: '^18.3.1', note: 'Component architecture, hooks & interactive state management' },
    { name: 'custom-css-architecture', version: '^3.0.0', note: 'Tokenized CSS variables, fluid Grid/Flexbox & micro-interactions' },
    { name: 'syncfusion-ej2-javascript', version: '^25.1.0', note: 'High-volume enterprise data grids, schedulers & Excel exports' }
  ],
  databaseAndInfra: [
    { name: 'postgresql', version: '^16.2.0', note: 'Query tuning, complex joins, indexing & transactional integrity' },
    { name: 'git-github-actions', version: '^2.44.0', note: 'Branch workflows, code reviews & automated CI/CD' },
    { name: 'vercel-cloud', version: '^33.0.0', note: 'Edge deployments for modern React frontends' }
  ]
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [openTabs, setOpenTabs] = useState<FileId[]>(['README.md', 'projects.tsx', 'experience.log']);
  const [activeFile, setActiveFile] = useState<FileId | null>('README.md');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [folderExpanded, setFolderExpanded] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  // Projects state
  const [projectFilter, setProjectFilter] = useState<ProjectCategory | 'All'>('All');

  // Contact form state
  const [contactForm, setContactForm] = useState<ContactForm>({
    name: '',
    email: '',
    message: ''
  });
  const [contactSent, setContactSent] = useState(false);
  const [contactSending, setContactSending] = useState(false);
  const [contactError, setContactError] = useState('');

  // Terminal state
  const [termInput, setTermInput] = useState('');
  const [termHistory, setTermHistory] = useState<TerminalEntry[]>([
    { type: 'system', text: 'Welcome to DevOS Terminal v2.6.0 — Type "help" to list available commands.' }
  ]);
  const termEndRef = useRef<HTMLDivElement>(null);

  const emailAddress = 'sajidridowan7@gmail.com';
  const linkedInUrl = 'https://www.linkedin.com/in/ridowan-sajid/';
  const githubUrl = 'https://github.com/Ridowan-sajid';
  const phoneNumber = '01784413925';

  // Trigger toast helper
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? '' : prev));
    }, 2800);
  };

  // Copy helper
  const copyToClipboard = (text: string, label = 'Copied to clipboard') => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(`✓ ${label}: ${text}`);
  };

  // Open file in tab & focus
  const openFile = (fileId: FileId) => {
    if (!openTabs.includes(fileId)) {
      setOpenTabs([...openTabs, fileId]);
    }
    setActiveFile(fileId);
    if (window.innerWidth <= 720) {
      setSidebarOpen(false);
    }
  };

  // Close tab
  const closeTab = (e: ReactMouseEvent<HTMLElement>, fileId: FileId) => {
    e.stopPropagation();
    const updated = openTabs.filter((id) => id !== fileId);
    setOpenTabs(updated);
    if (activeFile === fileId) {
      setActiveFile(updated.length > 0 ? updated[updated.length - 1] : null);
    }
  };

  // Keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
        setCmdQuery('');
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Scroll terminal to bottom
  useEffect(() => {
    if (termEndRef.current) {
      termEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [termHistory, terminalOpen]);

  // Handle Terminal Commands
  const handleTerminalCommand = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const raw = termInput.trim();
    if (!raw) return;

    const cmd = raw.toLowerCase();
    const nextHistory: TerminalEntry[] = [
      ...termHistory,
      { type: 'cmd', text: `visitor@portfolio:~/src$ ${raw}` }
    ];

    if (cmd === 'help') {
      nextHistory.push({
        type: 'out',
        text: 'Available commands:  ls  |  cat README.md  |  projects  |  experience  |  whoami  |  contact  |  clear'
      });
    } else if (cmd === 'ls') {
      nextHistory.push({
        type: 'out',
        text: 'README.md    projects.tsx    experience.log    package.json    contact.ts'
      });
    } else if (cmd === 'whoami') {
      nextHistory.push({
        type: 'out',
        text: 'Full-Stack Software Engineer — Specializing in .NET Core, PostgreSQL, React, API Integrations & Custom UI Craft.'
      });
    } else if (cmd === 'cat readme.md' || cmd === 'open readme.md') {
      openFile('README.md');
      nextHistory.push({ type: 'out', text: 'Opened src/README.md in active editor.' });
    } else if (cmd === 'projects' || cmd === 'open projects.tsx') {
      openFile('projects.tsx');
      nextHistory.push({ type: 'out', text: 'Opened src/projects.tsx in active editor.' });
    } else if (cmd === 'experience' || cmd === 'git log') {
      openFile('experience.log');
      nextHistory.push({ type: 'out', text: 'Opened src/experience.log in active editor.' });
    } else if (cmd === 'contact') {
      openFile('contact.ts');
      nextHistory.push({ type: 'out', text: 'Opened src/contact.ts in active editor.' });
    } else if (cmd === 'clear') {
      setTermHistory([]);
      setTermInput('');
      return;
    } else {
      nextHistory.push({
        type: 'err',
        text: `Command not found: "${raw}". Type "help" to see supported commands.`
      });
    }

    setTermHistory(nextHistory);
    setTermInput('');
  };

  // File icon renderer
  const renderFileIcon = (file: FileRecord) => {
    if (file.icon === 'md') return <FileText size={14} color={file.color} />;
    if (file.icon === 'json') return <FileJson size={14} color={file.color} />;
    if (file.icon === 'log') return <GitBranch size={14} color={file.color} />;
    return <FileCode size={14} color={file.color} />;
  };

  // Command palette actions
  const commandActions: CommandAction[] = [
    { id: 'f1', label: 'Open src/README.md (Overview)', shortcut: 'File', action: () => openFile('README.md') },
    { id: 'f2', label: 'Open src/projects.tsx (Case Studies)', shortcut: 'File', action: () => openFile('projects.tsx') },
    { id: 'f3', label: 'Open src/experience.log (Git Career Log)', shortcut: 'File', action: () => openFile('experience.log') },
    { id: 'f4', label: 'Open src/package.json (Tech Stack)', shortcut: 'File', action: () => openFile('package.json') },
    { id: 'f5', label: 'Open src/contact.ts (Get in Touch)', shortcut: 'File', action: () => openFile('contact.ts') },
    { id: 'a1', label: 'Copy Email Address to Clipboard', shortcut: 'Action', action: () => copyToClipboard(emailAddress, 'Email copied') },
    { id: 'a2', label: 'Toggle Integrated Terminal Drawer', shortcut: 'View', action: () => setTerminalOpen((p) => !p) }
  ];

  const currentFileObj = FILES.find((f) => f.id === activeFile);

  const filteredProjects =
    projectFilter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === projectFilter);

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (contactSending) return;

    setContactSending(true);
    setContactError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      const responseBody = await response.text();
      let result: { error?: string; message?: string } = {};

      if (responseBody) {
        try {
          result = JSON.parse(responseBody) as typeof result;
        } catch {
          throw new Error(
            `Contact API returned an invalid response (HTTP ${response.status}). Use Vercel's dev server locally or deploy the API function.`
          );
        }
      }

      if (!response.ok) {
        throw new Error(
          result.error || `Contact API request failed (HTTP ${response.status}).`
        );
      }
      if (!result.message) {
        throw new Error('Contact API returned an empty response. Please try again later.');
      }

      setContactSent(true);
      setContactForm({ name: '', email: '', message: '' });
      showToast('✓ Message sent successfully.');
      window.setTimeout(() => {
        setContactSent(false);
      }, 3500);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unable to send your message. Please try again.';
      setContactError(message);
      showToast(`✕ ${message}`);
    } finally {
      setContactSending(false);
    }
  };

  // Line numbers array
  const lineNumbers = Array.from({ length: 42 }, (_, i) => i + 1);

  return (
    <>
      <div className="ide-shell">
        <TitleBar
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
          onOpenCommands={() => {
            setCmdOpen(true);
            setCmdQuery('');
          }}
        />

        {/* MAIN WORKSPACE */}
        <div className="ide-workspace">
          <ActivityBar
            sidebarOpen={sidebarOpen}
            activeFile={activeFile}
            terminalOpen={terminalOpen}
            onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
            onOpenCommands={() => {
              setCmdOpen(true);
              setCmdQuery('');
            }}
            onOpenExperience={() => openFile('experience.log')}
            onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
          />

          {sidebarOpen && (
            <ExplorerSidebar
              files={FILES}
              activeFile={activeFile}
              folderExpanded={folderExpanded}
              emailAddress={emailAddress}
              renderFileIcon={renderFileIcon}
              onToggleFolder={() => setFolderExpanded((prev) => !prev)}
              onOpenFile={openFile}
              onCopyEmail={() => copyToClipboard(emailAddress, 'Email copied')}
            />
          )}

          {/* MAIN EDITOR CANVAS */}
          <main className="editor-main">
            <EditorTabs
              tabs={openTabs}
              files={FILES}
              activeFile={activeFile}
              renderFileIcon={renderFileIcon}
              onActivate={setActiveFile}
              onClose={closeTab}
            />

            {/* BREADCRUMB PATH */}
            {currentFileObj && (
              <div className="editor-breadcrumbs">
                <div className="breadcrumb-path">
                  <span>{currentFileObj.path}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: 'var(--accent-emerald)' }}>● Saved</span>
                </div>
              </div>
            )}

            {/* SCROLLABLE EDITOR CONTENT */}
            <div className="editor-scroll-area">
              <div className="line-gutter" aria-hidden="true">
                {lineNumbers.map((num) => (
                  <div key={num}>{num}</div>
                ))}
              </div>
              <EditorFileContent
                activeFile={activeFile}
                openFile={openFile}
                copyToClipboard={copyToClipboard}
                emailAddress={emailAddress}
                linkedInUrl={linkedInUrl}
                githubUrl={githubUrl}
                phoneNumber={phoneNumber}
                setTerminalOpen={setTerminalOpen}
                projectFilter={projectFilter}
                setProjectFilter={setProjectFilter}
                filteredProjects={filteredProjects}
                experienceData={EXPERIENCE_DATA}
                packageDeps={PACKAGE_DEPS}
                contactForm={contactForm}
                setContactForm={setContactForm}
                contactSent={contactSent}
                contactSending={contactSending}
                contactError={contactError}
                handleContactSubmit={handleContactSubmit}
              />
            </div>

            {terminalOpen && (
              <TerminalDrawer
                history={termHistory}
                input={termInput}
                endRef={termEndRef}
                onInputChange={setTermInput}
                onSubmit={handleTerminalCommand}
                onClose={() => setTerminalOpen(false)}
              />
            )}
          </main>
        </div>

        <StatusBar
          terminalOpen={terminalOpen}
          onOpenExperience={() => openFile('experience.log')}
          onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
        />
      </div>

      {/* COMMAND PALETTE MODAL (Ctrl+K / Cmd+K) */}
      {cmdOpen && (
        <CommandPalette
          commands={commandActions}
          query={cmdQuery}
          onQueryChange={setCmdQuery}
          onClose={() => setCmdOpen(false)}
          onRunCommand={(command) => {
            command.action();
            setCmdOpen(false);
          }}
        />
      )}

      {/* TOAST NOTIFICATION */}
      {toastMsg && <ToastBanner message={toastMsg} />}
    </>
  );
}