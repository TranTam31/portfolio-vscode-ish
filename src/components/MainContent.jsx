export default function MainContent() {
  return (
    <div className="space-y-10 select-text pb-24 pt-4">
      {/* Hero */}
      <div className="font-sans space-y-10">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 mb-6 flex items-center gap-4">
            <span className="text-slate-600 font-mono font-normal select-none">#</span>
            Hi there, I'm a Developer 👋
          </h1>
          <div className="flex flex-col gap-3 font-mono text-[10px] sm:text-xs uppercase tracking-wider font-bold">
            <div className="flex flex-wrap gap-2.5">
              <span className="px-3 py-1.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
                Frontend Developer
              </span>
              <span className="px-3 py-1.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Backend Developer</span>
              <span className="px-3 py-1.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">2+ Years Exp</span>
              <span className="px-3 py-1.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20">Computer Science</span>
            </div>
          </div>
        </div>

        {/* Quote */}
        <blockquote className="border-l-4 border-indigo-500 bg-gradient-to-r from-indigo-500/10 to-transparent p-6 rounded-r-2xl text-slate-300 not-italic relative overflow-hidden">
          <p className="m-0 leading-relaxed text-base md:text-lg relative z-10 font-medium">
            I am a Full Stack Developer specializing in{' '}
            <strong className="text-indigo-300 font-bold">React Ecosystems</strong>,{' '}
            <strong className="text-cyan-300 font-bold">Modern Web Technologies</strong>, and{' '}
            <strong className="text-emerald-300 font-bold">Scalable Architecture</strong>.
            I build production-ready applications with focus on performance and user experience.
          </p>
        </blockquote>

        {/* Featured Projects */}
        <div>
          <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
                <span className="text-slate-600 font-mono font-normal select-none">##</span>
                🧩 Featured Projects
              </h2>
              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-500">
                A showcase of my best work and contributions.
              </p>
            </div>
            <button className="w-fit rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-indigo-300 transition-all hover:border-indigo-400/40 hover:bg-indigo-500/15 hover:text-white">
              Open Featured Work
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
            {/* Project 1 */}
            <ProjectCard
              icon={<LightningIcon />}
              color="#6366f1"
              tags={['Featured', 'AI']}
              title="AI Agent Platform"
              subtitle="Full Stack Developer"
              description="Built production-ready AI agent platform with real-time monitoring and multi-agent orchestration."
              tech={['React', 'Node.js', 'Python', 'WebSocket']}
              filename="agent_platform.py"
            />

            {/* Project 2 */}
            <ProjectCard
              icon={<BotIcon />}
              color="#10b981"
              tags={['Personal']}
              title="RAG Chatbot"
              subtitle="Personal Project"
              description="Zero-cost AI knowledge base answering thousands of users with automated, grounded responses."
              tech={['Next.js', 'LangChain', 'PgVector', 'OpenAI']}
              filename="rag_chatbot.py"
            />

            {/* Project 3 */}
            <ProjectCard
              icon={<GlobeIcon />}
              color="#f59e0b"
              tags={['Web App']}
              title="University Advisor"
              subtitle="Personal Project"
              description="Helped thousands of students choose the right university using data-driven admission projections."
              tech={['React', 'Node.js', 'Tailwind CSS']}
              filename="advisor_app.js"
            />
          </div>
        </div>

        {/* Tech Arsenal */}
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-3 mb-6">
            <span className="text-slate-600 font-mono font-normal select-none">##</span>
            ⚡ Technology Arsenal
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <TechCategory title="Frontend" items={['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux']} />
            <TechCategory title="Backend" items={['Node.js', 'Python', 'FastAPI', 'Express', 'GraphQL']} />
            <TechCategory title="Database" items={['PostgreSQL', 'MongoDB', 'Redis', 'Prisma']} />
            <TechCategory title="DevOps" items={['Docker', 'AWS', 'CI/CD', 'Linux', 'Nginx']} />
          </div>
        </div>

        {/* Action Center */}
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-3 mb-6">
            <span className="text-slate-600 font-mono font-normal select-none">##</span>
            📫 Action Center
          </h2>
          <div className="flex flex-wrap gap-4">
            <button className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-indigo-300 transition-all hover:border-indigo-400/40 hover:bg-indigo-500/15">
              Contact Form
            </button>
            <a href="#" className="rounded-lg border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-300 transition-all hover:border-white/20">
              LinkedIn
            </a>
            <a href="#" className="rounded-lg border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-300 transition-all hover:border-white/20">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ icon, tags, title, subtitle, description, tech, filename }) {
  return (
    <button className="group flex min-h-[176px] flex-col justify-between rounded-lg border p-4 text-left transition-all hover:-translate-y-0.5 border-white/5 bg-slate-950/40 hover:border-white/10 hover:bg-white/[0.03]">
      <div>
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-slate-950/60">
            {icon}
          </div>
          <div className="flex flex-col items-end gap-1">
            {tags.map((t) => (
              <span key={t} className={`rounded px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider ${t === 'Featured' ? 'border border-indigo-400/25 bg-indigo-400/10 text-indigo-300' : 'border border-white/10 bg-white/[0.03] text-slate-400'}`}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <h3 className="text-base font-black leading-tight text-white transition-colors group-hover:text-indigo-200">{title}</h3>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">{subtitle}</p>
        <p className="mt-3 text-xs leading-relaxed text-slate-400">{description}</p>
      </div>
      <div className="mt-4 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <span key={t} className="rounded border border-white/5 bg-slate-900/70 px-1.5 py-0.5 text-[9px] font-bold text-slate-400">{t}</span>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[9px] font-bold uppercase tracking-wider">
          <span className="text-slate-500">{filename}</span>
          <span className="flex items-center gap-1.5 text-indigo-300 group-hover:text-white">
            Inspect
            <svg viewBox="0 0 512 512" height="9" width="9" fill="currentColor">
              <path d="M432,320H400a16,16,0,0,0-16,16V448H64V128H208a16,16,0,0,0,16-16V80a16,16,0,0,0-16-16H48A48,48,0,0,0,0,112V464a48,48,0,0,0,48,48H400a48,48,0,0,0,48-48V336A16,16,0,0,0,432,320ZM488,0h-128c-21.37,0-32.05,25.91-17,41l35.73,35.73L135,320.37a24,24,0,0,0,0,34L157.67,377a24,24,0,0,0,34,0L435.28,133.32,471,169c15,15,41,4.5,41-17V24A24,24,0,0,0,488,0Z"/>
            </svg>
          </span>
        </div>
      </div>
    </button>
  );
}

function TechCategory({ title, items }) {
  return (
    <div>
      <h3 className="text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-3">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/5 text-[11px] text-slate-300 font-medium">{item}</span>
        ))}
      </div>
    </div>
  );
}

