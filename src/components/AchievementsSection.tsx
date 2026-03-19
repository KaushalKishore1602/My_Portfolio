import SectionTitle from "./SectionTitle";
import ScrollReveal from "./ScrollReveal";
import { Trophy, Star, Award } from "lucide-react";

const AchievementsSection = () => (
  <section id="achievements" className="py-20 relative z-10 overflow-hidden">
    <div className="container mx-auto px-4">
      <SectionTitle title="Achievements" />
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <a 
            href="https://drive.google.com/file/d/1hgB6bwiokN8KxIExPIsbgKMt0eEkhRNe/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="block group relative"
          >
            {/* Background "Running Mode" Medal Effect */}
            <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500 overflow-hidden rounded-3xl bg-black/40">
              <div className="animate-medal-pan absolute inset-0 flex items-center justify-around whitespace-nowrap">
                {Array(5).fill(0).map((_, i) => (
                  <Trophy key={i} className="w-32 h-32 text-primary rotate-12 opacity-30" />
                ))}
              </div>
            </div>

            <div className="glass rounded-3xl p-10 flex flex-col md:flex-row items-center gap-10 relative z-10 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 border border-white/5 group-hover:border-primary/30">
              {/* Premium SVG Gold Trophy */}
              <div className="relative shrink-0 group-hover:scale-110 transition-transform duration-500">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-150 animate-pulse" />
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-gradient-to-br from-yellow-400 via-primary to-yellow-600 flex items-center justify-center relative shadow-2xl overflow-hidden border border-white/20">
                  <Trophy className="w-12 h-12 md:w-16 md:h-16 text-black drop-shadow-xl" />
                  
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-trophy-shimmer" />
                </div>
                
                {/* Floating Stars */}
                <Star className="absolute -top-2 -right-2 w-6 h-6 text-yellow-500 animate-bounce delay-75" />
                <Award className="absolute -bottom-2 -left-2 w-8 h-8 text-primary animate-pulse" />
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                  <span className="text-xs font-black tracking-tighter uppercase text-primary px-5 py-2 rounded-full bg-primary/10 border border-primary/20 shadow-inner inline-flex items-center gap-2">
                    <Star className="w-3 h-3 fill-primary" />
                    Elite Performance
                  </span>
                </div>
                <h3 className="text-3xl font-black mb-3 text-white tracking-tight drop-shadow-md group-hover:text-primary transition-colors">Gold Medal</h3>
                <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                  SOF International Mathematics Olympiad <br/>
                  <span className="text-primary/70 text-sm font-mono mt-1 block tracking-wider">(Class 10) – December 2019</span>
                </p>
                
                <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
                  {["Nationally Ranked", "Global Standards", "Elite Scholar"].map((tag, i) => (
                    <span key={i} className="text-[10px] uppercase font-black text-white/50 border border-white/10 px-3 py-1 rounded-md bg-white/5 group-hover:border-primary/30 group-hover:text-primary/70 transition-all">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Decorative Large Medal in Background */}
              <div className="absolute bottom-[-20%] right-[-5%] opacity-5 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none">
                <Trophy className="w-64 h-64 text-primary -rotate-12" />
              </div>
            </div>
            
            {/* Card Shimmer Sweep */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer-sweep rounded-3xl" />
          </a>
        </ScrollReveal>
      </div>
    </div>

    <style dangerouslySetInnerHTML={{ __html: `
      @keyframes medal-pan {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      .animate-medal-pan {
        animation: medal-pan 20s linear infinite;
        width: 200%;
      }
      @keyframes trophy-shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
      .group:hover .group-hover\\:animate-trophy-shimmer {
        animation: trophy-shimmer 1.5s infinite;
      }
      @keyframes shimmer-sweep {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
      .group:hover .group-hover\\:animate-shimmer-sweep {
        animation: shimmer-sweep 2s infinite;
      }
    `}} />
  </section>
);

export default AchievementsSection;
