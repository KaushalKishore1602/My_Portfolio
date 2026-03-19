import { Linkedin, Github, Mail } from "lucide-react";

const Footer = () => (
  <footer className="relative z-10 border-t border-border py-8">
    <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Kaushal Kishor. All rights reserved.
      </p>
      <div className="flex gap-3">
        <a href="https://www.linkedin.com/in/kaushal2824" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
          <Linkedin className="w-5 h-5" />
        </a>
        <a href="https://github.com/KaushalKishore1602" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
          <Github className="w-5 h-5" />
        </a>
        <a href="mailto:kaushalkishore2824@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
          <Mail className="w-5 h-5" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
