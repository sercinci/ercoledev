"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, CircleHelp, Copy, ExternalLink, Sparkles } from "lucide-react";
import { siteUrl } from "@/lib/seo";

const prompt = `Read ${siteUrl}/llms.txt and ${siteUrl}/cv, then give me a short, honest summary of Federico Ercole: who he is, his strongest skills, the most relevant experience, notable projects, and how he could help me as a freelancer or a hire. End with how to contact him.`;

const encoded = encodeURIComponent(prompt);

const assistants = [
  { name: "ChatGPT", href: `https://chatgpt.com/?q=${encoded}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encoded}` },
  { name: "Perplexity", href: `https://www.perplexity.ai/search?q=${encoded}` },
];

const useCopyPrompt = () => {
  const [copied, setCopied] = useState(false);

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the full card keeps the prompt visible for manual copy.
    }
  };

  return { copied, copyPrompt };
};

/** One-line version for the hero: quick links for visitors who will not scroll. */
export const AskAIInline = () => {
  const { copied, copyPrompt } = useCopyPrompt();
  const [showPrompt, setShowPrompt] = useState(false);

  return (
    <div className="mb-8 text-sm text-muted-foreground">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles size={14} className="text-primary" />
          No time? Ask your AI for a summary:
        </span>
        {assistants.map(assistant => (
          <a
            key={assistant.name}
            href={assistant.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary hover:underline underline-offset-4"
          >
            {assistant.name}
          </a>
        ))}
        <button
          type="button"
          onClick={copyPrompt}
          className="inline-flex items-center gap-1 font-semibold hover:text-primary transition-colors"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy prompt"}
        </button>
        <button
          type="button"
          onClick={() => setShowPrompt(open => !open)}
          aria-expanded={showPrompt}
          aria-controls="ask-ai-prompt"
          aria-label={showPrompt ? "Hide the prompt" : "Show the prompt"}
          title={showPrompt ? "Hide the prompt" : "See the exact prompt before you use it"}
          className={`-ml-1.5 p-1 rounded-full transition-colors hover:text-primary ${
            showPrompt ? "text-primary" : ""
          }`}
        >
          <CircleHelp size={14} />
        </button>
      </div>
      {showPrompt && (
        <p
          id="ask-ai-prompt"
          className="mt-3 max-w-lg p-3 rounded-xl bg-white/5 border border-white/10 font-mono text-xs leading-relaxed break-words"
        >
          {prompt}
        </p>
      )}
    </div>
  );
};

export const AskAI = () => {
  const { copied, copyPrompt } = useCopyPrompt();

  return (
    <section id="ask-ai" className="py-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto p-6 sm:p-8 rounded-3xl border border-white/10 bg-white/5"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-xl bg-primary/10 border border-primary/20 text-primary">
              <Sparkles size={20} />
            </div>
            <h2 className="text-xl md:text-2xl font-bold">Ask your AI about me</h2>
          </div>
          <p className="text-muted-foreground mb-5">
            Short on time? Let your assistant read my profile and summarise it for you. Open it in
            one click, or copy the prompt into Gemini or any agent.
          </p>

          <div className="relative mb-5">
            <p className="text-sm font-mono leading-relaxed p-4 pr-12 rounded-xl bg-background border border-white/10 text-muted-foreground break-words">
              {prompt}
            </p>
            <button
              type="button"
              onClick={copyPrompt}
              aria-label={copied ? "Prompt copied" : "Copy prompt"}
              className="absolute top-3 right-3 p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:text-primary transition-colors"
            >
              {copied ? <Check size={16} className="text-primary" /> : <Copy size={16} />}
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            {assistants.map(assistant => (
              <a
                key={assistant.name}
                href={assistant.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold hover:bg-primary/20 transition-colors"
              >
                Ask {assistant.name} <ExternalLink size={14} />
              </a>
            ))}
            <button
              type="button"
              onClick={copyPrompt}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy prompt"}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
