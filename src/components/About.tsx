const skills = [
  "React",
  "Angular",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "HTML/CSS",
  "REST APIs",
  "Git",
  "Figma",
  "Responsive Design",
  "Performance Optimization",
];

const stats = [
  { number: "6+", label: "Years Experience" },
  { number: "12+", label: "Projects Delivered" },
  { number: "2", label: "Frameworks Mastered" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-warm-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <p className="text-burnt-orange font-medium text-sm uppercase tracking-widest mb-3">
              About Me
            </p>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-charcoal mb-6">
              Turning ideas into
              <br />
              <span className="text-burnt-orange italic">pixel-perfect</span>{" "}
              reality
            </h2>
            <p className="text-charcoal-light leading-relaxed mb-4">
              I&apos;m a frontend developer passionate about building clean,
              performant, and accessible web applications. Over the past 6
              years, I&apos;ve worked with both React and Angular ecosystems,
              delivering solutions for businesses across Nigeria and Africa.
            </p>
            <p className="text-charcoal-light leading-relaxed mb-8">
              I believe great software should solve real problems — from
              e-commerce platforms that help Nigerian businesses sell online, to
              dashboards that simplify complex data. My goal is to make
              technology work for people, not the other way around.
            </p>

            {/* Stats */}
            <div className="flex gap-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-[family-name:var(--font-heading)] text-3xl font-bold text-burnt-orange">
                    {stat.number}
                  </p>
                  <p className="text-sm text-warm-gray mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Skills */}
          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-charcoal mb-6">
              Technologies I Work With
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-cream rounded-full text-sm font-medium text-charcoal-light border border-cream-dark hover:border-burnt-orange hover:text-burnt-orange transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Download CV */}
            <div className="mt-10">
              <a
                href="/Victoria_Abioye_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-burnt-orange font-medium hover:text-burnt-orange-dark transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Download My CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
