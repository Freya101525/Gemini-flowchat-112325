import { FlowerStyle, Translation, Agent } from './types';

export const TRANSLATIONS: Record<string, Translation> = {
  en: {
    title: "FlowGenius Traceability",
    uploadTitle: "Document Context",
    previewTitle: "Document Preview",
    generateBtn: "Quick Generate",
    agentsTitle: "Active Agents",
    flowerStyleTitle: "Visual Theme",
    followUpTitle: "Suggested Questions",
    settingsTitle: "Dashboard Settings",
    inputPlaceholder: "Paste your regulation text or upload a document...",
    sampleBtn: "Load Sample Data",
    thinking: "Analyzing...",
    completed: "Done",
    editorTitle: "Flowchart Editor (Mermaid)",
    tabDashboard: "Dashboard",
    tabAgentForge: "Agent Workshop",
    forgeTitle: "Multi-Agent Orchestration",
    apiKeyHeader: "API Credentials",
    apiKeyPlaceholder: "Enter API Key",
    agentRoster: "Agent Roster",
    promptSettings: "Orchestration & Context",
    executionLog: "Live Execution Stream",
    runSimulation: "Execute Swarm",
    applyFlowchart: "Apply to Dashboard",
    systemPromptLabel: "System Instruction",
    maxTokensLabel: "Max Tokens"
  },
  zh: {
    title: "FlowGenius 醫療器材追溯系統",
    uploadTitle: "文件脈絡",
    previewTitle: "文件預覽",
    generateBtn: "快速生成",
    agentsTitle: "活躍 Agent",
    flowerStyleTitle: "視覺風格 (花卉主題)",
    followUpTitle: "後續延伸問題",
    settingsTitle: "儀表板設定",
    inputPlaceholder: "請貼上法規文本或上傳文件...",
    sampleBtn: "載入範例資料",
    thinking: "分析中...",
    completed: "完成",
    editorTitle: "流程圖編輯器 (Mermaid)",
    tabDashboard: "儀表板",
    tabAgentForge: "Agent 工作坊",
    forgeTitle: "多重 Agent 協作平台",
    apiKeyHeader: "API 金鑰憑證",
    apiKeyPlaceholder: "輸入 API Key",
    agentRoster: "Agent 名單",
    promptSettings: "協作指令與脈絡",
    executionLog: "即時執行串流",
    runSimulation: "執行 Agent 群",
    applyFlowchart: "套用至儀表板",
    systemPromptLabel: "系統指令 (System Prompt)",
    maxTokensLabel: "最大 Token 數"
  }
};

export const SAMPLE_TEXT = `國際醫療器材來源流向管理現況研究：
(1) 蒐集美國、歐盟、澳洲、中國大陸、韓國、新加坡及國際醫療器材法規調合組織醫療器材來源流向暨單一識別之法規、執行情形及相關應用。
(2) 分析比較各國管理法規異同。
(3) 完成各國法規/指引摘要及我國相關指引參採建議。`;

