import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Timeline } from "@/components/Timeline";
import { Quiz } from "@/components/Quiz";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/80 backdrop-blur-lg border-b border-white/5 py-4 shadow-lg" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center">
            <span className="font-serif text-xl md:text-2xl font-bold tracking-wide text-foreground">
              Lavoura<span className="text-primary italic">Sustentável</span>
            </span>
          </div>
          <div className="flex items-center space-x-6 md:space-x-8 text-sm md:text-base font-medium">
            <button 
              onClick={() => scrollTo("timeline")} 
              className="text-foreground hover:text-primary transition-colors uppercase tracking-widest"
              data-testid="nav-timeline"
            >
              Linha do Tempo
            </button>
            <button 
              onClick={() => scrollTo("quiz")} 
              className="text-foreground hover:text-primary transition-colors uppercase tracking-widest"
              data-testid="nav-quiz"
            >
              Quiz
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero.png" 
            alt="Vast modern Brazilian agricultural field with precision farming equipment" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background z-10" />
        </div>
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground leading-tight mb-6">
              A Evolução da <br/>
              <span className="text-primary italic">Lavoura Sustentável</span>
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <p className="text-xl md:text-2xl text-foreground/90 font-light mb-10 max-w-2xl mx-auto">
              Uma jornada do passado ao futuro da agricultura brasileira
            </p>
            
            <Button 
              onClick={() => scrollTo("timeline")}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 rounded-full text-lg transition-transform hover:scale-105"
              data-testid="button-explore"
            >
              Explorar História
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section id="timeline" className="relative z-10 bg-background pt-12 pb-24">
        <Timeline />
      </section>

      {/* Quiz Section */}
      <section id="quiz" className="relative py-32 px-4 sm:px-6">
        <div className="absolute inset-0 bg-primary/5 opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Quiz de Conhecimento</h2>
          <p className="text-lg md:text-xl text-muted-foreground">Teste o que você aprendeu sobre a evolução da lavoura sustentável</p>
        </div>
        
        <div className="relative z-10">
          <Quiz />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-white/10 py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <span className="font-serif text-xl font-bold tracking-wide text-foreground mb-4 md:mb-0">
            Lavoura<span className="text-primary italic">Sustentável</span>
          </span>
          <div className="text-muted-foreground text-sm text-center md:text-right">
            <p>Educação Agrícola Sustentável</p>
            <p className="mt-1">&copy; 2026. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
