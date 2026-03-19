import SectionTitle from "./SectionTitle";
import ScrollReveal from "./ScrollReveal";
import { BrainCircuit, Database, Lightbulb } from "lucide-react";

const highlights = [
  { icon: BrainCircuit, label: "Machine Learning", desc: "Designing predictive models and intelligent algorithms" },
  { icon: Database, label: "Data Analytics", desc: "Turning raw data into actionable insights" },
  { icon: Lightbulb, label: "Problem Solving", desc: "Tackling complex challenges with innovative solutions" },
];

const AboutSection = () => (
  <section id="about" className="py-20 relative z-10">
    <div className="container mx-auto px-4">
      <SectionTitle title="About Me" />
      <div className="max-w-3xl mx-auto mb-12">
        <ScrollReveal>
          <div className="glass rounded-2xl p-8 space-y-4 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
            <p className="text-muted-foreground leading-relaxed text-lg text-justify relative z-10">
              I'm <span className="text-foreground font-semibold">Kaushal Kishor</span>, an aspiring Data Scientist and a B.Tech Computer Science Engineering student at Lovely Professional University, specializing with a minor in Data Science. My academic and project journey is deeply focused on transforming raw, complex data into strategic insights.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg text-justify relative z-10">
              Passionate about machine learning, predictive analytics, and statistical modeling, I am constantly exploring innovative algorithms to solve real-world problems. Whether it's building intelligent end-to-end pipelines or visualizing data trends, my goal is to leverage data science to drive impactful, data-informed decisions.
            </p>
          </div>
        </ScrollReveal>
      </div>
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {highlights.map((h, i) => (
          <ScrollReveal key={h.label} delay={i * 0.1}>
            <div className="glass rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300 group">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary/20 via-primary/10 to-transparent flex items-center justify-center mx-auto mb-4 group-hover:from-primary/30 transition-colors">
                <h.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">{h.label}</h3>
              <p className="text-sm text-muted-foreground">{h.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
