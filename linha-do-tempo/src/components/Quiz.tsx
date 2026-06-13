import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const questions = [
  {
    question: "Qual era o principal problema do revolvimento excessivo do solo no passado?",
    options: [
      { text: "Aumentava a produtividade a longo prazo", correct: false },
      { text: "Provocava erosão severa e perda de nutrientes", correct: true },
      { text: "Melhorava a estrutura do solo", correct: false },
      { text: "Reduzia a necessidade de irrigação", correct: false },
    ]
  },
  {
    question: "O que é o Plantio Direto?",
    options: [
      { text: "Plantar sementes em vasos", correct: false },
      { text: "Usar defensivos antes do plantio", correct: false },
      { text: "Plantar sobre a palha sem arar o solo", correct: true },
      { text: "Irrigar o solo antes do plantio", correct: false },
    ]
  },
  {
    question: "Os Bioinsumos são compostos principalmente de:",
    options: [
      { text: "Fertilizantes químicos sintéticos", correct: false },
      { text: "Bactérias e fungos benéficos", correct: true },
      { text: "Pesticidas naturais concentrados", correct: false },
      { text: "Minérios e compostos inorgânicos", correct: false },
    ]
  },
  {
    question: "Como as vespinhas Trichogramma combatem as pragas?",
    options: [
      { text: "Atacando as lagartas adultas diretamente", correct: false },
      { text: "Liberando toxinas no solo", correct: false },
      { text: "Parasitando os ovos das lagartas antes que eclodam", correct: true },
      { text: "Competindo por alimento com as pragas", correct: false },
    ]
  },
  {
    question: "O que os Drones com IA fazem nas lavouras do futuro?",
    options: [
      { text: "Colhem as safras automaticamente", correct: false },
      { text: "Mapeiam pragas com precisão, evitando desperdício de insumos", correct: true },
      { text: "Irrigam todas as áreas de forma igual", correct: false },
      { text: "Substituem totalmente os agricultores", correct: false },
    ]
  },
  {
    question: "O Biogás/Biometano é produzido a partir de:",
    options: [
      { text: "Painéis solares instalados na propriedade", correct: false },
      { text: "Turbinas eólicas de pequeno porte", correct: false },
      { text: "Esterco de animais e resíduos orgânicos da fazenda", correct: true },
      { text: "Combustível fóssil refinado localmente", correct: false },
    ]
  }
];

export function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleOptionClick = (index: number, isCorrect: boolean) => {
    if (isAnswered) return;
    
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedOption(null);
        setIsAnswered(false);
      } else {
        setShowResults(true);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  const getResultMessage = () => {
    if (score === 6) return "Especialista em Lavoura Sustentável! Parabéns!";
    if (score >= 4) return "Excelente! Você domina bem o assunto!";
    if (score >= 2) return "Bom esforço! Revise a linha do tempo e tente novamente.";
    return "Continue aprendendo! A jornada do conhecimento nunca termina.";
  };

  return (
    <div className="w-full max-w-2xl mx-auto glass-card rounded-2xl overflow-hidden p-6 md:p-8">
      <AnimatePresence mode="wait">
        {!showResults ? (
          <motion.div
            key="quiz-question"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-primary font-medium tracking-wider uppercase">
                  Pergunta {currentQuestionIndex + 1} de {questions.length}
                </span>
              </div>
              <div className="w-full bg-card-border rounded-full h-1.5 mb-6">
                <div 
                  className="bg-primary h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
              <h3 className="text-xl md:text-2xl font-serif text-foreground mb-8">
                {currentQuestion.question}
              </h3>
            </div>
            
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedOption === index;
                const isCorrect = option.correct;
                
                let buttonStyle = "bg-card/50 hover:bg-card border-card-border text-foreground";
                let icon = null;
                
                if (isAnswered) {
                  if (isCorrect) {
                    buttonStyle = "bg-emerald-900/30 border-emerald-500 text-emerald-400";
                    icon = <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
                  } else if (isSelected && !isCorrect) {
                    buttonStyle = "bg-red-900/30 border-red-500 text-red-400";
                    icon = <XCircle className="w-5 h-5 text-red-400" />;
                  } else {
                    buttonStyle = "bg-card/20 border-card-border/50 text-muted-foreground opacity-50";
                  }
                }
                
                return (
                  <button
                    key={index}
                    data-testid={`quiz-option-${index}`}
                    disabled={isAnswered}
                    onClick={() => handleOptionClick(index, isCorrect)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between group ${buttonStyle}`}
                  >
                    <span className="flex-1 pr-4">{option.text}</span>
                    {icon}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="quiz-results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-8"
          >
            <h3 className="text-3xl font-serif text-primary mb-2">Resultados</h3>
            <p className="text-5xl font-bold text-foreground mb-6">
              {score} <span className="text-2xl text-muted-foreground">/ 6</span>
            </p>
            <p className="text-xl text-foreground mb-10">
              {getResultMessage()}
            </p>
            <Button 
              onClick={restartQuiz}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 rounded-full text-lg font-medium transition-transform hover:scale-105"
              data-testid="button-restart-quiz"
            >
              Recomeçar Quiz
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
