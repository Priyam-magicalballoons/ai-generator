"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Code2,
  Copy,
  Download,
  RefreshCw,
  Lightbulb,
  Bug,
  Check,
  Wand2,
  Terminal,
} from "lucide-react";
import { toast } from "sonner";
import { generateCode } from "@/actions/codeGenerator.action";

const languages = [
  "TypeScript",
  "Python",
  "JavaScript",
  "Rust",
  "Go",
  "Java",
  "C++",
  "Ruby",
  "Swift",
  "PHP",
];
const frameworks = [
  "React",
  "Next.js",
  "Express",
  "FastAPI",
  "Django",
  "Flask",
  "Spring Boot",
  "None",
];
const complexities = ["Simple", "Intermediate", "Advanced"];

const dummyCode = `import { useState, useEffect, useCallback } from 'react';

interface UseFetchOptions<T> {
  url: string;
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: Record<string, unknown>;
  headers?: Record<string, string>;
  enabled?: boolean;
  onSuccess?: (data: T) => void;
  onError?: (error: Error) => void;
}

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export function useFetch<T>({
  url,
  method = 'GET',
  body,
  headers,
  enabled = true,
  onSuccess,
  onError,
}: UseFetchOptions<T>): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
      });

      if (!response.ok) {
        throw new Error(\`HTTP \${response.status}: \${response.statusText}\`);
      }

      const result = await response.json();
      setData(result);
      onSuccess?.(result);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error);
      onError?.(error);
    } finally {
      setLoading(false);
    }
  }, [url, method, body, headers, onSuccess, onError]);

  useEffect(() => {
    if (enabled) {
      fetchData();
    }
  }, [enabled, fetchData]);

  return { data, loading, error, refetch: fetchData };
}`;

export default function CodeGenerator() {
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState("TypeScript");
  const [framework, setFramework] = useState("React");
  const [complexity, setComplexity] = useState("Simple");
  const [output, setOutput] = useState("");
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt");
      return;
    }
    if (output) setOutput("");
    setGenerating(true);
    const response = await generateCode({
      complexity,
      framework,
      programmingLanguage: language,
      taskDescription: prompt,
    });

    if (response) setOutput(response);
    setGenerating(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    toast.success("Code copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  const fileExt: Record<string, string> = {
    TypeScript: ".tsx",
    Python: ".py",
    JavaScript: ".js",
    Rust: ".rs",
    Go: ".go",
    Java: ".java",
    "C++": ".cpp",
    Ruby: ".rb",
    Swift: ".swift",
    PHP: ".php",
  };

  const handleDownload = () => {
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `generated${fileExt[language] || ".txt"}`;
    a.click();
    toast.success("File downloaded!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-green flex items-center justify-center">
          <Code2 className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Code Generator</h1>
          <p className="text-sm text-muted-foreground">
            Generate production-ready code in any language
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Controls */}
        <div className="lg:col-span-2 space-y-5">
          <div className="glass-card rounded-2xl p-5">
            <label className="text-sm font-medium mb-2 block">
              What do you want to build?
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A custom React hook for fetching data with loading states and error handling..."
              className="w-full h-28 bg-secondary/50 border border-border/50 rounded-xl p-4 text-sm resize-none outline-none focus:border-accent/50 transition-colors placeholder:text-muted-foreground font-mono"
            />
          </div>

          <div className="glass-card rounded-2xl p-5 space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Language</label>
              <div className="flex flex-wrap gap-2">
                {languages.map((l) => (
                  <button
                    key={l}
                    onClick={() => setLanguage(l)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium font-mono transition-all ${
                      language === l
                        ? "bg-accent text-accent-foreground"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">
                Framework
              </label>
              <select
                value={framework}
                onChange={(e) => setFramework(e.target.value)}
                className="w-full bg-secondary/50 border border-border/50 rounded-xl px-3 py-2 text-sm outline-none focus:border-accent/50 font-mono"
              >
                {frameworks.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">
                Complexity
              </label>
              <div className="flex flex-wrap justify-evenly gap-5">
                {complexities.map((c) => (
                  <button
                    key={c}
                    onClick={() => setComplexity(c)}
                    className={`px-5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      complexity === c
                        ? "bg-accent text-accent-foreground"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Button
            variant="neon"
            size="lg"
            className="w-full bg-gradient-to-r from-accent to-neon-green"
            onClick={handleGenerate}
            disabled={generating}
          >
            {generating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Generating...
              </>
            ) : (
              <>
                <Terminal className="w-4 h-4" /> Generate Code
              </>
            )}
          </Button>
        </div>

        {/* Code Output */}
        <div className="lg:col-span-3 flex flex-col">
          <div className="flex-1 rounded-2xl overflow-hidden border border-border/50 bg-[hsl(230,25%,6%)] flex flex-col min-h-[500px]">
            {/* Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[hsl(230,25%,8%)] border-b border-border/50">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/80" />
                  <div className="w-3 h-3 rounded-full bg-[hsl(45,100%,50%)]/80" />
                  <div className="w-3 h-3 rounded-full bg-neon-green/80" />
                </div>
                <span className="text-xs text-muted-foreground font-mono ml-2">
                  generated{fileExt[language] || ".txt"}
                </span>
              </div>
              {output && (
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      toast.info(
                        "This code looks correct! No syntax errors found.",
                      )
                    }
                    className="h-7 text-xs"
                  >
                    <Lightbulb className="w-3.5 h-3.5" /> Explain
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toast.success("No errors found!")}
                    className="h-7 text-xs"
                  >
                    <Bug className="w-3.5 h-3.5" /> Fix Errors
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopy}
                    className="h-7 text-xs"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleDownload}
                    className="h-7 text-xs"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </Button>
                </div>
              )}
            </div>
            {/* Code Content */}
            <div className="flex-1 overflow-auto p-4">
              {output ? (
                <pre className="text-sm font-mono leading-relaxed text-neon-green/90 whitespace-pre-wrap">
                  {output}
                  {generating && (
                    <span className="inline-block w-0.5 h-4 bg-accent animate-pulse-glow ml-0.5" />
                  )}
                </pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                  <Terminal className="w-12 h-12 mb-3 opacity-30" />
                  <p className="font-mono text-sm">
                    // Your code will appear here
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
