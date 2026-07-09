import { useState } from 'react';

const folderIcon = 'M384 320H256c-17.67 0-32 14.33-32 32v128c0 17.67 14.33 32 32 32h128c17.67 0 32-14.33 32-32V352c0-17.67-14.33-32-32-32zM256 0C238.3 0 224 14.33 224 32v128c0 17.67 14.33 32 32 32h128c17.67 0 32-14.33 32-32V32c0-17.67-14.33-32-32-32H256zm-64 256H64c-17.67 0-32 14.33-32 32v128c0 17.67 14.33 32 32 32h128c17.67 0 32-14.33 32-32V288c0-17.67-14.33-32-32-32z';
const fileIcon = 'M224 136V0H24C10.7 0 0 10.7 0 24v464c0 13.3 10.7 24 24 24h336c13.3 0 24-10.7 24-24V160H248c-13.2 0-24-10.8-24-24zm64 236c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12v8zm0-64c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12v8zm0-72v8c0 6.6-5.4 12-12 12H108c-6.6 0-12-5.4-12-12v-8c0-6.6 5.4-12 12-12h168c6.6 0 12 5.4 12 12zm96-114.1v6.1H256V0h6.1c6.4 0 12.5 2.5 17 7l97.9 98c4.5 4.5 7 10.6 7 16.9z';

const folders = [
  {
    name: 'halobiron-workspace',
    expanded: true,
    color: 'text-slate-400',
    children: [
      { name: 'README.md', color: 'text-indigo-400' },
      { name: 'SKILLS.md', color: 'text-teal-400' },
      {
        name: 'projects/', color: 'text-amber-400', expanded: true,
        children: [],
      },
      {
        name: 'ai/', color: 'text-pink-400', expanded: true,
        children: [
          { name: 'xgeni_backend.py', color: 'text-green-400' },
          { name: 'neorag_retriever.py', color: 'text-green-400' },
          { name: 'animal_controller.py', color: 'text-green-400' },
        ],
      },
      {
        name: 'web/', color: 'text-blue-400', expanded: true,
        children: [
          { name: 'chontruong_predictor.js', color: 'text-yellow-400' },
          { name: 'orderSchema.js', color: 'text-yellow-400' },
        ],
      },
      {
        name: 'tools/', color: 'text-purple-400', expanded: true,
        children: [
          { name: 'exportToPptx.js', color: 'text-yellow-400' },
          { name: 'ProMonitorService.java', color: 'text-orange-400' },
          { name: 'contest_downloader.py', color: 'text-green-400' },
        ],
      },
    ],
  },
];

function FileTreeItem({ item, depth, activeFile, onFileSelect }) {
  const isFolder = item.children;
  const [expanded, setExpanded] = useState(item.expanded !== false);
  const isActive = item.name === activeFile;

  if (isFolder) {
    return (
      <div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 w-full text-left px-2 py-0.5 rounded hover:bg-white/5 text-slate-400"
        >
          <svg viewBox="0 0 448 512" height="7" width="7" fill="currentColor" className={`transition-transform ${expanded ? 'rotate-0' : '-rotate-90'}`}>
            <path d="M207.029 381.476L12.686 187.132c-9.373-9.373-9.373-24.569 0-33.941l22.667-22.667c9.357-9.357 24.522-9.375 33.901-.04L224 284.505l154.745-154.021c9.379-9.335 24.544-9.317 33.901.04l22.667 22.667c9.373 9.373 9.373 24.569 0 33.941L240.971 381.476c-9.373 9.372-24.569 9.372-33.942 0z"/>
          </svg>
          <svg viewBox="0 0 384 512" height="12" width="12" fill="currentColor" className={item.color}>
            <path d={folderIcon}/>
          </svg>
          <span className="truncate">{item.name}</span>
        </button>
        {expanded && item.children && (
          <div className="pl-3 space-y-1">
            {item.children.map((child) => (
              <FileTreeItem
                key={child.name}
                item={child}
                depth={depth + 1}
                activeFile={activeFile}
                onFileSelect={onFileSelect}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <button
      onClick={() => onFileSelect(item.name)}
      className={`flex items-center gap-2 w-full text-left px-2 py-1 rounded hover:bg-white/5 ${
        isActive ? 'bg-white/5 text-white border-l border-indigo-500' : 'text-slate-400'
      }`}
    >
      <svg viewBox="0 0 384 512" className={item.color} height="12" width="12" fill="currentColor">
        <path d={fileIcon}/>
      </svg>
      <span>{item.name}</span>
    </button>
  );
}

export default function Sidebar({ activeFile, onFileSelect }) {
  return (
    <div className="bg-slate-950/45 border-r border-white/5 overflow-hidden flex flex-col font-mono text-[11px] leading-relaxed shrink-0" style={{ width: 230 }}>
      <div className="px-4 py-3 border-b border-white/5 text-[10px] uppercase tracking-wider font-bold text-slate-500 flex justify-between items-center">
        <span>Explorer</span>
        <svg viewBox="0 0 352 512" className="cursor-pointer hover:text-slate-300" height="10" width="10" fill="currentColor">
          <path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"/>
        </svg>
      </div>
      <div className="flex-1 overflow-y-auto py-3 px-2">
        {folders.map((folder) => (
          <FileTreeItem
            key={folder.name}
            item={folder}
            depth={0}
            activeFile={activeFile}
            onFileSelect={onFileSelect}
          />
        ))}
      </div>
    </div>
  );
}
