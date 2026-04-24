const projects = [
  {
    title: "Visibuy",
    subtitle: "E-Commerce Product Gallery",
    description:
      "A fully functional product gallery with search, filtering, and category navigation. Built to demonstrate e-commerce frontend capabilities — product cards, responsive grid layouts, and smooth interactions.",
    tech: ["React", "CSS", "REST API", "Responsive Design"],
    liveUrl: "https://product-gallery-kappa.vercel.app",
    githubUrl: "https://github.com/Victoria-27",
    color: "bg-burnt-orange/5",
    accent: "border-burnt-orange",
  },
  {
    title: "Expense Tracker",
    subtitle: "Financial Management Dashboard",
    description:
      "A personal finance tracker with Naira (\u20A6) support — add income and expenses, track balances, and view transaction history. Clean UI focused on usability and real Nigerian financial context.",
    tech: ["React", "JavaScript", "LocalStorage", "Naira Integration"],
    liveUrl: "https://expense-tracker-psi-kohl.vercel.app",
    githubUrl: "https://github.com/Victoria-27",
    color: "bg-burnt-orange-light/5",
    accent: "border-burnt-orange-light",
  },
  {
    title: "YouTube Clone",
    subtitle: "Ad-Free Video Platform",
    description:
      "A fully functional video streaming platform with real-time search, video playback, channel pages, and related videos — completely ad-free. Demonstrates complex API integration and media-rich UI development.",
    tech: ["React", "YouTube API", "CSS", "Responsive Design"],
    liveUrl: "https://victorias-youtube-clone.netlify.app",
    githubUrl: "https://github.com/Victoria-27",
    color: "bg-charcoal/5",
    accent: "border-charcoal",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-warm-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-burnt-orange font-medium text-sm uppercase tracking-widest mb-3">
            Featured Work
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Projects I&apos;ve{" "}
            <span className="text-burnt-orange italic">built</span>
          </h2>
          <p className="text-charcoal-light max-w-2xl mx-auto">
            A selection of live projects that showcase my frontend development
            skills — from e-commerce to media platforms.
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group rounded-2xl border ${project.accent} border-opacity-20 overflow-hidden hover:shadow-xl transition-all duration-500 ${project.color}`}
            >
              <div
                className={`grid md:grid-cols-2 gap-0 ${
                  index % 2 === 1 ? "md:direction-rtl" : ""
                }`}
              >
                {/* Preview */}
                <div className="relative h-64 md:h-auto min-h-[300px] bg-cream-dark overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4/5 h-4/5 rounded-lg bg-white shadow-2xl overflow-hidden border border-cream-dark">
                      <div className="h-8 bg-cream-dark flex items-center gap-2 px-3">
                        <div className="w-3 h-3 rounded-full bg-burnt-orange/40" />
                        <div className="w-3 h-3 rounded-full bg-burnt-orange/25" />
                        <div className="w-3 h-3 rounded-full bg-burnt-orange/15" />
                        <div className="flex-1 mx-4 h-4 bg-cream rounded-full" />
                      </div>
                      <div className="p-4 space-y-3">
                        <div className="h-4 bg-cream rounded w-3/4" />
                        <div className="h-4 bg-cream rounded w-1/2" />
                        <div className="grid grid-cols-3 gap-2 mt-4">
                          <div className="h-20 bg-cream rounded" />
                          <div className="h-20 bg-cream rounded" />
                          <div className="h-20 bg-cream rounded" />
                        </div>
                        <div className="h-4 bg-cream rounded w-2/3 mt-3" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <p className="text-burnt-orange font-medium text-sm uppercase tracking-widest mb-2">
                    {project.subtitle}
                  </p>
                  <h3 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-charcoal mb-4">
                    {project.title}
                  </h3>
                  <p className="text-charcoal-light leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 bg-cream rounded-full text-xs font-medium text-charcoal-light"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-charcoal text-cream px-5 py-2.5 rounded-full text-sm font-medium hover:bg-burnt-orange transition-colors"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-charcoal text-charcoal px-5 py-2.5 rounded-full text-sm font-medium hover:bg-charcoal hover:text-cream transition-colors"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
