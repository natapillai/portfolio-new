import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";

const highlights = [
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 8l3 3-3 3" />
        <path d="M13 14h3" />
      </svg>
    ),
    title: "Backend Systems",
    description:
      "Building production services with Java, Rust, Node.js, and Spring Boot.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
      </svg>
    ),
    title: "Cloud Infrastructure",
    description:
      "AWS services including EC2, S3, RDS, and IAM for production workloads.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    title: "Security & Testing",
    description:
      "IAM credential security, automated testing, and stress testing frameworks.",
  },
  {
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: "Observability & Reliability",
    description:
      "Monitoring dashboards, canaries, and regionalized logging at scale.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal>
          <SectionHeading label="About" title="Background" />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <ScrollReveal>
            <div className="space-y-4">
              <p className="text-text-secondary text-base md:text-lg leading-relaxed">
                I&apos;m a Software Engineer with 2+ years of experience focused on
                backend systems, distributed infrastructure, and cloud services.
                Most recently at AWS, I worked on S3 ShardStore, where I improved 
                credential security, request-path correctness, logging infrastructure, 
                and automated testing for a distributed storage system handling millions 
                of requests per hour.
              </p>
              <p className="text-text-secondary text-base md:text-lg leading-relaxed">
                My work spans Rust, Java, JavaScript, and Python across production 
                services, workflow automation, and applications used by thousands 
                of users. I care about building systems that are reliable, secure, 
                and well tested.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal stagger>
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((h) => (
                <div
                  key={h.title}
                  className="reveal p-5 rounded-xl bg-bg-card border border-border-primary hover:border-border-secondary transition-all duration-200 group"
                >
                  <div className="text-accent-blue mb-3 group-hover:text-accent-blue-light transition-colors">
                    {h.icon}
                  </div>
                  <h3 className="text-sm font-semibold text-text-primary mb-1">
                    {h.title}
                  </h3>
                  <p className="text-xs text-text-tertiary leading-relaxed">
                    {h.description}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
