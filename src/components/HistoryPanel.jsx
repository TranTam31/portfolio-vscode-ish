const commits = [
  { tag: 'tag-future', date: 'Jun 2026', title: 'Grand Prize - Future Tech Competition 2026', org: 'FutureTech' },
  { tag: 'tag-hackathon', date: 'May 2026', title: '1st Place - Global Hackathon 2026', org: 'HackGlobal' },
  { tag: 'tag-cert', date: 'Feb 2026', title: 'Advanced ML Certification', org: 'NVIDIA DLI' },
  { tag: 'tag-ai', date: 'Nov 2025', title: 'AI Engineer (Intern) - AI Platform Team', org: 'TechCorp' },
  { tag: 'commit-1', date: 'Apr 2025', title: 'Backend Developer - Payment Systems', org: 'FinStartup' },
  { tag: 'tag-olp', date: 'Mar 2025', title: 'Third Prize - OLP 2025', org: 'University' },
  { tag: 'commit-2', date: 'Oct 2024', title: 'Member (Tech Dept.) - Programming Club', org: 'University Club' },
  { tag: 'commit-3', date: 'Sep 2023', title: 'Bachelor of Computer Science', org: 'University' },
];

export default function HistoryPanel({ onFileSelect }) {
  return (
    <div className="bg-slate-950/45 border-r border-white/5 overflow-hidden flex flex-col font-mono text-[11px] leading-relaxed shrink-0 w-[280px]">
      <div className="px-4 py-3 border-b border-white/5 text-[10px] uppercase tracking-wider font-bold text-slate-500 flex justify-between items-center">
        <span>Git Logs</span>
        <button className="text-[9px] px-2 py-1 rounded border border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/10">
          View Interactive Graph
        </button>
      </div>
      <div className="flex gap-1 px-3 pt-2">
        <button className="text-[9px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">All</button>
        <button className="text-[9px] px-2 py-0.5 rounded text-slate-500 hover:text-slate-300">main</button>
      </div>
      <div className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
        {commits.map((c) => (
          <button
            key={c.tag}
            onClick={() => onFileSelect('README.md')}
            className="w-full text-left px-2 py-1.5 rounded hover:bg-white/5 text-slate-400"
          >
            <div className="flex items-center gap-2 text-[9px] text-slate-500">
              <span className={`w-1.5 h-1.5 rounded-full ${c.tag.startsWith('tag') ? 'bg-amber-400' : 'bg-slate-500'}`} />
              {c.date}
            </div>
            <div className="text-[11px] text-slate-300 mt-0.5">{c.title}</div>
            <div className="text-[9px] text-slate-600">{c.org}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
