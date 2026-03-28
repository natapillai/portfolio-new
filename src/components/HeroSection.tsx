import { personalInfo } from "@/data/resume";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-0 w-full">
        <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-center">
          {/* Left: Text content */}
          <div className="md:col-span-3 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-blue/10 border border-accent-blue/20">
              <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
              <span className="text-sm text-accent-blue font-medium">
                Software Engineer
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
              {personalInfo.name}
            </h1>

            <p className="text-lg md:text-xl text-text-secondary leading-relaxed max-w-xl">
              Building backend systems and cloud infrastructure at scale.
              Former AWS engineer with experience in distributed storage,
              security, and observability.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-accent-blue text-white font-medium rounded-lg hover:bg-accent-blue-light transition-all duration-200 shadow-lg shadow-accent-blue/20"
              >
                Download Resume
              </a>
              <a
                href={personalInfo.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-border-secondary text-text-primary font-medium rounded-lg hover:bg-white/5 hover:border-border-accent transition-all duration-200"
              >
                Schedule a Chat
              </a>
              <a
                href="#contact"
                className="px-4 py-3 text-text-secondary hover:text-accent-blue transition-colors font-medium"
              >
                Contact Me
              </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-text-tertiary hover:text-text-primary transition-colors"
                aria-label="GitHub"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-text-tertiary hover:text-text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2 text-text-tertiary hover:text-text-primary transition-colors"
                aria-label="Email"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 7l-10 6L2 7" />
                </svg>
              </a>
            </div>

            {/* Stats strip */}
            <div className="flex flex-wrap gap-6 pt-4 border-t border-border-primary">
              {[
                { value: "2+", label: "Years Experience" },
                { value: "Ex-AWS", label: "S3 ShardStore" },
                { value: "Backend", label: "& Distributed Systems" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-lg font-semibold text-text-primary">
                    {stat.value}
                  </span>
                  <span className="text-xs text-text-tertiary">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Profile image */}
          <div className="md:col-span-2 flex justify-center md:justify-end">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-linear-to-br from-accent-blue/20 via-accent-purple/10 to-transparent rounded-2xl blur-2xl" />
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-2xl overflow-hidden border border-border-secondary bg-bg-card">
                <Image
                  src="/images/profile.jpg"
                  alt="Natarajan Pillai"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Accent corner */}
              <div className="absolute -bottom-2 -right-2 w-16 h-16 border-b-2 border-r-2 border-accent-blue/40 rounded-br-2xl" />
              <div className="absolute -top-2 -left-2 w-16 h-16 border-t-2 border-l-2 border-accent-blue/40 rounded-tl-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
