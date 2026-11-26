import React from 'react';
import katex from 'katex';

interface MathRendererProps {
  content: string;
  className?: string;
}

function renderLatex(tex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return tex;
  }
}

function renderInlineSegments(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Match $$...$$ first, then $...$, then **...**
  const tokenRegex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+?\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('$$') && token.endsWith('$$')) {
      const tex = token.slice(2, -2).trim();
      nodes.push(
        <span
          key={`${keyPrefix}-b-${idx++}`}
          className="block my-2 overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: renderLatex(tex, true) }}
        />
      );
    } else if (token.startsWith('$') && token.endsWith('$')) {
      const tex = token.slice(1, -1).trim();
      nodes.push(
        <span
          key={`${keyPrefix}-i-${idx++}`}
          className="inline-block align-baseline"
          dangerouslySetInnerHTML={{ __html: renderLatex(tex, false) }}
        />
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={`${keyPrefix}-s-${idx++}`} className="font-semibold text-stone-900">
          {renderInlineSegments(token.slice(2, -2), `${keyPrefix}-sb-${idx}`)}
        </strong>
      );
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export const MathRenderer: React.FC<MathRendererProps> = ({ content, className = '' }) => {
  if (!content) return null;

  // Split blocks separated by double newlines while keeping $$...$$ multi-line blocks intact
  const blocks: string[] = [];
  let buffer = '';
  let inDisplayMath = false;
  const lines = content.split('\n');

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const displayToggles = (line.match(/\$\$/g) || []).length;
    if (displayToggles % 2 === 1) {
      inDisplayMath = !inDisplayMath;
    }

    if (!inDisplayMath && line.trim() === '') {
      if (buffer.trim()) {
        blocks.push(buffer.trim());
        buffer = '';
      }
    } else {
      buffer += (buffer ? '\n' : '') + line;
    }
  }
  if (buffer.trim()) {
    blocks.push(buffer.trim());
  }

  return (
    <div className={`space-y-2.5 leading-relaxed text-stone-700 ${className}`}>
      {blocks.map((block, bIdx) => {
        const trimmed = block.trim();
        if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.indexOf('$$', 2) === trimmed.length - 2) {
          const tex = trimmed.slice(2, -2).trim();
          return (
            <div
              key={bIdx}
              className="my-3 py-1 overflow-x-auto text-center"
              dangerouslySetInnerHTML={{ __html: renderLatex(tex, true) }}
            />
          );
        }

        const blockLines = block.split('\n');
        const isBulletList = blockLines.every((l) => l.trim().startsWith('- ') || l.trim().startsWith('• '));
        if (isBulletList) {
          return (
            <ul key={bIdx} className="space-y-1.5 pl-5 list-disc marker:text-stone-400">
              {blockLines.map((l, lIdx) => (
                <li key={lIdx}>{renderInlineSegments(l.trim().slice(2), `${bIdx}-${lIdx}`)}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={bIdx} className="whitespace-pre-line">
            {renderInlineSegments(block, `p-${bIdx}`)}
          </p>
        );
      })}
    </div>
  );
};

export const InlineMath: React.FC<MathRendererProps> = ({ content, className = '' }) => {
  if (!content) return null;
  return <span className={className}>{renderInlineSegments(content, 'inline')}</span>;
};

