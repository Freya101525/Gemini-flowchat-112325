export type Language = 'en' | 'zh';
export type Theme = 'light' | 'dark';
export type Provider = 'openai' | 'anthropic' | 'gemini' | 'xai';

export interface FlowerStyle {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
    mermaidTheme: string; // CSS string for Mermaid
  };
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  model: string;
  provider: Provider;
  avatar: string;
  status: 'idle' | 'thinking' | 'completed' | 'error';
  systemPrompt?: string;
}

export interface AgentConfig {
  id: string;
  active: boolean;
  model: string;
  temperature: number;
}

export interface Translation {
  title: string;
  uploadTitle: string;
  previewTitle: string;
  generateBtn: string;
  agentsTitle: string;
  flowerStyleTitle: string;
  followUpTitle: string;
  settingsTitle: string;
  inputPlaceholder: string;
  sampleBtn: string;
  thinking: string;
  completed: string;
  editorTitle: string;
  // New Agent Forge Translations
  tabDashboard: string;
  tabAgentForge: string;
  forgeTitle: string;
  apiKeyHeader: string;
  apiKeyPlaceholder: string;
  agentRoster: string;
  promptSettings: string;
  executionLog: string;
  runSimulation: string;
  applyFlowchart: string;
  systemPromptLabel: string;
  maxTokensLabel: string;
}
