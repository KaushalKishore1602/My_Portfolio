import { useState, useEffect } from "react";
import SectionTitle from "./SectionTitle";
import ScrollReveal from "./ScrollReveal";
import { Briefcase, Code2, Terminal } from "lucide-react";

const InternshipSection = () => {
  const [displayText, setDisplayText] = useState("");
  const fullCode = `#include <iostream>
using namespace std;

class Node {
    int data;
    Node* next;
};

void insert(Node*& head, int data) {
    // Adding life to DSA...
    Node* n = new Node(data);
    n->next = head;
    head = n;
}

int main() {
    cout << "Internship @ CSE Pathshala";
    return 0;
}`;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText(fullCode.slice(0, index));
      index++;
      if (index > fullCode.length) {
        index = 0; // Reset or stop
      }
    }, 50); // Typing speed
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="internship" className="py-20 relative z-10 overflow-hidden">
      <div className="container mx-auto px-4">
        <SectionTitle title="Internship Training" />
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <a
              href="https://drive.google.com/file/d/1d_tYni3k8mGryadj_u06g1hJOLko8Pwq/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="block group relative overflow-hidden rounded-3xl border border-white/10 hover:border-primary/40 transition-all duration-500 shadow-2xl"
            >
              <div className="flex flex-col md:flex-row min-h-[500px]">
                {/* Left Side: Internship Details */}
                <div className="w-full md:w-1/2 p-8 md:p-12 relative z-20 flex flex-col justify-center bg-background/40 backdrop-blur-sm">
                  <div className="absolute -left-3 top-12 w-12 h-12 rounded-2xl bg-primary shadow-xl shadow-primary/40 flex items-center justify-center z-30 group-hover:scale-110 transition-transform duration-500">
                    <Briefcase className="w-6 h-6 text-primary-foreground" />
                  </div>
                  
                  <div className="ml-6">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-xs font-black tracking-widest uppercase text-primary px-4 py-2 rounded-lg bg-primary/20 border border-primary/30 shadow-inner">
                        June – July 2024
                      </span>
                    </div>

                    <h3 className="text-3xl font-extrabold mb-3 text-white leading-tight drop-shadow-lg">
                      Summer Internship <br/>
                      <span className="text-primary font-mono text-xl">C++ & DSA Proficiency</span>
                    </h3>
                    <p className="text-xl text-primary/90 font-bold mb-8 flex items-center gap-2">
                       CSE Pathshala 
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-glow shadow-green-500/50" />
                    </p>
                    
                    <ul className="space-y-4 text-white/90 font-medium">
                      {[
                        "Engineered a Student Record System (OOP)",
                        "Mastered Stacks, Queues, & Linked Lists",
                        "Optimized algorithms for search & sort"
                      ].map((text, i) => (
                        <li key={i} className="flex gap-4 items-start group/item">
                          <span className="text-primary mt-1 transform group-hover/item:translate-x-1 transition-transform">▹</span> 
                          <span className="group-hover/item:text-white transition-colors text-lg leading-snug">{text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Side: DSA Terminal Window (The "Active Code") */}
                <div className="relative w-full md:w-1/2 min-h-[300px] md:min-h-[500px] z-10 overflow-hidden">
                  <img 
                    src="/internship_bg.jpg" 
                    alt="Coding" 
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/40 to-transparent" />
                  
                  {/* Floating Terminal */}
                  <div className="absolute inset-4 md:inset-8 z-20 flex flex-col rounded-xl bg-black/80 border border-white/10 shadow-2xl backdrop-blur-xl group-hover:border-primary/50 transition-colors duration-500">
                    <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                      </div>
                      <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">Active DSA Environment</span>
                      <Terminal className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div className="flex-1 p-4 font-mono text-[12px] md:text-[14px] leading-relaxed text-green-400 overflow-hidden relative">
                      <div className="text-primary/60 mb-2">// Executing DSA_Training_2024...</div>
                      <div className="whitespace-pre-wrap">{displayText}</div>
                      <span className="inline-block w-2 h-4 bg-primary ml-1 animate-pulse align-middle" />
                      
                      {/* Decorative Matrix Background for Code */}
                      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.03]">
                        <div className="animate-code-scroll-slow text-[8px] text-green-500 line-clamp-none">
                          {Array(20).fill("01010101 LinkedList BinaryTree Queue Stack Recursion QuickSort MergeSort ").join(" ")}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Premium Shimmer Sweep */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:animate-shimmer-sweep" />
            </a>
          </ScrollReveal>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes code-scroll-slow {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .animate-code-scroll-slow {
          animation: code-scroll-slow 60s linear infinite;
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
};

export default InternshipSection;
