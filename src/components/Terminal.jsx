import { useState } from 'react';

const quickCommands = ['help', 'status', 'projects', 'skills', 'contact', 'ask', 'clear'];

export default function Terminal() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { type: 'system', content: 'Try: open contact, project rag, skill fastapi, help' },
  ]);

  const handleCommand = (cmd) => {
    if (cmd === 'clear') {
      setMessages([]);
      return;
    }
    setMessages((prev) => [...prev, { type: 'command', content: `$ ${cmd}` }]);
    setMessages((prev) => [...prev, { type: 'response', content: `Command not implemented: ${cmd}` }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input.trim());
    setInput('');
  };

  return (
    <div className="bg-slate-950/75 border-t border-white/5 flex flex-col relative shrink-0" style={{ height: 192 }}>
      <div className="absolute -top-1 left-0 right-0 h-2 cursor-ns-resize z-20 group">
        <div className="mx-auto mt-0.5 h-1 w-14 rounded-full transition-colors bg-white/10 group-hover:bg-indigo-400/70" />
      </div>
      <div className="h-8 bg-slate-950/40 border-b border-white/5 flex items-center px-4 justify-between select-none">
        <div className="flex gap-4 text-[10px] font-mono font-bold tracking-wider text-slate-500">
          <button className="pb-1 transition-colors text-slate-300 border-b border-indigo-500">TERMINAL SH</button>
        </div>
        <span className="text-[9px] text-slate-600 font-mono">diagnostics.sh</span>
      </div>
      <div className="flex-1 min-h-0 flex flex-col bg-[#05070e] font-mono text-[11px] relative">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_0_0,rgba(99,102,241,0.08),transparent_28%)]" />
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 relative z-10 select-text">
          <div className="mb-1.5 px-2.5 py-1.5 rounded-md bg-slate-950/60 border border-white/[0.05] flex items-center justify-between gap-3">
            <div className="min-w-0 flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <svg viewBox="0 0 640 512" height="11" width="11" fill="currentColor">
                  <path d="M257.981 272.971L63.638 467.314c-9.373 9.373-24.569 9.373-33.941 0L7.029 444.647c-9.357-9.357-9.375-24.522-.04-33.901L161.011 256 6.99 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L257.981 239.03c9.373 9.372 9.373 24.568 0 33.941zM640 456v-32c0-13.255-10.745-24-24-24H312c-13.255 0-24 10.745-24 24v32c0 13.255 10.745 24 24 24h304c13.255 0 24-10.745 24-24z"/>
                </svg>
              </div>
              <div className="min-w-0">
                <div className="text-[12px] font-bold text-slate-100 flex items-center gap-1.5 leading-4">
                  Port <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-slate-400 font-mono">terminal</span>
                </div>
                <div className="text-[9px] text-slate-500">guest@portfolio.dev</div>
              </div>
            </div>
            <div className="shrink-0 flex items-center gap-3 text-[9px] text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Online
              </span>
            </div>
          </div>

          {messages.map((msg, i) => (
            <div key={i} className={`px-2.5 text-[10px] ${msg.type === 'command' ? 'text-slate-300' : 'text-slate-500'}`}>
              {msg.content}
            </div>
          ))}

          <div className="px-2.5 pt-2 border-t border-white/[0.03] select-none flex flex-wrap items-center gap-1.5">
            <span className="text-slate-600 text-[10px] mr-1 flex items-center gap-1">
              <svg viewBox="0 0 512 512" height="9" width="9" fill="currentColor">
                <path d="M504 255.531c.253 136.64-111.18 248.372-247.82 248.468-59.015.042-113.223-20.53-155.822-54.911-11.077-8.94-11.905-25.541-1.839-35.607l11.267-11.267c8.609-8.609 22.353-9.551 31.891-1.984C173.062 425.135 212.781 440 256 440c101.705 0 184-82.311 184-184 0-101.705-82.311-184-184-184-48.814 0-93.149 18.969-126.068 49.932l50.754 50.754c10.08 10.08 2.941 27.314-11.313 27.314H24c-8.837 0-16-7.163-16-16V38.627c0-14.254 17.234-21.393 27.314-11.314l49.372 49.372C129.209 34.136 189.552 8 256 8c136.81 0 247.747 110.78 248 247.531z"/>
              </svg>
              Quick:
            </span>
            {quickCommands.map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommand(cmd)}
                className="px-2 py-0.5 rounded-md border border-white/5 bg-slate-950/40 text-slate-400 hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-300 active:scale-95 transition-all cursor-pointer font-bold text-[10px] flex items-center gap-1"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-1.5 px-3 py-1.5 border-t border-white/[0.03] bg-slate-950/30 relative z-10">
          <span className="text-slate-600 text-[10px] font-mono">guest@portfolio.dev:~$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Type "help", "ask <question>", or click quick buttons...'
            className="flex-1 bg-transparent border-none outline-none text-[10px] font-mono text-slate-200 placeholder:text-slate-600"
          />
        </form>
      </div>
    </div>
  );
}
