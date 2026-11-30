import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Code2,
} from 'lucide-react';
import { PROFILE, HERO_METRICS } from '../data/portfolioData';

const ROTATING_SPECIALTIES = [
  'Scalable Web Applications',
  'Modern React Interfaces',
  'Resilient Node & Python APIs',
  'Clean Database Architectures',
];

export default function Hero() {
  const [specialtyIndex, setSpecialtyIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSpecialtyIndex((prev) => (prev + 1) % ROTATING_SPECIALTIES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#06070B]"
    >
      {/* Ambient architectural background glow (restrained, deep navy & indigo) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full bg-indigo-600/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/6 h-[380px] w-[380px] rounded-full bg-violet-600/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-20 lg:pb-20">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Clean unboxed metadata kicker */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-indigo-300">
                <span>{PROFILE.role}</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="text-slate-400">{PROFILE.location}</span>
              </div>

              {/* Primary Hero Headline */}
              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] [text-wrap:balance]">
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-white via-indigo-200 to-violet-300 bg-clip-text text-transparent">
                  Sumaya Techgirl
                </span>
              </h1>

              {/* Animated Developer Introduction Line */}
              <div className="mt-5 flex flex-wrap items-center gap-2 text-base font-medium text-slate-200 sm:text-lg">
                <span className="text-slate-400">Architecting</span>
                <span className="relative inline-flex h-7 items-center overflow-hidden min-w-[260px] sm:min-w-[300px]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROTATING_SPECIALTIES[specialtyIndex]}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="text-indigo-300 font-semibold whitespace-nowrap"
                    >
                      {ROTATING_SPECIALTIES[specialtyIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>

              {/* Required Hero Introduction */}
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {PROFILE.heroIntro}
              </p>

              {/* Brand Tagline */}
              <p className="mt-3 text-sm font-medium text-slate-400">
                {PROFILE.tagline}
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06070B]"
                >
                  <span>View My Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 hover:bg-white/10 hover:border-white/25 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  Contact Me
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-10 flex items-center gap-6 border-t border-white/10 pt-6">
              <span className="text-xs font-medium text-slate-400">
                Connect
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111625]/70 text-slate-300 hover:border-indigo-400/50 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111625]/70 text-slate-300 hover:border-indigo-400/50 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send email to Sumaya Techgirl"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111625]/70 text-slate-300 hover:border-indigo-400/50 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp contact"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111625]/70 text-slate-300 hover:border-indigo-400/50 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Matching-Height Studio Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[380px] sm:min-h-[440px] lg:min-h-full overflow-hidden rounded-2xl border border-white/10 bg-[#111625]">
              {!imgError ? (
                <img
                  src={PROFILE.portraitImage}
                  alt="Sumaya Techgirl, Full-Stack Developer studio portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[380px] flex-col items-center justify-center bg-gradient-to-br from-[#111625] via-[#0B0E17] to-[#1E1B4B] p-8 text-center">
                  <Code2 className="h-12 w-12 text-indigo-400" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl font-semibold text-white">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">{PROFILE.role}</p>
                </div>
              )}

              {/* Measured Scrim for bottom caption legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070B]/90 via-[#06070B]/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-display text-base font-semibold text-white">
                  {PROFILE.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Full-Stack Developer · React, Node.js, Python &amp; SQL/NoSQL
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Highlights Strip Below Split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="bg-[#0B0E17] p-6 transition-colors hover:bg-[#111625]/90"
            >
              <div className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-slate-200">
                {metric.label}
              </div>
              <div className="mt-1 text-xs text-slate-400">
                {metric.context}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-t border-white/10 bg-[#0B0E17] py-3.5"
      >
        <div className="flex w-max animate-marquee whitespace-nowrap text-xs font-medium tracking-wide text-slate-400">
          <span className="mx-6">
            Full-Stack Engineering · Scalable REST APIs · Responsive Web Interfaces · Relational &amp; Document Databases · Turning Ideas into Powerful Digital Experiences
          </span>
          <span className="mx-6">
            Full-Stack Engineering · Scalable REST APIs · Responsive Web Interfaces · Relational &amp; Document Databases · Turning Ideas into Powerful Digital Experiences
          </span>
        </div>
      </div>
    </section>
  );
}
