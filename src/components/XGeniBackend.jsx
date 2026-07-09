export default function XGeniBackend() {
  return (
    <div className="space-y-8 pb-24 pt-4">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-[9px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase tracking-wider">
          Deployment: Active / Production
        </span>
        <span className="text-[9px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-bold uppercase tracking-wider">
          Featured
        </span>
      </div>

      <div>
        <h1 className="text-3xl font-black text-white flex items-center gap-3">
          <span className="text-slate-600 font-mono font-normal select-none">#</span>
          AI Agent Platform
        </h1>
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mt-1">Full Stack Developer</p>
      </div>

      <div className="flex gap-2 border-b border-white/5 pb-2">
        <button className="text-[10px] px-3 py-1 rounded text-indigo-400 border-b-2 border-indigo-500 font-bold">Overview</button>
        <button className="text-[10px] px-3 py-1 rounded text-slate-500 hover:text-slate-300">Code Inspector</button>
      </div>

      <div>
        <h2 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
          <span className="text-indigo-400">##</span>
          Core Mission & Impact
        </h2>
        <p className="text-sm text-slate-400 leading-relaxed">
          Built production-ready AI Agent platform for enterprise automation with real-time monitoring and multi-agent orchestration capabilities.
        </p>
      </div>

      <div>
        <h2 className="text-sm font-bold text-slate-200 mb-4 flex items-center gap-2">
          <span className="text-indigo-400">##</span>
          Core Engineering Achievements
        </h2>
        <div className="space-y-3">
          {[
            { num: '01', title: 'Real-time Monitoring', desc: 'Implemented telemetry for real-time monitoring of agent execution, token usage, and tool calls' },
            { num: '02', title: 'Multi-agent Orchestration', desc: 'Orchestrated complex multi-agent workflows using modern AI SDKs with autonomous tool-use' },
            { num: '03', title: 'RAG Pipelines', desc: 'Developed RAG pipelines with hybrid search combining vector similarity and keyword matching' },
            { num: '04', title: 'Scalable Microservices', desc: 'Built scalable microservices with MongoDB, object storage, and containerization' },
          ].map((ach) => (
            <div key={ach.num} className="flex items-start gap-3 p-3 rounded-lg bg-slate-900/40 border border-white/5">
              <span className="text-indigo-400 font-bold text-xs w-6 shrink-0">{ach.num}</span>
              <div>
                <div className="text-xs font-bold text-slate-200">{ach.title}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{ach.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
          <span className="text-indigo-400">##</span>
          Technologies Applied
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {['React', 'Node.js', 'TypeScript', 'Python', 'Docker', 'PostgreSQL', 'Redis', 'WebSocket', 'OpenAI'].map((t) => (
            <span key={t} className="rounded border border-white/5 bg-slate-900/70 px-2 py-1 text-[10px] font-bold text-slate-400">{t}</span>
          ))}
        </div>
        <p className="text-[10px] text-slate-600 mt-3">Deployment: Active / Production</p>
      </div>
    </div>
  );
}
