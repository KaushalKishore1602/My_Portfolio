import SectionTitle from "./SectionTitle";
import ScrollReveal from "./ScrollReveal";
import { BarChart3, Network, BrainCircuit } from "lucide-react";

const projects = [
  {
    icon: BarChart3,
    title: "Electric Vehicle Population Analysis Dashboard",
    image: "/projects/ev_dashboard.png",
    description:
      "Developed an interactive EV population analysis dashboard using Excel and advanced data visualization techniques to analyze EV adoption trends and market insights.",
    tech: ["Microsoft Excel", "PivotTables", "Data Visualization"],
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7400820931620741120/"
  },
  {
    icon: Network,
    title: "Graph Simulator for Resource Allocation Graph (RAG)",
    image: "/projects/rag_simulator.png",
    description:
      "Developed a Python-based graph simulator using NetworkX, Tkinter, and Matplotlib to visualize resource allocation graphs and detect deadlocks using wait-for graph analysis.",
    tech: ["Python", "NetworkX", "Tkinter", "Matplotlib"],
    link: "https://github.com/KaushalKishore1602/Graphical-Simulator-for-Resource-Allocation-Graphs-"
  },
  {
    icon: BrainCircuit,
    title: "Air Quality Prediction & Analysis Web App",
    image: "/projects/air_quality.png",
    description: "Built a complete end-to-end Machine Learning web application using Flask for analyzing and predicting Air Quality Levels based on real-world environmental data using K-Means Clustering, Decision Trees, and KNN Classifiers.",
    tech: ["Python", "Machine Learning", "Flask", "Data Analytics"],
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7405301152596135936/"
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-20 relative z-10 overflow-hidden">
    <div className="container mx-auto px-4">
      <SectionTitle title="Projects" subtitle="Some things I've built" />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.map((p, i) => {
          const Content = (
            <div className={`glass rounded-2xl overflow-hidden h-full group ${p.link ? 'hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 border border-white/10' : ''}`}>
              {/* Image Container with Running Mode Animation */}
              <div className="relative h-48 overflow-hidden border-b border-white/10">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ 
                    backgroundImage: `url(${p.image})`,
                    animation: "running-mode 20s linear infinite alternate"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                
                {/* Icon Overlay */}
                <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-primary/20 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-primary/40 transition-colors duration-300">
                  <p.icon className="w-6 h-6 text-primary" />
                </div>
              </div>

              {/* Text Content */}
              <div className="p-6">
                <h3 className={`text-xl font-bold mb-3 ${p.link ? 'group-hover:text-primary transition-colors duration-300' : ''}`}>
                  {p.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed text-sm line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {p.tech.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full bg-primary/5 text-primary/80 text-[10px] font-semibold border border-primary/10 group-hover:bg-primary/10 transition-colors duration-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* Decorative Shimmer Effect */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer-sweep" />
            </div>
          );
          
          return (
            <ScrollReveal key={p.title} delay={i * 0.15}>
              {p.link ? (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="block h-full cursor-pointer">
                  {Content}
                </a>
              ) : (
                <div className="h-full">{Content}</div>
              )}
            </ScrollReveal>
          );
        })}
      </div>
    </div>
    
    {/* Global Animation Styles */}
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes running-mode {
        0% { background-position: 0% 50%; }
        100% { background-position: 100% 50%; }
      }
      .group:hover .group-hover\\:animate-shimmer-sweep {
        animation: shimmer-sweep 2s infinite;
      }
      @keyframes shimmer-sweep {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
    `}} />
  </section>
);

export default ProjectsSection;
