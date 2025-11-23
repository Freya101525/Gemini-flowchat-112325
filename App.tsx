import React, { useState, useEffect, useRef } from 'react';
import { Settings, Flower, Globe, Moon, Sun, Upload, Play, RefreshCw, FileText, CheckCircle2, ChevronRight, LayoutDashboard, Palette, BrainCircuit, Activity, Layers, Terminal, Key, Cpu, MessageSquare, Save } from 'lucide-react';
import { FLOWER_STYLES, TRANSLATIONS, INITIAL_AGENTS, FOLLOW_UP_QUESTIONS, SAMPLE_TEXT, INITIAL_MERMAID, ADVANCED_MERMAID } from './constants';
import { Language, Theme, FlowerStyle, Agent, AgentConfig, Provider } from './types';
import MermaidChart from './components/MermaidChart';

declare global {
  interface Window {
    mermaid: any;
  }
}

const App: React.FC = () => {
  // Global State
  const [lang, setLang] = useState<Language>('zh');
  const [theme, setTheme] = useState<Theme>('light');
  const [selectedStyle, setSelectedStyle] = useState<FlowerStyle>(FLOWER_STYLES[1]); // Default to Sakura
  
  // Dashboard State
  const [inputText, setInputText] = useState<string>('');
  const [mermaidCode, setMermaidCode] = useState<string>(INITIAL_MERMAID);
  
  // Agent Forge State
  const [activeTab, setActiveTab] = useState<'dashboard' | 'forge'>('dashboard');
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [agentConfigs, setAgentConfigs] = useState<Record<string, AgentConfig>>({
    '1': { id: '1', active: true, model: 'gpt-4o', temperature: 0.7 },
    '2': { id: '2', active: true, model: 'claude-3.5-sonnet', temperature: 0.7 },
    '3': { id: '3', active: false, model: 'grok-4', temperature: 0.9 },
    '4': { id: '4', active: true, model: 'gemini-1.5-pro', temperature: 0.5 },
  });
  const [apiKeys, setApiKeys] = useState<Record<string, string>>({
    openai: '',
    anthropic: '',
    xai: '',
    gemini: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [executionLog, setExecutionLog] = useState<string[]>([]);
  const logContainerRef = useRef<HTMLDivElement>(null);
  const [orchestrationPrompt, setOrchestrationPrompt] = useState<string>("請根據以上文件，產生更詳細、專業的醫療器材來源流向管理流程圖（使用Mermaid語法），並用繁體中文標註。");
  const [maxTokens, setMaxTokens] = useState<number>(4000);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark');
      document.body.style.backgroundColor = '#0f172a';
    } else {
      document.body.classList.remove('dark');
      document.body.style.backgroundColor = selectedStyle.colors.background;
    }
  }, [theme, selectedStyle]);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [executionLog]);

  // Check for Env Keys (Mocking the check for specific env vars being available)
  const getEnvKeyStatus = (provider: Provider) => {
    if (provider === 'gemini' && typeof process !== 'undefined' && process.env?.API_KEY) {
      return true;
    }
    return false;
  };

  const handleDashboardGenerate = () => {
    if (!inputText && !mermaidCode) return;
    setIsGenerating(true);
    setAgents(prev => prev.map(a => ({ ...a, status: 'thinking' })));

    // Simulate simple Dashboard generation
    setTimeout(() => {
      setAgents(prev => prev.map(a => ({ ...a, status: 'completed' })));
      setIsGenerating(false);
    }, 2000);
  };

  const handleForgeExecution = async () => {
    setIsGenerating(true);
    setExecutionLog([]);
    const activeAgentList = agents.filter(a => agentConfigs[a.id].active);
    
    if (activeAgentList.length === 0) {
      setExecutionLog(prev => [...prev, "❌ Error: No agents selected."]);
      setIsGenerating(false);
      return;
    }

    const log = (msg: string) => setExecutionLog(prev => [...prev, msg]);

    log(`[System]: Initializing swarm with ${activeAgentList.length} active agents...`);
    await new Promise(r => setTimeout(r, 800));

    for (const agent of activeAgentList) {
      log(`[${agent.name}]: Connecting to ${agent.provider.toUpperCase()} API...`);
      // Check API Key
      const envKey = getEnvKeyStatus(agent.provider);
      const userKey = apiKeys[agent.provider];
      
      if (!envKey && !userKey) {
        log(`[${agent.name}]: ⚠️ Warning: No API Key found for ${agent.provider}. Using simulation mode.`);
      } else if (envKey) {
         log(`[${agent.name}]: ✅ Authenticated via Environment Variable.`);
      } else {
         log(`[${agent.name}]: ✅ Authenticated via User Key.`);
      }
      
      await new Promise(r => setTimeout(r, 600));
      log(`[${agent.name}]: Analyzing context window (${inputText.length} chars)...`);
      await new Promise(r => setTimeout(r, 800 + Math.random() * 1000));
      log(`[${agent.name}]: Generating thoughts...`);
      await new Promise(r => setTimeout(r, 500));
    }

    log(`[System]: Aggregating multi-agent outputs...`);
    await new Promise(r => setTimeout(r, 1000));
    log(`[Flow Architect]: Constructing advanced Mermaid syntax...`);
    await new Promise(r => setTimeout(r, 800));
    
    log(`[System]: Process completed successfully.`);
    setMermaidCode(ADVANCED_MERMAID);
    setIsGenerating(false);
  };

  const loadSample = () => {
    setInputText(SAMPLE_TEXT);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
      
      {/* Sidebar / Navigation */}
      <nav className={`fixed top-0 left-0 h-full w-20 flex flex-col items-center py-8 z-50 border-r transition-all duration-300 ${theme === 'dark' ? 'bg-slate-900/80 border-slate-700 backdrop-blur-md' : 'bg-white/80 border-slate-200 backdrop-blur-md'}`}>
        <div className="mb-8 p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30">
          <BrainCircuit size={32} />
        </div>
        
        <div className="flex flex-col gap-6 w-full px-2 items-center">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`p-3 rounded-xl transition-all group relative flex justify-center ${activeTab === 'dashboard' ? 'bg-indigo-500 text-white shadow-lg' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500'}`}
            title={t.tabDashboard}
          >
            <LayoutDashboard size={24} />
          </button>

          <button 
            onClick={() => setActiveTab('forge')}
            className={`p-3 rounded-xl transition-all group relative flex justify-center ${activeTab === 'forge' ? 'bg-indigo-500 text-white shadow-lg' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500'}`}
            title={t.tabAgentForge}
          >
            <Layers size={24} />
          </button>

          <div className="w-12 h-px bg-slate-200 dark:bg-slate-700 my-2" />

          <button 
            onClick={() => setLang(l => l === 'en' ? 'zh' : 'en')}
            className="p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group relative flex justify-center"
          >
            <Globe size={24} className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'} />
            <span className="absolute left-16 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
              {lang === 'en' ? '中文' : 'English'}
            </span>
          </button>

          <button 
            onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
            className="p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group relative flex justify-center"
          >
            {theme === 'light' ? 
              <Moon size={24} className="text-slate-600" /> : 
              <Sun size={24} className="text-slate-400" />
            }
          </button>

          <div className="w-12 h-px bg-slate-200 dark:bg-slate-700 my-2" />
          
          <div className="flex flex-col gap-3 items-center">
            {FLOWER_STYLES.slice(0, 5).map((style) => (
              <button
                key={style.id}
                onClick={() => setSelectedStyle(style)}
                className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${selectedStyle.id === style.id ? 'border-slate-900 scale-110 dark:border-white' : 'border-transparent'}`}
                style={{ backgroundColor: style.colors.primary }}
                title={style.name}
              />
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pl-20 min-h-screen">
        
        {/* Render Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <>
            <header className="px-8 py-6 flex justify-between items-center sticky top-0 z-40 backdrop-blur-sm bg-opacity-80">
              <div>
                <h1 className={`text-3xl font-bold tracking-tight mb-1 bg-clip-text text-transparent bg-gradient-to-r ${theme === 'dark' ? 'from-white to-slate-400' : 'from-slate-900 to-slate-600'}`}>
                  {t.title}
                </h1>
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1"><LayoutDashboard size={14}/> Dashboard v2.0</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Flower size={14} style={{color: selectedStyle.colors.primary}}/> {selectedStyle.name}</span>
                </div>
              </div>
              
              <button 
                onClick={handleDashboardGenerate}
                disabled={isGenerating}
                className={`
                  flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed
                  ${isGenerating ? 'bg-slate-500' : 'bg-gradient-to-r from-indigo-500 to-purple-600'}
                `}
              >
                {isGenerating ? (
                  <RefreshCw className="animate-spin" size={20} />
                ) : (
                  <Play size={20} fill="currentColor" />
                )}
                {t.generateBtn}
              </button>
            </header>

            <div className="p-8 grid grid-cols-12 gap-8 animate-in fade-in duration-500">
              {/* Left Column: Input & Settings (4 cols) */}
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
                
                {/* Input Card */}
                <div className={`p-6 rounded-3xl shadow-sm border transition-all duration-300 ${theme === 'dark' ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-100'}`}>
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                      <FileText className="text-indigo-500" size={20} />
                      {t.uploadTitle}
                    </h2>
                    <button 
                      onClick={loadSample} 
                      className="text-xs font-medium text-indigo-500 hover:text-indigo-600 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30"
                    >
                      {t.sampleBtn}
                    </button>
                  </div>
                  
                  <div 
                    className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors mb-4 cursor-pointer hover:border-indigo-400 ${theme === 'dark' ? 'border-slate-600 bg-slate-900/50' : 'border-slate-200 bg-slate-50'}`}
                  >
                    <Upload className="mx-auto mb-2 text-slate-400" size={24} />
                    <p className="text-sm text-slate-500">{t.inputPlaceholder}</p>
                  </div>

                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={t.inputPlaceholder}
                    className={`w-full h-40 p-4 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${theme === 'dark' ? 'bg-slate-900 border border-slate-700 text-white placeholder-slate-600' : 'bg-slate-50 border-transparent text-slate-900 placeholder-slate-400'}`}
                  />
                </div>

                {/* Agent Status Card */}
                <div className={`p-6 rounded-3xl shadow-sm border ${theme === 'dark' ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-100'}`}>
                  <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
                    <Activity className="text-pink-500" size={20} />
                    {t.agentsTitle}
                  </h2>
                  <div className="space-y-4">
                    {agents.map((agent) => (
                      <div key={agent.id} className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold ${agent.avatar}`}>
                          {agent.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-medium text-sm">{agent.name}</span>
                            <span className="text-xs opacity-70">{agent.model}</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                            {agent.status === 'thinking' && (
                              <div className="h-full bg-indigo-500 animate-loading-bar" />
                            )}
                            {agent.status === 'completed' && (
                              <div className="h-full bg-green-500 w-full" />
                            )}
                          </div>
                        </div>
                        {agent.status === 'completed' && <CheckCircle2 size={16} className="text-green-500" />}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Styles Grid */}
                <div className={`p-6 rounded-3xl shadow-sm border ${theme === 'dark' ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-slate-100'}`}>
                  <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
                    <Palette className="text-orange-500" size={20} />
                    {t.flowerStyleTitle}
                  </h2>
                  <div className="grid grid-cols-5 gap-3">
                    {FLOWER_STYLES.map((style) => (
                      <button
                        key={style.id}
                        onClick={() => setSelectedStyle(style)}
                        title={style.name}
                        className={`
                          aspect-square rounded-xl flex items-center justify-center transition-all hover:scale-105 relative overflow-hidden group
                          ${selectedStyle.id === style.id ? 'ring-2 ring-offset-2 ring-indigo-500 dark:ring-offset-slate-900' : ''}
                        `}
                        style={{ background: style.colors.secondary }}
                      >
                         <div className="w-4 h-4 rounded-full" style={{ background: style.colors.primary }}></div>
                         {selectedStyle.id === style.id && (
                           <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                             <CheckCircle2 size={14} className="text-slate-900" />
                           </div>
                         )}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column: Visualization & Output (8 cols) */}
              <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
                
                {/* Mermaid Output */}
                <div className={`flex-1 min-h-[500px] p-1 rounded-3xl shadow-lg border relative overflow-hidden ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                  <div className="absolute top-4 right-4 z-10 flex gap-2">
                     <span className={`px-3 py-1 rounded-full text-xs font-medium border ${theme === 'dark' ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-white border-slate-200 text-slate-600'}`}>
                        Mermaid JS
                     </span>
                  </div>
                  <MermaidChart 
                    code={mermaidCode} 
                    flowerStyle={selectedStyle} 
                    isDark={theme === 'dark'}
                  />
                </div>

                {/* Mermaid Editor */}
                <div className={`rounded-3xl shadow-sm border overflow-hidden ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <div className={`px-6 py-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-slate-100'}`}>
                        <h3 className="font-semibold">{t.editorTitle}</h3>
                    </div>
                    <textarea 
                        value={mermaidCode}
                        onChange={(e) => setMermaidCode(e.target.value)}
                        className={`w-full h-48 p-6 font-mono text-sm focus:outline-none resize-none ${theme === 'dark' ? 'bg-slate-900 text-green-400' : 'bg-slate-50 text-slate-700'}`}
                    />
                </div>

                {/* Follow Up Questions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {FOLLOW_UP_QUESTIONS.slice(0, 4).map((q, i) => (
                    <div 
                      key={i} 
                      className={`p-4 rounded-2xl border transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer flex justify-between items-start group ${theme === 'dark' ? 'bg-slate-800 border-slate-700 hover:border-indigo-500' : 'bg-white border-slate-200 hover:border-indigo-300'}`}
                    >
                      <p className="text-sm font-medium pr-4 line-clamp-2">{q}</p>
                      <ChevronRight size={16} className="text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </>
        )}

        {/* Render Agent Forge Tab */}
        {activeTab === 'forge' && (
          <>
            <header className="px-8 py-6 flex justify-between items-center sticky top-0 z-40 backdrop-blur-sm bg-opacity-80">
              <div>
                <h1 className={`text-3xl font-bold tracking-tight mb-1 bg-clip-text text-transparent bg-gradient-to-r ${theme === 'dark' ? 'from-indigo-300 to-purple-300' : 'from-indigo-600 to-purple-600'}`}>
                  {t.forgeTitle}
                </h1>
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1"><Layers size={14}/> Orchestration Mode</span>
                  <span>•</span>
                  <span>{agents.filter(a => agentConfigs[a.id].active).length} Agents Active</span>
                </div>
              </div>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => {
                    setActiveTab('dashboard');
                    setMermaidCode(ADVANCED_MERMAID); // Apply result
                  }}
                  className={`
                    flex items-center gap-2 px-5 py-3 rounded-full font-semibold border transition-all
                    ${theme === 'dark' ? 'border-slate-600 text-slate-300 hover:bg-slate-800' : 'border-slate-300 text-slate-600 hover:bg-slate-50'}
                  `}
                >
                  <CheckCircle2 size={18} />
                  {t.applyFlowchart}
                </button>
                <button 
                  onClick={handleForgeExecution}
                  disabled={isGenerating}
                  className={`
                    flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white shadow-lg shadow-purple-500/30 transition-all hover:scale-105 active:scale-95 disabled:opacity-50
                    ${isGenerating ? 'bg-slate-500' : 'bg-gradient-to-r from-purple-600 to-pink-600'}
                  `}
                >
                  {isGenerating ? <RefreshCw className="animate-spin" size={20} /> : <Terminal size={20} />}
                  {t.runSimulation}
                </button>
              </div>
            </header>

            <div className="p-8 grid grid-cols-12 gap-6 h-[calc(100vh-100px)] animate-in slide-in-from-bottom-4 duration-500">
              
              {/* Column 1: Configuration & API Keys */}
              <div className="col-span-12 lg:col-span-3 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
                
                {/* API Keys Section */}
                <div className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                  <h3 className="font-semibold flex items-center gap-2 mb-4 text-sm uppercase tracking-wider opacity-70">
                    <Key size={16} /> {t.apiKeyHeader}
                  </h3>
                  <div className="space-y-3">
                    {['openai', 'anthropic', 'xai', 'gemini'].map((provider) => {
                       const isEnv = getEnvKeyStatus(provider as Provider);
                       return (
                        <div key={provider} className="flex flex-col gap-1">
                          <label className="text-xs font-medium uppercase text-slate-500">{provider}</label>
                          <div className="relative">
                            <input 
                              type="password"
                              disabled={isEnv}
                              value={isEnv ? '****************' : apiKeys[provider]}
                              onChange={(e) => setApiKeys(prev => ({...prev, [provider]: e.target.value}))}
                              placeholder={isEnv ? 'Managed by System' : t.apiKeyPlaceholder}
                              className={`w-full px-3 py-2 rounded-lg text-sm border focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all ${theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'} ${isEnv ? 'opacity-50 cursor-not-allowed bg-green-500/10 border-green-500/30' : ''}`}
                            />
                            {isEnv && <div className="absolute right-3 top-2.5 text-green-500"><CheckCircle2 size={14}/></div>}
                          </div>
                        </div>
                       );
                    })}
                  </div>
                </div>

                {/* Agent Roster */}
                <div className={`p-5 rounded-2xl border flex-1 ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                  <h3 className="font-semibold flex items-center gap-2 mb-4 text-sm uppercase tracking-wider opacity-70">
                    <Cpu size={16} /> {t.agentRoster}
                  </h3>
                  <div className="space-y-4">
                    {agents.map(agent => (
                      <div key={agent.id} className={`p-3 rounded-xl border transition-all ${agentConfigs[agent.id].active ? (theme === 'dark' ? 'bg-slate-700/50 border-purple-500/50' : 'bg-purple-50 border-purple-200') : (theme === 'dark' ? 'bg-slate-900 border-slate-700 opacity-60' : 'bg-slate-50 border-slate-100 opacity-60')}`}>
                        <div className="flex items-center gap-3 mb-2">
                           <input 
                              type="checkbox" 
                              checked={agentConfigs[agent.id].active}
                              onChange={(e) => setAgentConfigs(prev => ({...prev, [agent.id]: {...prev[agent.id], active: e.target.checked}}))}
                              className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500"
                           />
                           <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${agent.avatar}`}>
                              {agent.name.charAt(0)}
                           </div>
                           <span className="font-medium text-sm flex-1">{agent.name}</span>
                        </div>
                        {agentConfigs[agent.id].active && (
                          <div className="pl-7 space-y-2">
                            <select 
                              value={agentConfigs[agent.id].model}
                              onChange={(e) => setAgentConfigs(prev => ({...prev, [agent.id]: {...prev[agent.id], model: e.target.value}}))}
                              className={`w-full text-xs p-1.5 rounded border ${theme === 'dark' ? 'bg-slate-900 border-slate-600' : 'bg-white border-slate-200'}`}
                            >
                               <option>{agent.model}</option>
                               <option value="gpt-4-turbo">gpt-4-turbo</option>
                               <option value="claude-3-opus">claude-3-opus</option>
                            </select>
                            <input 
                              type="range" 
                              min="0" max="1" step="0.1" 
                              value={agentConfigs[agent.id].temperature}
                              onChange={(e) => setAgentConfigs(prev => ({...prev, [agent.id]: {...prev[agent.id], temperature: parseFloat(e.target.value)}}))}
                              className="w-full accent-purple-500 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer" 
                              title={`Temperature: ${agentConfigs[agent.id].temperature}`}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Column 2: Prompt & Context */}
              <div className="col-span-12 lg:col-span-5 flex flex-col gap-6 h-full">
                 <div className={`flex-1 p-6 rounded-2xl border flex flex-col gap-4 ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                    <h3 className="font-semibold flex items-center gap-2 text-sm uppercase tracking-wider opacity-70">
                      <MessageSquare size={16} /> {t.promptSettings}
                    </h3>
                    
                    <div className="flex-1 flex flex-col gap-2">
                      <label className="text-xs font-medium opacity-60">Source Context (from Dashboard)</label>
                      <div className={`flex-1 p-3 rounded-lg border overflow-y-auto text-xs font-mono leading-relaxed ${theme === 'dark' ? 'bg-slate-900 border-slate-700 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
                        {inputText || "(No content loaded)"}
                      </div>
                    </div>

                    <div className="h-1/3 flex flex-col gap-2">
                      <label className="text-xs font-medium opacity-60">{t.systemPromptLabel}</label>
                      <textarea 
                        value={orchestrationPrompt}
                        onChange={(e) => setOrchestrationPrompt(e.target.value)}
                        className={`w-full h-full p-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none ${theme === 'dark' ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'}`}
                      />
                    </div>

                    <div className="flex items-center gap-4">
                       <label className="text-xs font-medium opacity-60 w-20">{t.maxTokensLabel}</label>
                       <input 
                          type="range" 
                          min="1000" max="8000" step="100" 
                          value={maxTokens}
                          onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                          className="flex-1 accent-purple-500"
                       />
                       <span className="text-xs font-mono w-10">{maxTokens}</span>
                    </div>
                 </div>
              </div>

              {/* Column 3: Live Execution Log */}
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 h-full">
                <div className={`flex-1 p-0 rounded-2xl border overflow-hidden flex flex-col ${theme === 'dark' ? 'bg-[#0c0c0c] border-slate-700' : 'bg-[#1e1e1e] border-slate-300'}`}>
                  <div className="px-4 py-2 bg-slate-800 border-b border-slate-700 flex items-center justify-between">
                     <span className="text-xs text-slate-400 font-mono flex items-center gap-2"><Terminal size={12}/> {t.executionLog}</span>
                     <div className="flex gap-1.5">
                       <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                       <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                       <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                     </div>
                  </div>
                  <div 
                    ref={logContainerRef}
                    className="flex-1 p-4 font-mono text-xs overflow-y-auto space-y-2 text-green-400 custom-scrollbar"
                  >
                    {executionLog.length === 0 && (
                      <span className="opacity-50 text-slate-500">Waiting for execution command...</span>
                    )}
                    {executionLog.map((log, i) => (
                      <div key={i} className="break-words animate-in fade-in duration-300">
                        <span className="opacity-50 mr-2">[{new Date().toLocaleTimeString()}]</span>
                        {log}
                      </div>
                    ))}
                    {isGenerating && (
                      <div className="animate-pulse">_</div>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </>
        )}
      </main>

      <style>{`
        @keyframes loading-bar {
          0% { width: 0%; margin-left: 0; }
          50% { width: 50%; }
          100% { width: 100%; margin-left: 100%; }
        }
        .animate-loading-bar {
          animation: loading-bar 1.5s infinite linear;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(156, 163, 175, 0.5);
          border-radius: 3px;
        }
      `}</style>
    </div>
  );
};

export default App;
