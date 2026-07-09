import { useState } from 'react';
import CanvasBackground from './components/CanvasBackground';
import TitleBar from './components/TitleBar';
import ActivityBar from './components/ActivityBar';
import Sidebar from './components/Sidebar';
import HistoryPanel from './components/HistoryPanel';
import ApiClientPanel from './components/ApiClientPanel';
import CopilotPanel from './components/CopilotPanel';
import Editor from './components/Editor';
import MainContent from './components/MainContent';
import SkillsContent from './components/SkillsContent';
import XGeniBackend from './components/XGeniBackend';

const fileContents = {
  'README.md': MainContent,
  'SKILLS.md': SkillsContent,
  'xgeni_backend.py': XGeniBackend,
};

export default function App() {
  const [activeSidebar, setActiveSidebar] = useState('Files');
  const [openTabs, setOpenTabs] = useState(['README.md']);
  const [activeFile, setActiveFile] = useState('README.md');

  const handleFileSelect = (fileName) => {
    if (!openTabs.includes(fileName)) {
      setOpenTabs((prev) => [...prev, fileName]);
    }
    setActiveFile(fileName);
  };

  const handleTabClose = (fileName, e) => {
    e.stopPropagation();
    const newTabs = openTabs.filter((t) => t !== fileName);
    setOpenTabs(newTabs);
    if (activeFile === fileName && newTabs.length > 0) {
      setActiveFile(newTabs[newTabs.length - 1]);
    }
  };

  const renderSidebar = () => {
    switch (activeSidebar) {
      case 'Files':
        return <Sidebar activeFile={activeFile} onFileSelect={handleFileSelect} />;
      case 'History':
        return <HistoryPanel onFileSelect={handleFileSelect} />;
      case 'API / Contact':
        return <ApiClientPanel />;
      case 'Copilot':
        return <CopilotPanel />;
      default:
        return null;
    }
  };

  const ContentComponent = fileContents[activeFile] || MainContent;

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#030712] text-slate-300 font-sans flex flex-col select-none relative">
      <CanvasBackground />
      <TitleBar />

      <div className="flex-1 flex overflow-hidden relative z-10">
        <ActivityBar activeTab={activeSidebar} onTabChange={setActiveSidebar} />
        {renderSidebar()}
        <Editor
          openTabs={openTabs}
          activeFile={activeFile}
          onTabSelect={setActiveFile}
          onTabClose={handleTabClose}
        >
          <ContentComponent onFileSelect={handleFileSelect} />
        </Editor>
      </div>
    </div>
  );
}
