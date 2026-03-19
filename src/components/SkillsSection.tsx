import SectionTitle from "./SectionTitle";
import ScrollReveal from "./ScrollReveal";
import { Code, Globe, BookOpen, Database, Wrench, Users } from "lucide-react";

import { 
  SiCplusplus, 
  SiC, 
  SiPython, 
  SiNumpy, 
  SiPandas, 
  SiScikitlearn, 
  SiMysql, 
  SiGooglecolab, 
  SiJupyter
} from "react-icons/si";
import { 
  FaJava, 
  FaHtml5, 
  FaCss3Alt, 
  FaChartLine, 
  FaChartBar, 
  FaGithub, 
  FaBrain, 
  FaLightbulb, 
  FaSync, 
  FaRocket,
  FaFileExcel,
  FaChartPie
} from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";

const categories = [
  {
    icon: Code,
    title: "Programming Languages",
    skills: [
      { name: "C++", Icon: SiCplusplus, url: "https://drive.google.com/file/d/1QvWAyINMWXGsND6NHzXG9-56efC7IMo3/view?usp=sharing" },
      { name: "C", Icon: SiC, url: "https://drive.google.com/file/d/1QvWAyINMWXGsND6NHzXG9-56efC7IMo3/view?usp=sharing" },
      { name: "Python", Icon: SiPython },
      { name: "Java", Icon: FaJava, url: "https://drive.google.com/file/d/1fGFYLYURYGA8mmjW1T_3ctaF1zpCkaj3/view?usp=sharing" }
    ],
  },
  {
    icon: Globe,
    title: "Web Technologies",
    skills: [
      { name: "HTML", Icon: FaHtml5 },
      { name: "CSS", Icon: FaCss3Alt }
    ],
  },
  {
    icon: BookOpen,
    title: "Libraries / Frameworks",
    skills: [
      { name: "NumPy", Icon: SiNumpy, url: "https://numpy.org/doc/stable/user/quickstart.html" },
      { name: "Pandas", Icon: SiPandas, url: "https://pandas.pydata.org/docs/user_guide/10min.html" },
      { name: "Matplotlib", Icon: FaChartLine, url: "https://matplotlib.org/stable/tutorials/introductory/sample_plots.html" },
      { name: "Seaborn", Icon: FaChartBar, url: "https://seaborn.pydata.org/examples/index.html" },
      { name: "Scikit-learn", Icon: SiScikitlearn, url: "https://scikit-learn.org/stable/auto_examples/index.html" }
    ],
  },
  {
    icon: Database,
    title: "Database",
    skills: [
      { name: "MySQL", Icon: SiMysql }
    ],
  },
  {
    icon: Wrench,
    title: "Tools",
    skills: [
      { name: "VS Code", Icon: VscVscode },
      { name: "Google Colab", Icon: SiGooglecolab },
      { name: "GitHub", Icon: FaGithub },
      { name: "Jupyter Notebook", Icon: SiJupyter },
      { name: "Microsoft Excel", Icon: FaFileExcel },
      { name: "Power BI", Icon: FaChartPie }
    ],
  },
  {
    icon: Users,
    title: "Soft Skills",
    skills: [
      { name: "Problem Solving", Icon: FaBrain },
      { name: "Critical Thinking", Icon: FaLightbulb },
      { name: "Adaptability", Icon: FaSync },
      { name: "Quick Learning", Icon: FaRocket }
    ],
  },
];

const SkillsSection = () => {
  const getCategoryImage = (title: string) => {
    switch (title) {
      case "Programming Languages": return "/skill_prog.jpg";
      case "Web Technologies": return "/skill_web.jpg";
      case "Libraries / Frameworks": return "/skill_libs.jpg";
      case "Database": return "/skill_db.jpg";
      case "Tools": return "/skill_tools.jpg";
      case "Soft Skills": return "/skill_soft.jpg";
      default: return "/skill_prog.jpg";
    }
  };

  return (
    <section id="skills" className="py-24 relative z-10 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10" />

      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-primary to-white/70">
              Technical Arsenal
            </h2>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full shadow-[0_0_15px_rgba(var(--primary),0.5)]" />
            <p className="text-white/60 text-lg mt-6 font-medium max-w-2xl mx-auto italic">
              "Mastering the tools of creation, from foundational logic to modern interfaces."
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.title} delay={i * 0.08}>
              <div className="group relative glass rounded-[30px] p-6 h-[300px] flex flex-col justify-end overflow-hidden transition-all duration-700 border border-white/5 hover:border-primary/40 hover:scale-[1.02] shadow-2xl hover:shadow-primary/20">
                {/* Dynamic Background Image Section */}
                <div className="absolute inset-0 z-0 bg-black/75">
                  <img 
                    src={getCategoryImage(cat.title)} 
                    alt={cat.title} 
                    className="w-full h-full object-cover opacity-25 group-hover:opacity-45 transition-all duration-1000 animate-slow-pan scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-black/50 to-transparent" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center backdrop-blur-xl shadow-2xl group-hover:bg-primary/40 transition-all duration-500 group-hover:rotate-3">
                      <cat.icon className="w-6 h-6 text-primary animate-pulse" />
                    </div>
                    <h3 className="text-xl font-black text-white group-hover:text-primary transition-colors tracking-tight italic uppercase">
                      {cat.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((s) => {
                      const content = (
                        <span
                          className="group/skill flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/50 backdrop-blur-md border border-white/5 text-xs font-bold text-white/90 hover:border-primary/50 hover:bg-primary/10 hover:text-white transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
                        >
                          <s.Icon className="w-3.5 h-3.5 text-primary transition-transform duration-300 group-hover/skill:scale-110 group-hover/skill:drop-shadow-[0_0_5px_hsla(var(--primary),0.8)]" />
                          {s.name}
                        </span>
                      );
                      
                      if (s.url) {
                        return (
                          <a 
                            key={s.name} 
                            href={s.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="cursor-pointer"
                            title={`View ${s.name} Certificate`}
                          >
                            {content}
                          </a>
                        );
                      }
                      
                      return <div key={s.name}>{content}</div>;
                    })}
                  </div>
                </div>

                {/* Premium Shimmer Sweep Animation */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-primary/10 to-transparent -translate-x-full group-hover:animate-shimmer-sweep" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes slow-pan {
          0% { transform: scale(1.1) translate(0, 0); }
          50% { transform: scale(1.15) translate(-2%, -2%); }
          100% { transform: scale(1.1) translate(0, 0); }
        }
        .animate-slow-pan {
          animation: slow-pan 20s ease-in-out infinite;
        }
        @keyframes shimmer-sweep {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer-sweep {
          animation: shimmer-sweep 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default SkillsSection;
