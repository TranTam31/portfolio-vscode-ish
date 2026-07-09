import Terminal from './Terminal';

const fileIcons = {
  'README.md': { color: 'text-indigo-400' },
  'SKILLS.md': { color: 'text-teal-400' },
  'xgeni_backend.py': { color: 'text-green-400' },
  'neorag_retriever.py': { color: 'text-green-400' },
  'animal_controller.py': { color: 'text-green-400' },
};

export default function Editor({ children, openTabs, activeFile, onTabSelect, onTabClose }) {
  return (
    <div className="flex-1 flex flex-col min-w-0 bg-[#0d1117]/85 backdrop-blur-sm relative overflow-hidden">
      <div className="h-10 bg-slate-950/40 border-b border-white/5 flex items-center overflow-x-auto select-none shrink-0">
        {openTabs.map((tab) => {
          const isActive = tab === activeFile;
          const icon = fileIcons[tab] || { color: 'text-slate-400' };
          return (
            <button
              key={tab}
              onClick={() => onTabSelect(tab)}
              className={`h-full px-4 flex items-center gap-2 text-[11px] font-mono border-r border-white/5 transition-all relative shrink-0 ${
                isActive ? 'bg-[#0d1117]/70 text-slate-100 border-t-2 border-indigo-500' : 'text-slate-500 hover:text-slate-300 hover:bg-white/[0.02]'
              }`}
            >
              <svg viewBox="0 0 384 512" className={`${icon.color} text-xs`} height="1em" width="1em" fill="currentColor">
                <path d="M224 136V0H24C10.7 0 0 10.7 0 24v464c0 13.3 10.7 24 24 24h336c13.3 0 24-10.7 24-24V160H248c-13.2 0-24-10.8-24-24zm64 236c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12v8zm0-64c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12v8zm0-72v8c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12zm96-114.1v6.1H256V0h6.1c6.4 0 12.5 2.5 17 7l97.9 98c4.5 4.5 7 10.6 7 16.9z"/>
              </svg>
              <span>{tab}</span>
              <svg
                viewBox="0 0 352 512"
                className="ml-1 text-slate-600 hover:text-slate-300"
                height="9" width="9" fill="currentColor"
                onClick={(e) => onTabClose(tab, e)}
              >
                <path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"/>
              </svg>
            </button>
          );
        })}
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto p-4 md:p-6 font-mono select-text">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </div>

      <Terminal />
    </div>
  );
}
