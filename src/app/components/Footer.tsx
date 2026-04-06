export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/10">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center px-6 md:px-12 lg:px-24 py-16 gap-10">
        <div className="space-y-4">
          <div className="text-xl font-headline italic text-primary">
            The Good Loss
          </div>
          <p className="text-on-surface-variant max-w-xs text-sm leading-relaxed">
            A Clinical Sanctuary for modern wellness and weight loss.
            Science-led, heart-driven.
          </p>
        </div>

        <div className="flex flex-wrap gap-8">
          {["Privacy", "Terms", "Research", "Contact"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-on-surface-variant text-sm hover:text-primary transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="md:text-right space-y-3">
          <p className="text-[10px] tracking-[0.15em] uppercase text-on-surface-variant font-label">
            &copy; 2025 The Good Loss. A Clinical Sanctuary.
          </p>
          <p className="text-[9px] text-on-surface-variant/60 max-w-xs md:ml-auto leading-relaxed">
            Disclaimer: Medication is only provided after doctor consultation
            and prescription. Individual results may vary. Consult your
            physician before beginning any medical program.
          </p>
        </div>
      </div>
    </footer>
  );
}