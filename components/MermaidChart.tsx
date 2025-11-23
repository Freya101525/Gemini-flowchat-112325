import React, { useEffect, useRef, useState } from 'react';
import { FlowerStyle } from '../types';

interface MermaidChartProps {
  code: string;
  flowerStyle: FlowerStyle;
  isDark: boolean;
}

const MermaidChart: React.FC<MermaidChartProps> = ({ code, flowerStyle, isDark }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState<string>('');
  
  // Inject the style class definition into the mermaid code
  const styledCode = `
    %%{init: {'theme': '${isDark ? 'dark' : 'base'}'}}%%
    ${code}
    ${flowerStyle.colors.mermaidTheme ? `
    classDef flowerStyle ${flowerStyle.colors.mermaidTheme};
    class A,B,C,D,E,F flowerStyle;
    ` : ''}
  `;

  useEffect(() => {
    const renderChart = async () => {
      if (containerRef.current && window.mermaid) {
        try {
          window.mermaid.initialize({
            startOnLoad: false,
            theme: isDark ? 'dark' : 'default',
            securityLevel: 'loose',
            fontFamily: 'Inter',
          });
          
          const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
          const { svg } = await window.mermaid.render(id, styledCode);
          setSvgContent(svg);
        } catch (error) {
          console.error('Mermaid rendering error:', error);
          setSvgContent('<div class="text-red-500 p-4">Error rendering flowchart. syntax error in source.</div>');
        }
      }
    };

    renderChart();
  }, [code, flowerStyle, isDark, styledCode]);

  return (
    <div 
      className={`w-full h-full flex items-center justify-center overflow-auto p-6 rounded-xl transition-colors duration-500 ${isDark ? 'bg-slate-800' : 'bg-white'}`}
      style={{
        border: `1px solid ${flowerStyle.colors.primary}30`
      }}
    >
      <div 
        ref={containerRef}
        dangerouslySetInnerHTML={{ __html: svgContent }}
        className="w-full"
      />
    </div>
  );
};

export default MermaidChart;