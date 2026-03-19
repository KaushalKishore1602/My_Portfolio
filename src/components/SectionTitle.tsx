import ScrollReveal from "./ScrollReveal";

const SectionTitle = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <ScrollReveal className="text-center mb-12">
    <h2 className="text-3xl md:text-4xl font-bold mb-3">
      <span className="gradient-text">{title}</span>
    </h2>
    {subtitle && <p className="text-muted-foreground max-w-xl mx-auto">{subtitle}</p>}
  </ScrollReveal>
);

export default SectionTitle;
