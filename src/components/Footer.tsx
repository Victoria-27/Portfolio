export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-cream-dark">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <a
          href="#"
          className="font-[family-name:var(--font-heading)] text-xl font-semibold text-charcoal"
        >
          Victoria<span className="text-burnt-orange">.</span>
        </a>

        <p className="text-sm text-warm-gray">
          &copy; {new Date().getFullYear()} Victoria Abioye. All rights
          reserved.
        </p>

        <div className="flex gap-6">
          <a
            href="https://github.com/Victoria-27"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-warm-gray hover:text-burnt-orange transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/victoria-abioye/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-warm-gray hover:text-burnt-orange transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
