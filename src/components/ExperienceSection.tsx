import { experience } from "@/data/resume";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <SectionHeading
            label="Experience"
            title="Where I've Worked"
            description="Building and improving production systems across backend, cloud infrastructure, and mobile platforms."
          />
        </ScrollReveal>

        <div className="space-y-6">
          {experience.map((exp, index) => (
            <ScrollReveal key={exp.id}>
              <div className="group relative rounded-xl bg-bg-card border border-border-primary hover:border-border-secondary transition-all duration-300 overflow-hidden">
                {/* Accent top border */}
                <div
                  className={`absolute top-0 left-0 right-0 h-px bg-linear-to-r ${
                    index === 0
                      ? "from-accent-blue via-accent-purple to-transparent"
                      : "from-transparent via-border-secondary to-transparent"
                  } group-hover:from-accent-blue group-hover:via-accent-purple group-hover:to-transparent transition-all duration-300`}
                />

                <div className="p-6 md:p-8">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-text-primary">
                        {exp.role}
                      </h3>
                      <p className="text-accent-blue font-medium">
                        {exp.company}
                        {exp.team && (
                          <span className="text-text-tertiary font-normal">
                            {" "}
                            — {exp.team}
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="flex flex-col md:items-end gap-1 text-sm text-text-tertiary shrink-0">
                      <span className="font-mono">
                        {exp.startDate} — {exp.endDate}
                      </span>
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-text-secondary text-sm md:text-base mb-4 leading-relaxed">
                    {exp.summary}
                  </p>

                  {/* Bullets */}
                  <ul className="space-y-2.5 mb-5">
                    {exp.bullets.map((bullet, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-text-secondary leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-blue/60 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-mono text-text-tertiary bg-bg-tertiary rounded-md border border-border-primary"
                      >
                        {tech}
                      </span>
                    ))}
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
