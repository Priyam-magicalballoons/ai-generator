"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Code2,
  Image,
  Video,
  ImageIcon,
  Layers,
  Sparkles,
  Zap,
  Shield,
  ArrowRight,
  Check,
  Star,
  ChevronDown,
} from "lucide-react";
import { useMemo } from "react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const features = [
  {
    icon: FileText,
    title: "Text Generator",
    desc: "Blogs, scripts, emails & captions with tone control",
    color: "from-neon-purple to-neon-blue",
  },
  {
    icon: Code2,
    title: "Code Generator",
    desc: "Production-ready code with syntax highlighting",
    color: "from-neon-blue to-neon-green",
  },
  {
    icon: Image,
    title: "Image Generator",
    desc: "AI art in realistic, 3D, anime & cinematic styles",
    color: "from-neon-pink to-neon-purple",
  },
  {
    icon: Video,
    title: "Video Generator",
    desc: "AI short videos with scene & voiceover control",
    color: "from-neon-green to-neon-blue",
  },
  {
    icon: ImageIcon,
    title: "Thumbnail Maker",
    desc: "YouTube-optimized thumbnails that convert",
    color: "from-neon-purple to-neon-pink",
  },
  {
    icon: Layers,
    title: "Poster Generator",
    desc: "Cinematic, event & marketing poster designs",
    color: "from-neon-blue to-neon-purple",
  },
];

const steps = [
  {
    step: "01",
    title: "Describe Your Vision",
    desc: "Enter a detailed prompt describing what you want to create",
  },
  {
    step: "02",
    title: "Choose Your Style",
    desc: "Select tone, style, format and other creative parameters",
  },
  {
    step: "03",
    title: "Generate & Refine",
    desc: "Get instant AI-powered results and refine until perfect",
  },
  {
    step: "04",
    title: "Export & Share",
    desc: "Download, copy or share your creations anywhere",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    features: [
      "5 generations/day",
      "Basic styles",
      "720p exports",
      "Community support",
    ],
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    features: [
      "Unlimited generations",
      "All styles & formats",
      "4K exports",
      "Priority support",
      "API access",
      "Custom templates",
    ],
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/month",
    features: [
      "Everything in Pro",
      "Team collaboration",
      "Custom AI models",
      "Dedicated support",
      "SLA guarantee",
      "White-label option",
    ],
    highlight: false,
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Content Creator",
    text: "OmniAI Studio cut my content creation time by 80%. The text and thumbnail generators are absolutely incredible.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Software Engineer",
    text: "The code generator understands context like no other tool. It's like having a senior dev pair-programming with you.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Marketing Director",
    text: "Our team produces 10x more visual content now. The poster and image generators are game-changers for our campaigns.",
    rating: 5,
  },
];

const faqs = [
  {
    q: "How does the AI generation work?",
    a: "Our platform uses state-of-the-art AI models to generate content based on your prompts. Simply describe what you want, adjust parameters, and get instant results.",
  },
  {
    q: "Can I use generated content commercially?",
    a: "Yes! All content generated on Pro and Enterprise plans comes with full commercial usage rights.",
  },
  {
    q: "What languages does the code generator support?",
    a: "We support 20+ programming languages including Python, JavaScript, TypeScript, Rust, Go, and more.",
  },
  {
    q: "Is there an API available?",
    a: "Yes, Pro and Enterprise plans include full API access for integrating OmniAI Studio into your workflows.",
  },
];

export default function Landing() {
  // Generate particles with stable positions
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 4 + 2,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 2,
        opacity: Math.random() * 0.5 + 0.2,
      })),
    [],
  );

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-card border-b border-border/50">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">OmniAI Studio</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              How It Works
            </a>
            <a
              href="#pricing"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Pricing
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Log In
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="hero" size="sm">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 particle-bg overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src={"/hero-bg.jpg"}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        </div>

        {/* Animated Particles */}
        <div className="absolute inset-0">
          {particles.map((particle, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full pointer-events-none"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: particle.size,
                height: particle.size,
                background: `hsla(var(--neon-purple), ${particle.opacity})`,
                filter: "blur(1px)",
              }}
              animate={{
                y: [-20, 20, -20],
                opacity: [
                  particle.opacity,
                  particle.opacity * 0.5,
                  particle.opacity,
                ],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
            >
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm text-muted-foreground">
                Powered by next-gen AI models
              </span>
            </motion.div>
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-5xl md:text-7xl font-black leading-tight mb-6"
            >
              Create Anything with{" "}
              <span className="gradient-text">AI Magic</span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
            >
              Generate text, code, images, videos, thumbnails & posters — all
              from one powerful AI studio. No design skills needed.
            </motion.p>
            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/dashboard">
                <Button variant="hero" size="xl">
                  Start Creating Free <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <a href="#features">
                <Button variant="hero-outline" size="xl">
                  Explore Features
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Six Powerful AI Generators
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to create stunning content, all in one place
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="glass-card rounded-2xl p-6 hover-glow cursor-pointer group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <f.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 md:py-32 particle-bg">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg">
              Four simple steps to create anything
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="text-5xl font-black gradient-text mb-4">
                  {s.step}
                </div>
                <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Simple Pricing
            </h2>
            <p className="text-muted-foreground text-lg">
              Start free, scale when you're ready
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                className={`rounded-2xl p-8 ${plan.highlight ? "gradient-border glow-purple" : "glass-card"}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                {plan.highlight && (
                  <div className="text-xs font-semibold text-accent mb-4 uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-black">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-neon-green shrink-0" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.highlight ? "hero" : "outline"}
                  className="w-full"
                >
                  {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32 particle-bg">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Loved by Creators
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="glass-card rounded-2xl p-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4">"{t.text}"</p>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">FAQ</h2>
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.details
                key={i}
                className="glass-card rounded-2xl group"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                  <span className="font-medium">{faq.q}</span>
                  <ChevronDown className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform" />
                </summary>
                <div className="px-6 pb-6 text-sm text-muted-foreground">
                  {faq.a}
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold">OmniAI Studio</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 OmniAI Studio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
