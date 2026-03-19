import SectionTitle from "./SectionTitle";
import ScrollReveal from "./ScrollReveal";
import { Award } from "lucide-react";

const certs = [
  {
    name: "ChatGPT Prompt Engineering – Generative AI & LLM",
    link: "https://drive.google.com/file/d/1Kur7y9-KdEJ-JnR4Gh5cF9bfvFAQMgV9/view?usp=sharing"
  },
  {
    name: "Cloud Computing – NPTEL",
    link: "https://drive.google.com/file/d/1tFVHjAV-AKYYQhAs4x6H9Ux823_lyTWh/view?usp=sharing"
  },
  {
    name: "Responsive Web Design – freeCodeCamp",
    link: "https://drive.google.com/file/d/1UqWo5gElmBHR1-RAn-enInzUyr3Fc86i/view?usp=sharing"
  },
];

const CertificationsSection = () => (
  <section id="certifications" className="py-20 relative z-10 overflow-hidden">
    <div className="container mx-auto px-4">
      <SectionTitle title="Certifications" />
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certs.map((c, i) => {
          const isAI = c.name.includes("ChatGPT");
          const isCloud = c.name.includes("Cloud");
          const imageUrl = isAI ? "/cert_ai.jpg" : isCloud ? "/cert_cloud.jpg" : "/cert_web.jpg";

          const Content = (
            <div className="group relative glass rounded-3xl p-8 h-[300px] flex flex-col justify-end overflow-hidden transition-all duration-500 border border-white/5 hover:border-primary/40 hover:scale-[1.02] shadow-2xl">
              {/* Background Image Container */}
              <div className="absolute inset-0 z-0 bg-black/60">
                <img 
                  src={imageUrl} 
                  alt="Certificate Background" 
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-all duration-1000 animate-slow-pan scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-transparent" />
              </div>

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-4 backdrop-blur-md shadow-xl group-hover:bg-primary/40 transition-colors duration-300">
                  <Award className="w-6 h-6 text-primary animate-pulse" />
                </div>
                <h3 className="font-black text-xl text-white drop-shadow-2xl leading-tight group-hover:text-primary transition-colors tracking-tight">
                  {c.name}
                </h3>
              </div>

              {/* Premium Shimmer Sweep */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-primary/10 to-transparent -translate-x-full group-hover:animate-shimmer-sweep" />
            </div>
          );

          return (
            <ScrollReveal key={c.name} delay={i * 0.1}>
              {c.link ? (
                <a href={c.link} target="_blank" rel="noopener noreferrer" className="block">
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

export default CertificationsSection;