function LightningIcon() {
  return (
    <svg viewBox="0 0 320 512" height="17" width="17" fill="currentColor" style={{ color: '#6366f1' }}>
      <path d="M296 160H180.6l42.6-129.8C227.2 15 215.7 0 200 0H56C44 0 33.8 8.9 32.2 20.8l-32 240C-1.7 275.2 9.5 288 24 288h118.7L96.6 482.5c-3.6 15.2 8 29.5 23.3 29.5 8.4 0 16.4-4.4 20.8-12l176-304c9.3-15.9-2.2-36-20.7-36z"/>
    </svg>
  );
}

function BotIcon() {
  return (
    <svg viewBox="0 0 640 512" height="17" width="17" fill="currentColor" style={{ color: '#10b981' }}>
      <path d="M32,224H64V416H32A31.96166,31.96166,0,0,1,0,384V256A31.96166,31.96166,0,0,1,32,224Zm512-48V448a64.06328,64.06328,0,0,1-64,64H160a64.06328,64.06328,0,0,1-64-64V176a79.974,79.974,0,0,1,80-80H288V32a32,32,0,0,1,64,0V96H464A79.974,79.974,0,0,1,544,176ZM264,256a40,40,0,1,0-40,40A39.997,39.997,0,0,0,264,256Zm-8,128H192v32h64Zm96,0H288v32h64ZM456,256a40,40,0,1,0-40,40A39.997,39.997,0,0,0,456,256Zm-8,128H384v32h64ZM640,256V384a31.96166,31.96166,0,0,1-32,32H576V224h32A31.96166,31.96166,0,0,1,640,256Z"/>
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 496 512" height="17" width="17" fill="currentColor" style={{ color: '#f59e0b' }}>
      <path d="M336.5 160C322 70.7 287.8 8 248 8s-74 62.7-88.5 152h177zM152 256c0 22.2 1.2 43.5 3.3 64h185.4c2.1-20.5 3.3-41.8 3.3-64s-1.2-43.5-3.3-64H155.3c-2.1 20.5-3.3 41.8-3.3 64zm324.7-96c-28.6-67.9-86.5-120.4-158-141.6 24.4 33.8 41.2 84.7 50 141.6h108zM177.2 18.4C105.8 39.6 47.8 92.1 19.3 160h108c8.7-56.9 25.5-107.8 49.9-141.6zM487.4 192H372.7c2.1 21 3.3 42.5 3.3 64s-1.2 43-3.3 64h114.6c5.5-20.5 8.5-41.8 8.5-64s-3-43.5-8.5-64zM120 256c0-21.5 1.2-43 3.3-64H8.6C3.2 212.5 0 233.8 0 256s3.2 43.5 8.6 64h114.6c-2-21-3.2-42.5-3.2-64zm39.5 96c14.5 89.3 48.7 152 88.5 152s74-62.7 88.5-152h-177zm159.3 141.6c71.4-21.2 129.4-73.7 158-141.6h-108c-8.8 56.9-25.6 107.8-50 141.6zM19.3 352c28.6 67.9 86.5 120.4 158 141.6-24.4-33.8-41.2-84.7-50-141.6h-108z"/>
    </svg>
  );
}
