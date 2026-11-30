import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Award } from 'lucide-react';
import {
  EXPERIENCE_TIMELINE,
  EDUCATION_TIMELINE,
  CERTIFICATIONS,
} from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-white/10 bg-[#06070B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-wide text-indigo-300">
            Experience &amp; Education
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Engineering journey, academic foundations, and credentials.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Development Experience Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
              <Briefcase className="h-4 w-4 text-indigo-400" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-white">
                Development Experience
              </h3>
            </div>

            <div className="mt-6 space-y-6">
              {EXPERIENCE_TIMELINE.map((item) => (
                <div
                  key={item.id}
                  className="glass-surface rounded-2xl border border-white/10 p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="font-medium text-indigo-300">
                      {item.organization} · {item.location}
                    </span>
                    <span className="font-mono tabular-nums">{item.period}</span>
                  </div>

                  <h4 className="mt-2 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-indigo-400"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Education & Certifications Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            {/* Education */}
            <div className="flex items-center gap-2.5 border-b border-white/10 pb-4">
              <GraduationCap
                className="h-4 w-4 text-indigo-400"
                aria-hidden="true"
              />
              <h3 className="font-display text-lg font-semibold text-white">
                Education
              </h3>
            </div>

            <div className="mt-6 space-y-6">
              {EDUCATION_TIMELINE.map((edu) => (
                <div
                  key={edu.id}
                  className="glass-surface rounded-2xl border border-white/10 p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="font-medium text-indigo-300">
                      {edu.organization} · {edu.location}
                    </span>
                    <span className="font-mono tabular-nums">{edu.period}</span>
                  </div>

                  <h4 className="mt-2 font-display text-lg font-semibold text-white">
                    {edu.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {edu.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400">
                    {edu.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-indigo-400"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="mt-10 flex items-center gap-2.5 border-b border-white/10 pb-4">
              <Award className="h-4 w-4 text-indigo-400" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-white">
                Certifications &amp; Learning Journey
              </h3>
            </div>

            <div className="mt-6 glass-surface divide-y divide-white/10 rounded-2xl border border-white/10">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      {cert.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-400">
                      {cert.issuer} · {cert.credentialFocus}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-indigo-300 tabular-nums shrink-0">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
