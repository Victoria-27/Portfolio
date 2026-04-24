export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-20 pb-16 px-6">
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div className="animate-fade-up">
          <p className="text-burnt-orange font-medium text-sm uppercase tracking-widest mb-4">
            Frontend Developer
          </p>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl md:text-6xl lg:text-7xl font-bold text-charcoal leading-[1.1] mb-6">
            Building Digital
            <br />
            Experiences for{" "}
            <span className="text-burnt-orange italic">Africa</span>
          </h1>
          <p className="text-lg text-charcoal-light leading-relaxed max-w-lg mb-8">
            I&apos;m Victoria Abioye — a Lagos-based frontend developer with 6
            years of experience crafting web applications that help African
            businesses thrive.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="bg-burnt-orange text-white px-7 py-3.5 rounded-full font-medium hover:bg-burnt-orange-dark transition-colors"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="border-2 border-charcoal text-charcoal px-7 py-3.5 rounded-full font-medium hover:bg-charcoal hover:text-cream transition-colors"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Photo placeholder */}
        <div className="animate-fade-up animate-delay-2 flex justify-center md:justify-end">
          <div className="relative">
            <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-burnt-orange/10 border-2 border-burnt-orange/20 flex items-center justify-center overflow-hidden">
              {/* Replace this div with an <Image> once photo is provided */}
              <div className="text-center p-8">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-burnt-orange/20 flex items-center justify-center">
                  <span className="text-5xl font-[family-name:var(--font-heading)] text-burnt-orange font-bold">
                    VA
                  </span>
                </div>
                <p className="text-sm text-warm-gray">Photo placeholder</p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 border-2 border-burnt-orange/30 rounded-full" />
            <div className="absolute -bottom-6 -left-6 w-14 h-14 bg-burnt-orange/15 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