export const FLOWER_STYLES: FlowerStyle[] = [
  {
    id: 'default',
    name: 'Default',
    colors: { primary: '#3b82f6', secondary: '#eff6ff', accent: '#1e40af', background: '#ffffff', text: '#0f172a', mermaidTheme: 'fill:#eff6ff,stroke:#3b82f6,stroke-width:2px' }
  },
  {
    id: 'sakura',
    name: 'Sakura',
    colors: { primary: '#f472b6', secondary: '#fdf2f8', accent: '#db2777', background: '#fff1f2', text: '#831843', mermaidTheme: 'fill:#fdf2f8,stroke:#f472b6,stroke-width:2px,color:#be185d' }
  },
  {
    id: 'sunflower',
    name: 'Sunflower',
    colors: { primary: '#eab308', secondary: '#fefce8', accent: '#a16207', background: '#fffbeb', text: '#451a03', mermaidTheme: 'fill:#fefce8,stroke:#eab308,stroke-width:2px,color:#713f12' }
  },
  {
    id: 'lavender',
    name: 'Lavender',
    colors: { primary: '#a78bfa', secondary: '#f5f3ff', accent: '#7c3aed', background: '#faf5ff', text: '#4c1d95', mermaidTheme: 'fill:#f5f3ff,stroke:#a78bfa,stroke-width:2px,color:#5b21b6' }
  },
  {
    id: 'rose',
    name: 'Rose',
    colors: { primary: '#f43f5e', secondary: '#fff1f2', accent: '#e11d48', background: '#ffe4e6', text: '#881337', mermaidTheme: 'fill:#fff1f2,stroke:#f43f5e,stroke-width:2px,color:#9f1239' }
  },
  {
    id: 'lotus',
    name: 'Lotus',
    colors: { primary: '#10b981', secondary: '#ecfdf5', accent: '#059669', background: '#f0fdf4', text: '#064e3b', mermaidTheme: 'fill:#ecfdf5,stroke:#10b981,stroke-width:2px,color:#065f46' }
  },
  {
    id: 'ocean',
    name: 'Hydrangea',
    colors: { primary: '#0ea5e9', secondary: '#f0f9ff', accent: '#0284c7', background: '#e0f2fe', text: '#0c4a6e', mermaidTheme: 'fill:#f0f9ff,stroke:#0ea5e9,stroke-width:2px,color:#075985' }
  },
  {
    id: 'tulip',
    name: 'Tulip',
    colors: { primary: '#f97316', secondary: '#fff7ed', accent: '#ea580c', background: '#ffedd5', text: '#7c2d12', mermaidTheme: 'fill:#fff7ed,stroke:#f97316,stroke-width:2px,color:#9a3412' }
  },
  {
    id: 'lily',
    name: 'Lily',
    colors: { primary: '#8b5cf6', secondary: '#f5f3ff', accent: '#6d28d9', background: '#ede9fe', text: '#4c1d95', mermaidTheme: 'fill:#f5f3ff,stroke:#8b5cf6,stroke-width:2px,color:#5b21b6' }
  },
  {
    id: 'peony',
    name: 'Peony',
    colors: { primary: '#ec4899', secondary: '#fdf2f8', accent: '#db2777', background: '#fce7f3', text: '#831843', mermaidTheme: 'fill:#fdf2f8,stroke:#ec4899,stroke-width:2px,color:#9d174d' }
  },
  {
    id: 'daffodil',
    name: 'Daffodil',
    colors: { primary: '#facc15', secondary: '#fefce8', accent: '#ca8a04', background: '#fef08a', text: '#854d0e', mermaidTheme: 'fill:#fefce8,stroke:#facc15,stroke-width:2px,color:#a16207' }
  },
  {
    id: 'iris',
    name: 'Iris',
    colors: { primary: '#6366f1', secondary: '#eef2ff', accent: '#4f46e5', background: '#e0e7ff', text: '#312e81', mermaidTheme: 'fill:#eef2ff,stroke:#6366f1,stroke-width:2px,color:#3730a3' }
  },
  {
    id: 'jasmine',
    name: 'Jasmine',
    colors: { primary: '#14b8a6', secondary: '#f0fdfa', accent: '#0d9488', background: '#ccfbf1', text: '#134e4a', mermaidTheme: 'fill:#f0fdfa,stroke:#14b8a6,stroke-width:2px,color:#115e59' }
  },
  {
    id: 'orchid',
    name: 'Orchid',
    colors: { primary: '#d946ef', secondary: '#fdf4ff', accent: '#c026d3', background: '#fae8ff', text: '#701a75', mermaidTheme: 'fill:#fdf4ff,stroke:#d946ef,stroke-width:2px,color:#86198f' }
  },
  {
    id: 'magnolia',
    name: 'Magnolia',
    colors: { primary: '#ec4899', secondary: '#fff1f2', accent: '#be123c', background: '#ffe4e6', text: '#881337', mermaidTheme: 'fill:#fff1f2,stroke:#ec4899,stroke-width:2px,color:#9f1239' }
  },
  {
    id: 'hibiscus',
    name: 'Hibiscus',
    colors: { primary: '#ef4444', secondary: '#fef2f2', accent: '#b91c1c', background: '#fee2e2', text: '#7f1d1d', mermaidTheme: 'fill:#fef2f2,stroke:#ef4444,stroke-width:2px,color:#991b1b' }
  },
  {
    id: 'camellia',
    name: 'Camellia',
    colors: { primary: '#f87171', secondary: '#fef2f2', accent: '#dc2626', background: '#fee2e2', text: '#991b1b', mermaidTheme: 'fill:#fef2f2,stroke:#f87171,stroke-width:2px,color:#7f1d1d' }
  },
  {
    id: 'wisteria',
    name: 'Wisteria',
    colors: { primary: '#a855f7', secondary: '#faf5ff', accent: '#7e22ce', background: '#f3e8ff', text: '#581c87', mermaidTheme: 'fill:#faf5ff,stroke:#a855f7,stroke-width:2px,color:#6b21a8' }
  },
  {
    id: 'poppy',
    name: 'Poppy',
    colors: { primary: '#f97316', secondary: '#fff7ed', accent: '#c2410c', background: '#ffedd5', text: '#7c2d12', mermaidTheme: 'fill:#fff7ed,stroke:#f97316,stroke-width:2px,color:#9a3412' }
  },
  {
    id: 'daisy',
    name: 'Daisy',
    colors: { primary: '#fbbf24', secondary: '#fffbeb', accent: '#b45309', background: '#fef3c7', text: '#78350f', mermaidTheme: 'fill:#fffbeb,stroke:#fbbf24,stroke-width:2px,color:#92400e' }
  }
];

