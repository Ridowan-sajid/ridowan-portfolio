import type { Dispatch, FormEvent, SetStateAction } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Command,
  Copy,
  Cpu,
  ExternalLink,
  GitBranch,
  Globe,
  Layers,
  Phone,
  Send,
  Terminal as TerminalIcon
} from 'lucide-react';
import type {
  ContactForm,
  ExperienceRecord,
  FileId,
  PackageDependencies,
  ProjectCategory,
  ProjectId,
  ProjectRecord,
  ProjectView
} from '../types/portfolio';

function LinkedInIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 10v6M8 7h.01M12 16v-3a2 2 0 0 1 4 0v3" />
    </svg>
  );
}

const skillCategories = [
  {
    name: 'Frameworks & Libraries',
    skills: [
      'ASP.NET MVC',
      'ASP.NET Web API',
      'Entity Framework Core',
      'ReactJS',
      'NestJS',
      'jQuery',
      'Bootstrap'
    ]
  },
  {
    name: 'Databases & SQL',
    skills: ['SQL', 'PostgreSQL (PSQL)', 'Microsoft SQL Server (MSSQL)']
  },
  {
    name: 'Languages',
    skills: ['Python', 'JavaScript', 'C#', 'SQL', 'HTML5', 'CSS3']
  },
  {
    name: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'Docker', 'Microsoft Azure', 'Postman']
  },
  {
    name: 'Concepts',
    skills: ['Object-Oriented Programming (OOP)', 'SOLID Principles', 'RESTful APIs']
  }
];

