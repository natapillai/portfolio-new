import { selectedWork } from "@/data/resume";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";
import Image from "next/image";

export default function SelectedWorkSection() {
  const featured = selectedWork.find((w) => w.featured);
  const rest = selectedWork.filter((w) => !w.featured);

  return (
    <section id="work" className="py-24 md:py-32 bg-bg-secondary/50">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <SectionHeading
            label="Projects"
            title="What I've Built"
            description="Full-stack applications, algorithm implementations, and engineering projects."
          />
        </ScrollReveal>

        {/* Featured project */}
        {featured && (
          <ScrollReveal>
            <div className="mb-8 group rounded-xl bg-bg-card border border-border-primary hover:border-border-secondary transition-all duration-300 overflow-hidden">
              <div className="grid md:grid-cols-2">
                {/* Screenshot */}
                <div className="relative aspect-video md:aspect-auto bg-bg-tertiary overflow-hidden min-h-70">
                  {featured.image && (
                    <Image
                      src={featured.image}
                      alt={featured.title}
                      fill
                      className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-linear-to-r from-transparent to-bg-card/30" />
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 text-xs font-mono text-accent-emerald bg-accent-emerald/10 border border-accent-emerald/20 rounded-md backdrop-blur-sm">
                      Featured
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <p className="text-xs font-mono text-text-tertiary uppercase tracking-wider mb-2">
                    {featured.context}
                  </p>
                  <h3 className="text-xl md:text-2xl font-bold text-text-primary mb-3">
                    {featured.title}
                  </h3>
                  <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                    {featured.summary}
                  </p>

                  <div className="space-y-3 mb-5">
                    <div>
                      <p className="text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-1">
                        Challenge
                      </p>
                      <p className="text-sm text-text-secondary leading-relaxed">
                        {featured.challenge}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-1">
                        Impact
                      </p>
                      <p className="text-sm text-text-secondary leading-relaxed">
                        {featured.impact}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {featured.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-mono text-accent-blue bg-accent-blue/10 border border-accent-blue/20 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  {(featured.liveUrl || featured.githubUrl) && (
                    <div className="flex items-center gap-4 pt-3 border-t border-border-primary">
                      {featured.liveUrl && (
                        <a
                          href={featured.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-blue hover:text-accent-blue-light transition-colors"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                            <polyline points="15 3 21 3 21 9" />
                            <line x1="10" y1="14" x2="21" y2="3" />
                          </svg>
                          Live Demo
                        </a>
                      )}
                      {featured.githubUrl && (
                        <a
                          href={featured.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-accent-blue transition-colors"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                          </svg>
                          GitHub
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Other work items */}
        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((work) => (
            <ScrollReveal key={work.id}>
              <div className="group h-full rounded-xl bg-bg-card border border-border-primary hover:border-border-secondary transition-all duration-300 overflow-hidden flex flex-col">
                {work.image && (
                  <div className="relative aspect-video bg-bg-tertiary overflow-hidden">
                    <Image
                      src={work.image}
                      alt={work.title}
                      fill
                      className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-bg-card via-transparent to-transparent" />
                  </div>
                )}

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-mono text-text-tertiary uppercase tracking-wider mb-2">
                    {work.context}
                  </p>
                  <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-accent-blue transition-colors">
                    {work.title}
                  </h3>
                  <p className="text-sm text-text-secondary mb-3 leading-relaxed">
                    {work.summary}
                  </p>

                  <div className="mb-4">
                    <p className="text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-1">
                      Impact
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {work.impact}
                    </p>
                  </div>

                  <div className="mt-auto space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {work.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-xs font-mono text-text-tertiary bg-bg-tertiary rounded-md border border-border-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {(work.liveUrl || work.githubUrl) && (
                      <div className="flex items-center gap-4 pt-2 border-t border-border-primary">
                        {work.liveUrl && (
                          <a
                            href={work.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-accent-blue transition-colors"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                              <polyline points="15 3 21 3 21 9" />
                              <line x1="10" y1="14" x2="21" y2="3" />
                            </svg>
                            Live Demo
                          </a>
                        )}
                        {work.githubUrl && (
                          <a
                            href={work.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-accent-blue transition-colors"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                            GitHub
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
