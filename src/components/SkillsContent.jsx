const categories = [
  {
    title: 'AI & Machine Learning',
    items: ['OpenAI Agents', 'LangChain', 'PyTorch', 'Transformers', 'Scikit-Learn', 'Hugging Face'],
  },
  {
    title: 'Development Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++'],
  },
  {
    title: 'Backend & Databases',
    items: ['FastAPI', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Redis', 'MySQL'],
  },
  {
    title: 'Infrastructure & Tools',
    items: ['Docker', 'AWS', 'Git', 'Linux', 'Nginx', 'CI/CD'],
  },
  {
    title: 'Beyond the Code',
    items: ['System Design', 'Technical Writing', 'Mentoring', 'English'],
  },
];

export default function SkillsContent() {
  return (
    <div className="space-y-10 pb-24 pt-4">
      <div>
        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 mb-4 flex items-center gap-4">
          <span className="text-slate-600 font-mono font-normal select-none">#</span>
          Technical Stack & Expertise
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed max-w-3xl">
          A categorized presentation of technical capabilities, tools, and expertise.
        </p>
      </div>

      <div className="space-y-8">
        {categories.map((cat) => (
          <div key={cat.title}>
            <h2 className="text-lg font-bold text-slate-200 mb-4 flex items-center gap-3">
              <span className="text-indigo-400">##</span>
              {cat.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded-lg bg-slate-900/60 border border-white/5 text-xs text-slate-300 font-medium hover:border-indigo-500/30 hover:text-indigo-300 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
