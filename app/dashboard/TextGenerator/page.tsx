"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FileText, Copy, RefreshCw, Save, Check, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { generateText } from "@/actions/textGenerator.action";

const tones = [
  "Professional",
  "Casual",
  "Funny",
  "Technical",
  "Creative",
  "Persuasive",
];
const formats = [
  "Blog Post",
  "Email",
  "Social Caption",
  "Script",
  "Article",
  "Ad Copy",
];
const wordCounts = ["100", "250", "500", "1000", "2000"];

const dummyOutput = `# The Future of Artificial Intelligence in Creative Industries

Artificial intelligence is rapidly transforming the creative landscape, offering unprecedented tools and capabilities that augment human creativity rather than replace it.

## Key Trends

**1. Generative AI for Content Creation**
From writing compelling copy to generating stunning visuals, AI tools are enabling creators to produce high-quality content at scale. This democratization of creative tools means that anyone with a vision can bring their ideas to life.

**2. Personalization at Scale**
AI enables hyper-personalized content experiences, tailoring messages, visuals, and interactions to individual preferences. This level of customization was previously impossible without massive teams.

**3. Collaborative Intelligence**
The most exciting development is the emergence of human-AI collaboration, where AI handles repetitive tasks while humans focus on strategy, emotion, and creative direction.

## Looking Ahead

As AI continues to evolve, we can expect even more sophisticated tools that understand context, emotion, and nuance. The creative professionals who embrace these tools will find themselves with superpowers they never imagined possible.

*The future isn't about AI replacing creativity — it's about AI amplifying it.*`;

export default function TextGenerator() {
  const [prompt, setPrompt] = useState("");
  const [tone, setTone] = useState("Professional");
  const [format, setFormat] = useState("Blog Post");
  const [wordCount, setWordCount] = useState("500");
  const [output, setOutput] = useState("");
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const outputRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error("Please enter a prompt");
      return;
    }
    setGenerating(true);
    setOutput("");
    const response = await generateText({
      format,
      prompt,
      tone,
      word_count: wordCount,
    });
    // let i = 0;
    // const interval = setInterval(() => {
    //   setOutput(dummyOutput.slice(0, i));
    //   i += 3;
    //   if (i > dummyOutput.length) {
    //     clearInterval(interval);
    //     setGenerating(false);
    //     toast.success("Text generated successfully!");
    //   }
    // }, 10);
    setOutput(response as any);
    setGenerating(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center">
          <FileText className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Text Generator</h1>
          <p className="text-sm text-muted-foreground">
            Create blogs, emails, scripts & more
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <div className="space-y-5">
          <div className="glass-card rounded-2xl p-5">
            <label className="text-sm font-medium mb-2 block">
              Your Prompt
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want to write about..."
              className="w-full h-32 bg-secondary/50 border border-border/50 rounded-xl p-4 text-sm resize-none outline-none focus:border-primary/50 transition-colors placeholder:text-muted-foreground"
            />
          </div>

          <div className="glass-card rounded-2xl p-5">
            <label className="text-sm font-medium mb-3 block">Tone</label>
            <div className="flex flex-wrap gap-2">
              {tones.map((t) => (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    tone === t
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card rounded-2xl p-5">
              <label className="text-sm font-medium mb-3 block">Format</label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="w-full bg-secondary/50 border border-border/50 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary/50"
              >
                {formats.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <label className="text-sm font-medium mb-3 block">
                Word Count
              </label>
              <select
                value={wordCount}
                onChange={(e) => setWordCount(e.target.value)}
                className="w-full bg-secondary/50 border border-border/50 rounded-xl px-3 py-2 text-sm outline-none focus:border-primary/50"
              >
                {wordCounts.map((w) => (
                  <option key={w} value={w}>
                    ~{w} words
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Button
            variant="hero"
            size="lg"
            className="w-full"
            onClick={handleGenerate}
            disabled={generating}
          >
            {generating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Generating...
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" /> Generate Text
              </>
            )}
          </Button>
        </div>

        {/* Output Panel */}
        <div className="glass-card rounded-2xl p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium">Output</span>
            {output && (
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  {copied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  {copied ? "Copied" : "Copy"}
                </Button>
                <Button variant="ghost" size="sm" onClick={handleGenerate}>
                  <RefreshCw className="w-4 h-4" /> Regenerate
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toast.success("Saved to history!")}
                >
                  <Save className="w-4 h-4" /> Save
                </Button>
              </div>
            )}
          </div>
          <div
            ref={outputRef}
            className="flex-1 min-h-[400px] bg-secondary/30 rounded-xl p-4 overflow-y-auto text-sm leading-relaxed whitespace-pre-wrap font-mono"
          >
            {output || (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <FileText className="w-12 h-12 mb-3 opacity-30" />
                <p>Your generated text will appear here</p>
              </div>
            )}
            {generating && (
              <span className="inline-block w-0.5 h-5 bg-primary animate-pulse-glow ml-0.5" />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
