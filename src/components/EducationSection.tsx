import SectionTitle from "./SectionTitle";
import ScrollReveal from "./ScrollReveal";
import { GraduationCap } from "lucide-react";

const education = [
  {
    institution: "Lovely Professional University",
    degree: "B.Tech Computer Science and Engineering",
    grade: "CGPA: 7.9",
    period: "2023 – Present",
    link: "https://drive.google.com/file/d/1Yzd41Zej9HqN79CWJOR9CoGVfENPxjCW/view?usp=sharing",
  },
  {
    institution: "Gurukul Vidyapeeth",
    degree: "Intermediate",
    grade: "85%",
    period: "2020 – 2022",
  },
  {
    institution: "St Joseph's Public School",
    degree: "Matriculation",
    grade: "84%",
    period: "2019 – 2020",
  },
];

const EducationSection = () => (
  <section id="education" className="py-20 relative z-10">
    <div className="container mx-auto px-4">
      <SectionTitle title="Education" />
      <div className="max-w-3xl mx-auto relative">
        {/* Timeline line */}
        <div className="absolute left-5 top-0 bottom-0 w-px bg-primary/20" />
        <div className="space-y-8">
          {education.map((e, i) => {
            const isLPU = e.institution === "Lovely Professional University";
            const isGurukul = e.institution === "Gurukul Vidyapeeth";
            const isStJoseph = e.institution === "St Joseph's Public School";
            
            const hasImage = isLPU || isGurukul || isStJoseph;
            const imageUrl = isLPU ? "/lpu_campus.jpg" : 
                           isGurukul ? "/gurukul_campus.jpg" : 
                           "/stjoseph_campus.jpg";

            const Content = (
              <div className="flex gap-6 relative group">
                {/* Timeline dot */}
                <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center shrink-0 z-20 shadow-[0_0_15px_rgba(var(--primary),0.3)]">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                
                <div className={`glass rounded-3xl p-6 flex-1 relative overflow-hidden transition-all duration-500 border border-white/5 hover:border-primary/40 group-hover:scale-[1.01] ${hasImage ? 'min-h-[250px] flex flex-col justify-end shadow-2xl' : ''}`}>
                  {hasImage && (
                    <>
                      {/* Background Image Container with Fallback Color */}
                      <div className="absolute inset-0 z-0 bg-black/60">
                        <img 
                          src={imageUrl} 
                          alt="Campus" 
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-all duration-1000 animate-slow-pan scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-transparent" />
                      </div>
                    </>
                  )}
                  
                  <div className="relative z-10 p-2">
                    <span className="text-[10px] font-black tracking-widest uppercase text-primary px-3 py-1.5 rounded-lg bg-primary/20 border border-primary/30 backdrop-blur-md shadow-lg">
                      {e.period}
                    </span>
                    <h3 className="font-black text-2xl mt-4 text-white drop-shadow-2xl group-hover:text-primary transition-colors tracking-tight">
                      {e.institution}
                    </h3>
                    <p className="text-white/90 font-bold text-lg leading-tight mt-1">{e.degree}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-sm text-primary font-black uppercase tracking-widest bg-black/40 px-3 py-1 rounded border border-white/5">
                        {e.grade}
                      </span>
                    </div>
                  </div>

                  {/* Premium Shimmer Sweep */}
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:animate-shimmer-sweep" />
                </div>
              </div>
            );

            return (
              <ScrollReveal key={e.institution} delay={i * 0.12}>
                {e.link ? (
                  <a href={e.link} target="_blank" rel="noopener noreferrer" className="block">
                    {Content}
                  </a>
                ) : (
                  Content
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </div>
    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes slow-pan {
        0% { transform: scale(1.1) translateX(0); }
        50% { transform: scale(1.1) translateX(-5%); }
        100% { transform: scale(1.1) translateX(0); }
      }
      .animate-slow-pan {
        animation: slow-pan 20s ease-in-out infinite;
      }
      @keyframes shimmer-sweep {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
    `}} />
  </section>
);

export default EducationSection;
