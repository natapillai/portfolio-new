import { education } from "@/data/resume";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";
import Image from "next/image";

export default function EducationSection() {
  return (
    <section id="education" className="py-24 md:py-32 bg-bg-secondary/50">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <SectionHeading label="Education" title="Academic Background" />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
          {education.map((edu) => (
            <ScrollReveal key={edu.school}>
              <div className="group p-6 rounded-xl bg-bg-card border border-border-primary hover:border-border-secondary transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-bg-tertiary border border-border-primary shrink-0 flex items-center justify-center">
                    <Image
                      src={edu.logo}
                      alt={edu.school}
                      width={48}
                      height={48}
                      className="object-contain p-1"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-text-primary group-hover:text-accent-blue transition-colors">
                      {edu.school}
                    </h3>
                    <p className="text-sm text-text-secondary mt-0.5">
                      {edu.degree}
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-text-tertiary">
                      <span>{edu.location}</span>
                      <span>·</span>
                      <span className="font-mono">{edu.graduationDate}</span>
                    </div>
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
