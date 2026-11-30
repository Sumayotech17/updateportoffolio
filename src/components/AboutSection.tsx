import { motion } from 'motion/react';
import { Layers, ServerCog, Sparkles } from 'lucide-react';

const ENGINEERING_PILLARS = [
  {
    number: '01',
    icon: Layers,
    title: 'User-Centered Frontend Craft',
    description:
      'Every interface begins with clarity, semantic structure, and responsive precision—ensuring seamless usability across desktop, tablet, and mobile devices.',
  },
  {
    number: '02',
    icon: ServerCog,
    title: 'Scalable Full-Stack Systems',
    description:
      'From Express.js and Python APIs to normalized PostgreSQL, MySQL, and MongoDB schemas, I build backends designed for reliability, security, and growth.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Product-Minded Problem Solving',
    description:
      'Technology is a means to solve real human problems. I bridge design thinking with clean, maintainable code to turn ambitious ideas into lasting products.',
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-white/10 bg-[#0B0E17] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Narrative Intro */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-wide text-indigo-300">
              About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Passionate about building software that feels effortless and scales reliably.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300">
              <p>
                I&apos;m Sumaya Techgirl, a Full-Stack Developer driven by curiosity, clean architecture, and a deep love for turning complex concepts into intuitive digital products.
              </p>
              <p>
                Whether I&apos;m refining a responsive React.js component tree, modeling relational tables in PostgreSQL, or structuring RESTful endpoints in Node.js and Python, I focus on craftsmanship at every layer of the stack.
              </p>
              <p>
                Beyond writing code, I thrive on continuous learning, thoughtful UI/UX collaboration in Figma, and building technology that empowers businesses and communities.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Engineering Philosophy Rows */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="glass-surface divide-y divide-white/10 rounded-2xl border border-white/10">
              {ENGINEERING_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.number} className="p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-medium text-indigo-300 tabular-nums">
                          {pillar.number}.
                        </span>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {pillar.title}
                        </h3>
                      </div>
                      <Icon
                        className="h-5 w-5 shrink-0 text-indigo-400"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