export const INITIAL_AGENTS: Agent[] = [
  { id: '1', name: 'Regulator AI', role: 'Compliance Expert', model: 'gpt-4o', provider: 'openai', avatar: 'bg-blue-100 text-blue-600', status: 'idle', systemPrompt: '你是醫療器材法規領域的頂尖專家，特別擅長UDI與來源流向追蹤規範。' },
  { id: '2', name: 'Flow Architect', role: 'Diagram Designer', model: 'claude-3.5-sonnet', provider: 'anthropic', avatar: 'bg-purple-100 text-purple-600', status: 'idle', systemPrompt: 'You are an expert MermaidJS diagram designer. You can translate complex text into structured flowcharts.' },
  { id: '3', name: 'Grok Med', role: 'Global Analyst', model: 'grok-4', provider: 'xai', avatar: 'bg-gray-100 text-gray-800', status: 'idle', systemPrompt: 'Analyze global trends in medical device regulation with a focus on cross-border compliance.' },
  { id: '4', name: 'Gemini Vision', role: 'Visualizer', model: 'gemini-1.5-pro', provider: 'gemini', avatar: 'bg-green-100 text-green-600', status: 'idle', systemPrompt: 'Create detailed visual structures and summaries from the provided text.' }
];

export const FOLLOW_UP_QUESTIONS = [
  "1. 美國FDA的UDI系統與歐盟EUDAMED在資料流向上的最大差異是什麼？",
  "2. IMDRF的UDI指引對亞洲國家有約束力嗎？實際採用率如何？",
  "3. 台灣目前醫療器材來源流向管理規範與國際差距在哪？",
  "4. 韓國MFDS的UDI實施進度與強制時程為何？",
  "5. 新加坡HSA的GUDID資料提交要求與美國有何不同？",
  "6. 中國NMPA的UDI第二階段（2024-2026）涵蓋哪些風險等級器材？",
  "7. 澳洲TGA是否要求本地代理商負責UDI資料上傳？",
  "8. 目前各國UDI資料庫是否已相互串聯或有互通計畫？",
  "9. 台灣若要導入UDI，建議先從Class幾開始？",
  "10. 各國對植入式醫療器材的來源流向追蹤有何特殊要求？",
  "11. 歐盟MDR Annex VI的UDI-DI與PI結構與美國有何差異？",
  "12. 日本PMDA的UDI規範與IMDRF一致性程度？",
  "13. 目前國際上是否有成功的UDI區塊鏈應用案例？",
  "14. 台灣醫療器材商業同業公會對UDI的立場為何？",
  "15. 各國UDI資料庫的公開程度比較（公開/部分公開/不公開）？",
  "16. 未來GS1與HIBC兩大標準是否會統一？",
  "17. 低風險醫療器材（Class I）是否也有UDI強制要求？各國差異？",
  "18. UDI系統對醫療器材召回效率的實證提升數據？",
  "19. 台灣衛福部食藥署目前UDI試辦計畫進度如何？",
  "20. 若要向立法院提案修法導入UDI，建議優先參採哪一國模式？"
];

export const INITIAL_MERMAID = `flowchart TD
    subgraph 國際法規蒐集
        A[蒐集美國、歐盟、澳洲<br/>中國大陸、韓國、新加坡<br/>及IMDRF法規]
    end
    subgraph 分析比較
        B[分析各國管理法規異同]
    end
    subgraph 產出報告
        C[完成各國法規摘要<br/>及我國參採建議]
    end
    A --> B --> C
    click A href "#" "詳細法規"
    click C href "#" "參採建議"
`;

export const ADVANCED_MERMAID = `flowchart TD
    %% Advanced Medical Device Traceability
    classDef regulator fill:#f0f9ff,stroke:#0ea5e9,stroke-width:2px,color:#0369a1
    classDef industry fill:#fdf4ff,stroke:#d946ef,stroke-width:2px,color:#a21caf
    classDef database fill:#f0fdf4,stroke:#22c55e,stroke-width:2px,color:#15803d
    
    subgraph Regulatory_Framework [國際法規監管架構]
        direction TB
        US[🇺🇸 FDA UDI Rule]:::regulator
        EU[🇪🇺 MDR/IVDR]:::regulator
        CN[🇨🇳 NMPA UDI]:::regulator
        IMDRF[🌐 IMDRF Guidelines]:::regulator
    end

    subgraph Manufacturer_Process [製造商執行流程]
        M_Design[產品設計 & DI 分配]:::industry
        M_Prod[生產製造 & PI 標示]:::industry
        M_Label[標籤系統整合]:::industry
        M_Upload[資料上傳 GUDID/EUDAMED]:::industry
    end

    subgraph Data_Ecosystem [資料生態系]
        DB_Public[公開資料庫]:::database
        DB_Hospital[醫院與醫保系統]:::database
        DB_Patient[病患使用紀錄]:::database
    end

    US -->|參考| IMDRF
    EU -->|參考| IMDRF
    CN -->|參考| IMDRF
    
    US -->|規範| M_Design
    EU -->|規範| M_Design
    
    M_Design --> M_Prod
    M_Prod --> M_Label
    M_Label --> M_Upload
    
    M_Upload --> DB_Public
    DB_Public -.->|查詢| DB_Hospital
    DB_Hospital --> DB_Patient
    
    click US "https://www.fda.gov/medical-devices/device-advice-comprehensive-regulatory-assistance/unique-device-identification-system-udi-system" "FDA UDI"
`;
