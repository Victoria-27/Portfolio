const products = [
  {
    title: "React Component Library",
    description:
      "Production-ready UI components for React — buttons, modals, forms, tables, and more. Copy, paste, and ship faster.",
    price: "\u20A68,000",
    tag: "Templates",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    title: "Land Your Remote Job",
    description:
      "A step-by-step guide for Nigerian developers to land remote frontend jobs. CV tips, interview prep, and where to apply.",
    price: "\u20A65,000",
    tag: "Ebook",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: "Portfolio Templates Pack",
    description:
      "5 developer portfolio templates built with Next.js and Tailwind. Stand out from the crowd with a premium personal site.",
    price: "\u20A66,000",
    tag: "Templates",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
  {
    title: "Frontend Masterclass",
    description:
      "Complete video course: React + Angular from zero to job-ready. Built for Nigerian developers breaking into tech.",
    price: "From \u20A615,000",
    tag: "Course",
    comingSoon: true,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function Products() {
  return (
    <section id="products" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-burnt-orange font-medium text-sm uppercase tracking-widest mb-3">
            Digital Products
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Resources for{" "}
            <span className="text-burnt-orange italic">developers</span>
          </h2>
          <p className="text-charcoal-light max-w-2xl mx-auto">
            Templates, ebooks, and courses built from 6 years of real-world
            frontend experience. Designed for Nigerian developers.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.title}
              className="group relative bg-warm-white border border-cream-dark rounded-2xl p-6 hover:border-burnt-orange/40 hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              {"comingSoon" in product && product.comingSoon && (
                <span className="absolute top-4 right-4 bg-burnt-orange/10 text-burnt-orange text-xs font-medium px-2.5 py-1 rounded-full">
                  Coming Soon
                </span>
              )}

              <div className="w-12 h-12 bg-burnt-orange/10 rounded-xl flex items-center justify-center text-burnt-orange mb-4">
                {product.icon}
              </div>

              <span className="text-xs font-medium text-warm-gray uppercase tracking-wider mb-2">
                {product.tag}
              </span>

              <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-charcoal mb-2">
                {product.title}
              </h3>

              <p className="text-charcoal-light text-sm leading-relaxed mb-6 flex-1">
                {product.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-cream-dark">
                <span className="font-[family-name:var(--font-heading)] text-lg font-semibold text-burnt-orange">
                  {product.price}
                </span>
                {"comingSoon" in product && product.comingSoon ? (
                  <span className="text-xs text-warm-gray">Notify Me</span>
                ) : (
                  <a
                    href="#"
                    className="text-sm font-medium text-charcoal hover:text-burnt-orange transition-colors"
                  >
                    Buy Now &rarr;
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-sm text-warm-gray">
            All products available on{" "}
            <a
              href="https://selar.co"
              target="_blank"
              rel="noopener noreferrer"
              className="text-burnt-orange hover:underline"
            >
              Selar.co
            </a>{" "}
            — instant delivery, Naira payment
          </p>
        </div>
      </div>
    </section>
  );
}
