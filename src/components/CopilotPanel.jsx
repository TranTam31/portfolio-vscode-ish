export default function CopilotPanel() {
  return (
    <div className="bg-slate-950/45 border-r border-white/5 overflow-hidden flex flex-col font-mono text-[11px] leading-relaxed shrink-0 w-[280px]">
      <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-xs font-bold text-slate-200">AI Copilot</h3>
          <span className="text-[8px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Online</span>
        </div>
        <div className="flex gap-2">
          <button className="text-[9px] text-slate-500 hover:text-slate-300">Settings</button>
          <button className="text-[9px] text-slate-500 hover:text-slate-300">Clear Chat</button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
        <div className="bg-indigo-500/5 border border-indigo-500/10 rounded-lg p-3">
          <p className="text-xs text-slate-300 leading-relaxed">
            Xin chào, tôi là AI Assistant của portfolio.
          </p>
          <p className="text-xs text-slate-400 mt-2">Tôi có thể giúp bạn:</p>
          <ul className="mt-2 space-y-1">
            {[
              'Tóm tắt kinh nghiệm, dự án và năng lực kỹ thuật.',
              'Mở nhanh các phần liên quan trong portfolio.',
              'Cung cấp link CV, chứng chỉ hoặc repository.',
              'Chuẩn bị nội dung liên hệ.',
            ].map((item, i) => (
              <li key={i} className="text-[10px] text-slate-400 flex items-start gap-1.5">
                <span className="text-indigo-400 mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="text-[10px] text-slate-500 mt-2">Bạn muốn xem phần nào trước?</p>
        </div>
      </div>

      <div className="px-3 py-2 border-t border-white/5">
        <div className="flex items-center gap-2 bg-slate-900 rounded-lg px-3 py-2 border border-white/5">
          <input
            type="text"
            placeholder="Ask Copilot..."
            className="flex-1 bg-transparent border-none outline-none text-[11px] text-slate-200 placeholder:text-slate-600"
          />
          <button className="text-indigo-400 opacity-50" disabled>
            <svg viewBox="0 0 512 512" height="14" width="14" fill="currentColor">
              <path d="M476 3.2L12.5 270.6c-18.1 10.4-15.8 35.6 2.2 43.2L121 358.4l287.3-253.2c5.5-4.9 13.3 2.6 8.6 8.3L176 407v80.5c0 23.6 28.5 32.9 42.5 15.8L282 426l124.6 52.2c14.2 6 30.4-2.9 33-18.2l72-432C515 7.8 493.3-6.8 476 3.2z"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