interface EditorFileContentProps {
  activeFile: FileId | null;
  openFile: (fileId: FileId) => void;
  copyToClipboard: (text: string, label?: string) => void;
  emailAddress: string;
  linkedInUrl: string;
  githubUrl: string;
  phoneNumber: string;
  setTerminalOpen: Dispatch<SetStateAction<boolean>>;
  projectFilter: ProjectCategory | 'All';
  setProjectFilter: Dispatch<SetStateAction<ProjectCategory | 'All'>>;
  filteredProjects: ProjectRecord[];
  projectViewModes: Record<ProjectId, ProjectView>;
  toggleProjectView: (projectId: ProjectId, mode: ProjectView) => void;
  showDiff: boolean;
  setShowDiff: Dispatch<SetStateAction<boolean>>;
  experienceData: ExperienceRecord[];
  packageDeps: PackageDependencies;
  contactForm: ContactForm;
  setContactForm: Dispatch<SetStateAction<ContactForm>>;
  contactSent: boolean;
  handleContactSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function EditorFileContent({
  activeFile,
  openFile,
  copyToClipboard,
  emailAddress,
  linkedInUrl,
  githubUrl,
  phoneNumber,
  setTerminalOpen,
  projectFilter,
  setProjectFilter,
  filteredProjects,
  projectViewModes,
  toggleProjectView,
  showDiff,
  setShowDiff,
  experienceData,
  packageDeps,
  contactForm,
  setContactForm,
  contactSent,
  handleContactSubmit
}: EditorFileContentProps) {
  return (
    <div className="editor-content-pane">
                {/* EMPTY STATE IF ALL TABS CLOSED */}
                {!activeFile && (
                  <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
                    <Command size={36} style={{ marginBottom: '12px', opacity: 0.5 }} />
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', marginBottom: '16px' }}>
                      No editor tabs open. Select a file from the Explorer or press Ctrl+K.
                    </p>
                    <button className="btn-primary" onClick={() => openFile('README.md')}>
                      Open src/README.md
                    </button>
                  </div>
                )}

                {/* =========================================================
                    VIEW 1: README.md (HERO & ARCHITECTURE OVERVIEW)
                   ========================================================= */}
                {activeFile === 'README.md' && (
                  <div>
                    {/* <div className="code-comment">
                      // README.md — Engineering Profile & Architecture Overview
                    </div> */}

                    <div className="hero-badge">
                      <span className="pulse-dot" />
                      <span>Available for Full-Stack & Backend Engineering Roles</span>
                    </div>

                    <h1 className="hero-title">
                      <strong>Ridowan Ul Alam</strong>
                      <br />
                     <span>Software Engineer</span>
                    </h1>

                    <p className="hero-subtitle">
                      Software Engineer with <strong style={{ color: '#e4e4e7' }}>3+ years of experience</strong> building and maintaining scalable web applications using C#, 
                      <strong style={{ color: '#e4e4e7' }}>.NET Core, ASP.NET MVC, Web API, and JavaScript</strong>. Experienced with <strong style={{ color: '#e4e4e7' }}>PostgreSQL REST API</strong> design. Delivered 
                      measurable gains in performance and user engagement, and works well in cross-functional teams.
                    </p>

                    <div className="hero-actions">
                      <button className="btn-primary" onClick={() => openFile('projects.tsx')}>
                        <Layers size={16} />
                        <span>Explore projects.tsx</span>
                      </button>

                      <button className="btn-secondary" onClick={() => openFile('experience.log')}>
                        <GitBranch size={15} />
                        <span>Inspect experience.log</span>
                      </button>

                      <button
                        className="btn-secondary"
                        onClick={() => copyToClipboard(emailAddress, 'Email copied')}
                      >
                        <Copy size={15} />
                        <span>{emailAddress}</span>
                      </button>

                      <a
                        className="btn-secondary"
                        href={linkedInUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <LinkedInIcon />
                        <span>LinkedIn</span>
                      </a>

                      <a
                        className="btn-secondary"
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={15} />
                        <span>GitHub</span>
                      </a>

                      <a className="btn-secondary" href={`tel:${phoneNumber}`}>
                        <Phone size={15} />
                        <span>{phoneNumber}</span>
                      </a>
                    </div>

                    {/* Interactive Full-Stack Pipeline Overview */}
                    <div className="system-overview-card">
                      <div className="card-header-bar">
                        <div className="card-header-title">
                          <Cpu size={16} color="#38bdf8" />
                          <span>CORE_ENGINEERING_STACK.svg — End-to-End Delivery Flow</span>
                        </div>
                        {/* <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '11px',
                            color: 'var(--accent-emerald)'
                          }}
                        >
                          99.9% Production Focus
                        </span> */}
                      </div>

                      <div className="arch-pipeline">
                        <div className="arch-node">
                          <span className="arch-node-tag">01 // INTERFACE</span>
                          <div className="arch-node-name">React & Custom CSS</div>
                          <div className="arch-node-desc">
                            Responsive layouts, Syncfusion EJ2 grids & zero-CLS interfaces.
                          </div>
                        </div>

                        <div className="arch-node">
                          <span className="arch-node-tag">02 // BACKEND</span>
                          <div className="arch-node-name">.NET Core & APIs</div>
                          <div className="arch-node-desc">
                            Clean REST endpoints, JWT auth, webhooks & async services.
                          </div>
                        </div>

                        <div className="arch-node">
                          <span className="arch-node-tag">03 // DATA LAYER</span>
                          <div className="arch-node-name">PostgreSQL</div>
                          <div className="arch-node-desc">
                            Normalized schemas, query optimization & transactional safety.
                          </div>
                        </div>

                        <div className="arch-node">
                          <span className="arch-node-tag">04 // INTEGRATIONS</span>
                          <div className="arch-node-name">Cloud & Webhooks</div>
                          <div className="arch-node-desc">
                            Meta WhatsApp Cloud API automation & Vercel CI/CD pipelines.
                          </div>
                        </div>
                      </div>

                      <div className="skills-manifest">
                        <div className="skills-manifest-title">ENGINEERING_SKILLS.json</div>
                        <div className="skills-grid">
                          {skillCategories.map((category) => (
                            <div key={category.name} className="arch-node">
                              <span className="arch-node-tag">{category.name}</span>
                              <div className="skills-list">
                                {category.skills.map((skill) => (
                                  <span key={skill} className="skill-chip">
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '12px',
                        padding: '14px 18px',
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '8px',
                        fontSize: '13px',
                        color: 'var(--text-secondary)'
                      }}
                    >
                      <span>
                        💡 <strong style={{ color: '#e4e4e7' }}>Pro Tip:</strong> Open the{' '}
                        <code style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>
                          Terminal
                        </code>{' '}
                        below or press{' '}
                        <code style={{ color: 'var(--accent-amber)', fontFamily: 'var(--font-mono)' }}>
                          Ctrl+K
                        </code>{' '}
                        to navigate like an IDE.
                      </span>
                      <button
                        className="btn-secondary"
                        style={{ padding: '5px 12px', fontSize: '12px' }}
                        onClick={() => setTerminalOpen(true)}
                      >
                        <TerminalIcon size={13} />
                        <span>Launch CLI</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* =========================================================
                    VIEW 2: projects.tsx (CASE STUDIES + ARCHITECTURE TOGGLE)
                   ========================================================= */}
                {activeFile === 'projects.tsx' && (
                  <div>
                    {/* <div className="code-comment">
                      // projects.tsx — Interactive Case Studies & System Architecture Diagrams
                    </div> */}

                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        marginBottom: '18px'
                      }}
                    >
                      <h2 style={{ fontSize: '22px', fontWeight: 700,color: 'var(--text-primary)' }}>
                        Featured Engineering Projects
                      </h2>

                      <div className="filter-bar" style={{ marginBottom: 0 }}>
                        {(['All', 'Full-Stack', 'Backend / APIs', 'Frontend'] as const).map((cat) => (
                          <button
                            key={cat}
                            className={`filter-pill ${projectFilter === cat ? 'active' : ''}`}
                            onClick={() => setProjectFilter(cat)}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="projects-grid">
                      {filteredProjects.map((proj) => {
                        const mode = projectViewModes[proj.id] || 'preview';
                        return (
                          <article key={proj.id} className="project-card">
                            <div className="project-top">
                              <div>
                                <div className="project-category">
                                  export const module = "{proj.category}";
                                </div>
                                <h3 className="project-title">{proj.title}</h3>
                              </div>

                              {/* Interactive UI Preview vs System Flow Toggle */}
                              <div className="view-toggle-group">
                                <button
                                  className={`view-toggle-btn ${mode === 'preview' ? 'active' : ''}`}
                                  onClick={() => toggleProjectView(proj.id, 'preview')}
                                >
                                  <Globe size={13} />
                                  <span>UI Preview</span>
                                </button>
                                <button
                                  className={`view-toggle-btn ${mode === 'diagram' ? 'active' : ''}`}
                                  onClick={() => toggleProjectView(proj.id, 'diagram')}
                                >
                                  <Cpu size={13} />
                                  <span>System Flow</span>
                                </button>
                              </div>
                            </div>

                            <p className="project-desc">{proj.description}</p>

                            {/* Quantified Impact Metrics */}
                            <div className="metrics-row">
                              {proj.metrics.map((m, idx) => (
                                <span key={idx} className="metric-badge">
                                  {m}
                                </span>
                              ))}
                            </div>

                            {/* Interactive Switchable Box */}
                            <div className="project-visual-box">
                              {mode === 'preview' ? (
                                <div className="mockup-window">
                                  <div className="mockup-topbar">
                                    <span className="dot dot-red" style={{ width: 8, height: 8 }} />
                                    <span className="dot dot-yellow" style={{ width: 8, height: 8 }} />
                                    <span className="dot dot-green" style={{ width: 8, height: 8 }} />
                                    <div className="mockup-url">{proj.url}</div>
                                  </div>
                                  <div className="mockup-body">
                                    {proj.mockupStats.map((st, idx) => (
                                      <div key={idx} className="mockup-stat-box">
                                        <div className="mockup-stat-label">{st.label}</div>
                                        <div className="mockup-stat-val">{st.val}</div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              ) : (
                                <div>
                                  <div
                                    style={{
                                      fontFamily: 'var(--font-mono)',
                                      fontSize: '11px',
                                      color: 'var(--accent-cyan)',
                                      marginBottom: '12px'
                                    }}
                                  >
                                    // ARCHITECTURE DATA FLOW DIAGRAM
                                  </div>
                                  <div
                                    style={{
                                      display: 'grid',
                                      gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                                      gap: '10px'
                                    }}
                                  >
                                    {proj.diagramNodes.map((node, idx) => (
                                      <div
                                        key={idx}
                                        style={{
                                          background: '#121720',
                                          border: '1px solid #2a3342',
                                          borderRadius: '6px',
                                          padding: '12px'
                                        }}
                                      >
                                        <div
                                          style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '10px',
                                            color: 'var(--accent-amber)',
                                            marginBottom: '4px'
                                          }}
                                        >
                                          {node.step}
                                        </div>
                                        <div
                                          style={{
                                            fontSize: '13px',
                                            fontWeight: 600,
                                            color: '#f4f4f5',
                                            marginBottom: '3px'
                                          }}
                                        >
                                          {node.name}
                                        </div>
                                        <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                                          {node.detail}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>

                            <div className="tech-pills-row">
                              <div className="tech-list">
                                {proj.tech.map((t) => (
                                  <span key={t} className="tech-pill">
                                    {t}
                                  </span>
                                ))}
                              </div>

                              <button
                                className="btn-secondary"
                                style={{ padding: '5px 11px', fontSize: '11.5px' }}
                                onClick={() =>
                                  toggleProjectView(
                                    proj.id,
                                    mode === 'preview' ? 'diagram' : 'preview'
                                  )
                                }
                              >
                                <span>
                                  {mode === 'preview' ? 'Inspect Architecture' : 'Show UI Preview'}
                                </span>
                                <ArrowRight size={13} />
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* =========================================================
                    VIEW 3: experience.log (GIT GRAPH & IMPACT DIFF)
                   ========================================================= */}
                {activeFile === 'experience.log' && (
                  <div>
                    {/* <div className="code-comment">
                      // git log --graph --stat --decorate — Career History & Performance Impact
                    </div> */}

                    <div className="exp-header-bar">
                      <div>
                        <h2 style={{ fontSize: '21px', fontWeight: 700,color: 'var(--text-primary)' }}>
                          Engineering Experience Log
                        </h2>
                        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '3px' }}>
                          Chronological commit history of production systems shipped.
                        </p>
                      </div>

                      <button
                        className={`filter-pill ${showDiff ? 'active' : ''}`}
                        onClick={() => setShowDiff((prev) => !prev)}
                      >
                        {showDiff ? '✓ Impact Diff Visible' : '+ Show Impact Diff'}
                      </button>
                    </div>

                    <div className="git-timeline">
                      {experienceData.map((item) => (
                        <div key={item.hash} className="git-commit-entry">
                          <span className="git-node-dot" />

                          <div className="git-commit-meta">
                            <span className="commit-hash">commit {item.hash}</span>
                            <span className="branch-tag">({item.branch})</span>
                            <span style={{ color: 'var(--text-muted)' }}>Date: {item.period}</span>
                          </div>

                          <h3 className="exp-role-title">{item.role}</h3>
                          <div className="exp-company">{item.company}</div>

                          <ul className="exp-bullets">
                            {item.bullets.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>

                          {/* {showDiff && (
                            <div className="diff-box">
                              <div className="diff-removed">{item.diffBefore}</div>
                              <div className="diff-added">{item.diffAfter}</div>
                            </div>
                          )} */}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* =========================================================
                    VIEW 4: package.json (SKILLS & DEPENDENCIES)
                   ========================================================= */}
                {activeFile === 'package.json' && (
                  <div>
                    <div className="code-comment">
                      // package.json — Core Technical Dependencies & Production Tooling
                    </div>

                    <div className="json-container">
                      <div style={{ color: 'var(--text-secondary)' }}>{'{'}</div>
                      <div style={{ paddingLeft: '18px' }}>
                        <span className="code-fn">"name"</span>:{' '}
                        <span className="code-str">"fullstack-software-engineer"</span>,
                      </div>
                      <div style={{ paddingLeft: '18px', marginBottom: '12px' }}>
                        <span className="code-fn">"version"</span>:{' '}
                        <span className="code-str">"2026.12.0"</span>,
                      </div>

                      {/* Backend */}
                      <div style={{ paddingLeft: '18px', marginBottom: '14px' }}>
                        <span className="code-fn">"backendAndApis"</span>: {'{'}
                        {packageDeps.backendAndApis.map((dep) => (
                          <div key={dep.name} className="json-dep-row" style={{ paddingLeft: '20px' }}>
                            <div>
                              <span className="code-str">"{dep.name}"</span>:{' '}
                              <span className="code-num">"{dep.version}"</span>
                            </div>
                            <span className="json-note">// {dep.note}</span>
                          </div>
                        ))}
                        {'},'}
                      </div>

                      {/* Frontend */}
                      <div style={{ paddingLeft: '18px', marginBottom: '14px' }}>
                        <span className="code-fn">"frontendAndUi"</span>: {'{'}
                        {packageDeps.frontendAndUi.map((dep) => (
                          <div key={dep.name} className="json-dep-row" style={{ paddingLeft: '20px' }}>
                            <div>
                              <span className="code-str">"{dep.name}"</span>:{' '}
                              <span className="code-num">"{dep.version}"</span>
                            </div>
                            <span className="json-note">// {dep.note}</span>
                          </div>
                        ))}
                        {'},'}
                      </div>

                      {/* Database & Infra */}
                      <div style={{ paddingLeft: '18px' }}>
                        <span className="code-fn">"databaseAndDevOps"</span>: {'{'}
                        {packageDeps.databaseAndInfra.map((dep) => (
                          <div key={dep.name} className="json-dep-row" style={{ paddingLeft: '20px' }}>
                            <div>
                              <span className="code-str">"{dep.name}"</span>:{' '}
                              <span className="code-num">"{dep.version}"</span>
                            </div>
                            <span className="json-note">// {dep.note}</span>
                          </div>
                        ))}
                        {'}'}
                      </div>

                      <div style={{ color: 'var(--text-secondary)' }}>{'}'}</div>
                    </div>
                  </div>
                )}

                {/* =========================================================
                    VIEW 5: contact.ts (DIRECT CHANNELS & MESSAGE COMPOSER)
                   ========================================================= */}
                {activeFile === 'contact.ts' && (
                  <div>
                    <div className="code-comment">
                      // contact.ts — Direct Communication Endpoints & Quick Message Payload
                    </div>

                    <div className="contact-grid">
                      <div className="contact-card">
                        <h3 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '8px' }}>
                          Direct Endpoints
                        </h3>
                        <p
                          style={{
                            fontSize: '13px',
                            color: 'var(--text-secondary)',
                            lineHeight: 1.5,
                            marginBottom: '16px'
                          }}
                        >
                          Use the copy buttons or open a profile or phone link directly.
                        </p>

                        <div className="contact-field-item">
                          <div>
                            <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>EMAIL</div>
                            <a href={`mailto:${emailAddress}`} style={{ color: 'var(--accent-cyan)' }}>
                              {emailAddress}
                            </a>
                          </div>
                          <button
                            className="btn-secondary"
                            style={{ padding: '5px 9px' }}
                            onClick={() => copyToClipboard(emailAddress, 'Email copied')}
                          >
                            <Copy size={13} />
                          </button>
                        </div>

                        <div className="contact-field-item">
                          <div>
                            <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>LINKEDIN</div>
                            <a
                              href={linkedInUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: 'var(--accent-cyan)' }}
                            >
                              linkedin.com/in/ridowan-sajid
                            </a>
                          </div>
                          <button
                            className="btn-secondary"
                            style={{ padding: '5px 9px' }}
                            onClick={() => copyToClipboard(linkedInUrl, 'LinkedIn URL copied')}
                            aria-label="Copy LinkedIn URL"
                          >
                            <Copy size={13} />
                          </button>
                        </div>

                        <div className="contact-field-item">
                          <div>
                            <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>GITHUB</div>
                            <a
                              href={githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: 'var(--accent-cyan)' }}
                            >
                              github.com/Ridowan-sajid
                            </a>
                          </div>
                          <button
                            className="btn-secondary"
                            style={{ padding: '5px 9px' }}
                            onClick={() => copyToClipboard(githubUrl, 'GitHub URL copied')}
                            aria-label="Copy GitHub URL"
                          >
                            <Copy size={13} />
                          </button>
                        </div>

                        <div className="contact-field-item">
                          <div>
                            <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>PHONE</div>
                            <a href={`tel:${phoneNumber}`} style={{ color: 'var(--accent-cyan)' }}>
                              {phoneNumber}
                            </a>
                          </div>
                          <button
                            className="btn-secondary"
                            style={{ padding: '5px 9px' }}
                            onClick={() => copyToClipboard(phoneNumber, 'Phone number copied')}
                            aria-label="Copy phone number"
                          >
                            <Copy size={13} />
                          </button>
                        </div>

                        <div className="contact-field-item">
                          <div>
                            <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>TIMEZONE</div>
                            <div style={{ color: 'var(--accent-emerald)' }}>UTC+6 (Bangladesh)</div>
                          </div>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Active</span>
                        </div>
                      </div>

                      <div className="contact-card">
                        <h3 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '14px' }}>
                          Send JSON Message Payload
                        </h3>

                        <form onSubmit={handleContactSubmit}>
                          <div className="form-group">
                            <label className="form-label">senderName: string</label>
                            <input
                              type="text"
                              className="form-input"
                              placeholder="Jane Doe / Recruiter"
                              value={contactForm.name}
                              onChange={(e) =>
                                setContactForm({ ...contactForm, name: e.target.value })
                              }
                              required
                            />
                          </div>

                          <div className="form-group">
                            <label className="form-label">replyToEmail: string</label>
                            <input
                              type="email"
                              className="form-input"
                              placeholder="jane@company.com"
                              value={contactForm.email}
                              onChange={(e) =>
                                setContactForm({ ...contactForm, email: e.target.value })
                              }
                              required
                            />
                          </div>

                          <div className="form-group">
                            <label className="form-label">messageBody: string</label>
                            <textarea
                              rows={3}
                              className="form-textarea"
                              placeholder="Let's discuss a full-stack role or software project..."
                              value={contactForm.message}
                              onChange={(e) =>
                                setContactForm({ ...contactForm, message: e.target.value })
                              }
                              required
                            />
                          </div>

                          <button type="submit" className="btn-primary">
                            {contactSent ? (
                              <>
                                <CheckCircle2 size={15} />
                                <span>200 OK — Message Sent</span>
                              </>
                            ) : (
                              <>
                                <Send size={15} />
                                <span>POST /api/contact</span>
                              </>
                            )}
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                )}
    </div>
  );
}
