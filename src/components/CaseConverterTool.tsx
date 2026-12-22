import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, RotateCcw, Trash2 } from 'lucide-react';
import {
  CASE_FORMATS,
  type CaseFormatId,
  computeTextStats,
  convertCase,
} from '../lib/caseConverters';

interface CaseConverterToolProps {
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
}

const SAMPLE_TEXT =
  "the quick brown fox jumps over the lazy dog! this free tool turns messy drafts, caps-lock accidents, or raw headings into clean formats — ready for headlines, code variables, and URL slugs.";

export function CaseConverterTool({ textareaRef }: CaseConverterToolProps) {
  const [text, setText] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [activeFormat, setActiveFormat] = useState<CaseFormatId | null>(null);
  const [copied, setCopied] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const stats = useMemo(() => computeTextStats(text), [text]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  useEffect(() => {
    if (!statusMessage) return;
    const timer = window.setTimeout(() => setStatusMessage(''), 3000);
    return () => window.clearTimeout(timer);
  }, [statusMessage]);

  const handleConvert = (format: CaseFormatId, label: string) => {
    if (!text) {
      setStatusMessage('Enter or paste text above first.');
      textareaRef.current?.focus();
      return;
    }
    const next = convertCase(text, format);
    if (next !== text) {
      setHistory((prev) => [...prev.slice(-19), text]);
      setText(next);
    }
    setActiveFormat(format);
    setStatusMessage(`Converted to ${label}.`);
  };

  const handleUndo = () => {
    setHistory((prev) => {
      if (prev.length === 0) return prev;
      const previousText = prev[prev.length - 1];
      setText(previousText);
      setActiveFormat(null);
      setStatusMessage('Undid last conversion.');
      return prev.slice(0, -1);
    });
  };

  const handleCopy = async () => {
    if (!text) {
      setStatusMessage('Nothing to copy yet.');
      textareaRef.current?.focus();
      return;
    }
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopied(true);
      setStatusMessage('Copied text to clipboard.');
    } catch {
      setStatusMessage('Copy failed. Select the text and press Ctrl+C.');
    }
  };

  const handleDownload = () => {
    if (!text) {
      setStatusMessage('Nothing to download yet.');
      textareaRef.current?.focus();
      return;
    }
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'converted-text.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setStatusMessage('Downloaded converted-text.txt.');
  };

  const handleClear = () => {
    if (!text) return;
    setHistory((prev) => [...prev.slice(-19), text]);
    setText('');
    setActiveFormat(null);
    setStatusMessage('Cleared text.');
    textareaRef.current?.focus();
  };

  const handleLoadSample = () => {
    if (text) {
      setHistory((prev) => [...prev.slice(-19), text]);
    }
    setText(SAMPLE_TEXT);
    setActiveFormat(null);
    setStatusMessage('Loaded sample text.');
    textareaRef.current?.focus();
  };

  const handleTextareaKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === 'c') {
      event.preventDefault();
      void handleCopy();
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm">
      {/* Top Toolbar: Label + Action Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-baseline gap-4">
          <label
            htmlFor="case-converter-input"
            className="text-sm font-semibold text-slate-900"
          >
            Your text
          </label>
          {text.length === 0 && (
            <button
              type="button"
              onClick={handleLoadSample}
              className="text-xs font-medium text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded cursor-pointer"
            >
              Load sample text
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            aria-label="Undo last conversion"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Undo
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={!text}
            aria-label="Clear text"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={!text}
            aria-label="Download converted text as a .txt file"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download .txt
          </button>

          <button
            type="button"
            onClick={() => void handleCopy()}
            disabled={!text}
            aria-label="Copy text to clipboard"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Textarea */}
      <div className="mt-3">
        <textarea
          ref={textareaRef}
          id="case-converter-input"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setActiveFormat(null);
          }}
          onKeyDown={handleTextareaKeyDown}
          placeholder="Type or paste your text here, then pick any case format below..."
          aria-describedby="converter-stats converter-status"
          rows={9}
          className="block w-full min-h-[240px] resize-y rounded-xl border border-slate-300 bg-slate-50/40 px-4 py-3.5 text-base leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
        />
      </div>

      {/* Live Stats + Feedback Line */}
      <div
        id="converter-stats"
        className="mt-3 flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600 font-mono tabular-nums">
          <span>
            <strong className="font-semibold text-slate-900">{stats.words}</strong>{' '}
            {stats.words === 1 ? 'word' : 'words'}
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>
            <strong className="font-semibold text-slate-900">{stats.charsWithSpaces}</strong>{' '}
            chars (with spaces)
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>
            <strong className="font-semibold text-slate-900">{stats.charsWithoutSpaces}</strong>{' '}
            chars (no spaces)
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>
            <strong className="font-semibold text-slate-900">{stats.sentences}</strong>{' '}
            {stats.sentences === 1 ? 'sentence' : 'sentences'}
          </span>
        </div>

        <p
          id="converter-status"
          role="status"
          aria-live="polite"
          className="min-h-[18px] text-xs font-medium text-blue-700"
        >
          {statusMessage}
        </p>
      </div>

      {/* Conversion Buttons Grid */}
      <div className="mt-5">
        <p className="mb-3 text-xs font-medium text-slate-500">
          Choose a format to transform your text instantly
        </p>
        <div
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4"
          role="group"
          aria-label="Case conversion formats"
        >
          {CASE_FORMATS.map((fmt) => {
            const isSelected = activeFormat === fmt.id;
            return (
              <button
                key={fmt.id}
                type="button"
                onClick={() => handleConvert(fmt.id, fmt.label)}
                title={fmt.description}
                aria-pressed={isSelected}
                className={`group flex min-h-[60px] flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 cursor-pointer ${
                  isSelected
                    ? 'border-blue-700 bg-blue-50 text-blue-950'
                    : 'border-slate-200 bg-white text-slate-900 hover:border-slate-400 hover:bg-slate-50'
                }`}
              >
                <span className="text-sm font-semibold leading-tight whitespace-nowrap">
                  {fmt.label}
                </span>
                <span
                  className={`mt-1 truncate max-w-full font-mono text-[11px] ${
                    isSelected ? 'text-blue-700' : 'text-slate-500 group-hover:text-slate-600'
                  }`}
                >
                  {fmt.preview}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
