const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Landing Pages",
    description:
      "High-converting landing pages for businesses, events, and product launches. Mobile-first, fast-loading, SEO-optimized.",
    price: "From \u20A6150,000",
    delivery: "5-7 days",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    title: "E-Commerce Stores",
    description:
      "Full online stores with product catalogs, shopping cart, checkout, and payment integration via Paystack or Flutterwave.",
    price: "From \u20A6300,000",
    delivery: "2-3 weeks",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Business Dashboards",
    description:
      "Admin panels and dashboards with data visualization, user management, and real-time analytics for your business operations.",
    price: "From \u20A6400,000",
    delivery: "3-4 weeks",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    title: "Web Applications",
    description:
      "Custom web apps built with React or Angular — SaaS platforms, booking systems, management tools, and more.",
    price: "From \u20A6500,000",
    delivery: "4-6 weeks",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-burnt-orange font-medium text-sm uppercase tracking-widest mb-3">
            Services
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold text-charcoal mb-4">
            What I can build{" "}
            <span className="text-burnt-orange italic">for you</span>
          </h2>
          <p className="text-charcoal-light max-w-2xl mx-auto">
            Fixed-price packages with clear deliverables. No hourly billing, no
            surprises — just quality work delivered on time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-warm-white border border-cream-dark rounded-2xl p-8 hover:border-burnt-orange/40 hover:shadow-lg transition-all duration-300"
            >
              <div className="text-burnt-orange mb-4">{service.icon}</div>
              <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold text-charcoal mb-3">
                {service.title}
              </h3>
              <p className="text-charcoal-light text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-cream-dark">
                <span className="font-[family-name:var(--font-heading)] text-lg font-semibold text-burnt-orange">
                  {service.price}
                </span>
                <span className="text-xs text-warm-gray uppercase tracking-wider">
                  {service.delivery}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-burnt-orange text-white px-8 py-4 rounded-full font-medium hover:bg-burnt-orange-dark transition-colors"
          >
            Discuss Your Project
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
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
