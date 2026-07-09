import { useState } from 'react';

export default function ApiClientPanel() {
  const [method, setMethod] = useState('POST');
  const [url] = useState('https://api.portfolio.dev/v1/contact/submit');

  return (
    <div className="bg-slate-950/45 border-r border-white/5 overflow-hidden flex flex-col font-mono text-[11px] leading-relaxed shrink-0 w-[320px]">
      <div className="px-4 py-3 border-b border-white/5 text-[10px] uppercase tracking-wider font-bold text-slate-500">API Client</div>
      <div className="px-3 py-2 border-b border-white/5">
        <div className="text-[9px] text-slate-600 font-bold uppercase tracking-wider mb-1">Collections</div>
        <button className="flex items-center gap-2 w-full text-left px-2 py-1.5 rounded bg-indigo-500/5 text-indigo-400 border border-indigo-500/20 text-[11px]">
          <svg viewBox="0 0 448 512" height="10" width="10" fill="currentColor">
            <path d="M207.029 381.476L12.686 187.132c-9.373-9.373-9.373-24.569 0-33.941l22.667-22.667c9.357-9.357 24.522-9.375 33.901-.04L224 284.505l154.745-154.021c9.379-9.335 24.544-9.317 33.901.04l22.667 22.667c9.373 9.373 9.373 24.569 0 33.941L240.971 381.476c-9.373 9.372-24.569 9.372-33.942 0z"/>
          </svg>
          Portfolio API
        </button>
        <button className="flex items-center gap-2 w-full text-left px-2 py-1.5 rounded text-slate-400 text-[11px] ml-3">POST /contact/submit</button>
        <button className="flex items-center gap-2 w-full text-left px-2 py-1.5 rounded text-slate-400 text-[11px] ml-3">GET /profile/details</button>
        <button className="flex items-center gap-2 w-full text-left px-2 py-1.5 rounded text-indigo-400 bg-indigo-500/5 border border-indigo-500/20 text-[11px] mt-1">Contact Me</button>
      </div>

      <div className="px-3 py-2 border-b border-white/5">
        <div className="flex items-center gap-2 mb-2">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="bg-slate-900 border border-white/10 rounded text-[10px] px-1.5 py-1 text-indigo-400 font-bold"
          >
            <option>POST</option>
            <option>GET</option>
            <option>PUT</option>
            <option>DELETE</option>
          </select>
          <input
            readOnly
            value={url}
            className="flex-1 bg-slate-900 border border-white/10 rounded text-[9px] px-2 py-1 text-slate-300 font-mono"
          />
          <button className="text-[9px] px-3 py-1 rounded bg-indigo-500 text-white font-bold hover:bg-indigo-400">
            Send
          </button>
        </div>
      </div>

      <div className="flex gap-2 px-3 pt-2 text-[9px]">
        <button className="text-indigo-400 border-b border-indigo-500 pb-1">Body</button>
        <button className="text-slate-500 pb-1">Headers (3)</button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-2">
        <div className="text-[9px] text-slate-600 mb-2">JSON</div>
        <pre className="text-[10px] text-slate-300 leading-relaxed">
{`{
  "sender": {
    "name": "Your name",
    "email": "email@company.com",
    "organization": "Company",
    "role": "Hiring Manager"
  },
  "inquiry": {
    "subject": "Job Opportunity",
    "message": "..."
  }
}`}
        </pre>
      </div>
    </div>
  );
}
