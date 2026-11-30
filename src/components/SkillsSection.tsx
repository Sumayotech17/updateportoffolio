import { useState } from 'react';
import { motion } from 'motion/react';
import { Monitor, Server, Database, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';

const CATEGORY_ICONS: Record<SkillCategory['id'], typeof Monitor> = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  tools: Wrench,
};

type FilterValue = 'all' | SkillCategory['id'];

const FILTER_OPTIONS: { id: FilterValue; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Tools' },
];

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section
      id="skills"
      className="border-b border-white/10 bg-[#06070B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-indigo-300">
              Technical Skills
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Full-stack toolkit built for speed, clarity, and scale.
            </h2>
          </div>

          {/* Interactive Filter Tabs (single-line controls) */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0B0E17] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    isSelected
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Category Grid */}
        <div
          className={`mt-12 grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? 'lg:grid-cols-1' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-surface flex flex-col rounded-2xl border border-white/10 p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-400">
                      {category.summary}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#06070B] text-indigo-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                {/* Unboxed clean skill rows (zero pill clutter) */}
                <ul className="mt-5 divide-y divide-white/5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex flex-col gap-1 py-3 first:pt-1 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <span className="text-sm font-semibold text-slate-100 whitespace-nowrap">
                        {skill.name}
                      </span>
                      <span className="text-xs leading-relaxed text-slate-400 sm:text-right">
                        {skill.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
