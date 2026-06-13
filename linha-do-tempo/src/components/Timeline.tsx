import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const timelineData = [
  {
    era: "Antes de 1970",
    title: "O Passado: Manejo Inadequado",
    content: "O revolvimento excessivo do solo deixava a terra nua e exposta ao sol e às chuvas fortes. Sem cobertura vegetal, a erosão era severa — a camada fértil era lavada, os nutrientes se esgotavam e a terra se degradava safra após safra. A agricultura era extrativista, sem pensar no amanhã.",
    image: "/images/past.png",
    align: "left"
  },
  {
    era: "Hoje",
    title: "O Presente: Práticas Sustentáveis",
    content: "A revolução começou com o Plantio Direto (plantar sobre a palha sem arar o solo, preservando estrutura e umidade), os Bioinsumos (bactérias e fungos benéficos que fixam nitrogênio e protegem raízes, substituindo fertilizantes químicos) e o Controle Biológico (vespinhas Trichogramma que parasitam ovos de pragas, eliminando o uso de defensivos).",
    image: "/images/present.png",
    align: "right"
  },
  {
    era: "Amanhã",
    title: "O Futuro: Tecnologia Digital e Energia Limpa",
    content: "Drones com Inteligência Artificial mapeiam campos com precisão, detectando focos de pragas antes que se espalhem, para que os insumos sejam aplicados apenas onde necessário — desperdício zero. Além disso, o Biogás e Biometano são produzidos a partir de esterco e resíduos, transformando sobras em energia limpa que alimenta a própria fazenda.",
    image: "/images/future.png",
    align: "left"
  }
];

function TimelineCard({ item, index }: { item: typeof timelineData[0], index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px 0px" });
  const isEven = index % 2 === 0;

  return (
    <div 
      ref={ref}
      className={`relative flex flex-col md:flex-row items-center justify-between w-full mb-24 last:mb-0 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
    >
      {/* Center Line Node */}
      <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center justify-center z-10">
        <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-background border-2 border-primary" />
      </div>

      {/* Content */}
      <motion.div 
        className={`w-full md:w-5/12 ${isEven ? 'md:pr-12 lg:pr-16 text-left md:text-right' : 'md:pl-12 lg:pl-16 text-left'}`}
        initial={{ opacity: 0, y: 50, x: isEven ? -20 : 20 }}
        animate={isInView ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y: 50, x: isEven ? -20 : 20 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 text-primary text-sm font-semibold tracking-wider mb-4 bg-primary/10">
          {item.era}
        </div>
        <h3 className="text-2xl md:text-3xl font-serif mb-4 text-foreground">{item.title}</h3>
        <p className="text-muted-foreground leading-relaxed text-lg">{item.content}</p>
      </motion.div>

      {/* Image */}
      <motion.div 
        className={`w-full md:w-5/12 mt-8 md:mt-0 ${isEven ? 'md:pl-12 lg:pl-16' : 'md:pr-12 lg:pr-16'}`}
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.95 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-square lg:aspect-[4/3] shadow-2xl border border-card-border group">
          <div className="absolute inset-0 bg-primary/10 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500 z-10" />
          <img 
            src={item.image} 
            alt={item.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </motion.div>
    </div>
  );
}

export function Timeline() {
  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">A Jornada da Agricultura</h2>
        <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
      </div>

      <div className="relative">
        {/* Center Line */}
        <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-0.5 bg-card-border -translate-x-1/2 hidden md:block" />
        
        <div className="space-y-12 md:space-y-0">
          {timelineData.map((item, index) => (
            <TimelineCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
