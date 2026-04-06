import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Info, ArrowRight, RotateCcw } from 'lucide-react';

type Segment = 
  | { type: 'text'; text: string }
  | { type: 'dropzone'; id: string; correct: boolean; result?: string }
  | { type: 'pronoun' };

type QuestionDef = {
  id: number;
  title: string;
  subtitle: string;
  translation: string;
  designIntent?: string;
  options: string[];
  correctPronoun: string;
  
  state0: {
    parts: (
      | { type: 'text'; text: string }
      | { type: 'do'; text: string }
    )[];
  };
  
  state1: {
    parts: Segment[];
  };
};

const questions: QuestionDef[] = [
  {
    id: 1,
    title: "Regla de anteposición con un solo verbo",
    subtitle: "Principiante / Masculino singular",
    translation: "Javier invita a Enrique a cenar.",
    options: ["la", "lo", "los"],
    correctPronoun: "lo",
    state0: {
      parts: [
        { type: 'text', text: "Javier invita " },
        { type: 'do', text: "a Enrique" },
        { type: 'text', text: " a cenar." }
      ]
    },
    state1: {
      parts: [
        { type: 'dropzone', id: 'w1', correct: false },
        { type: 'text', text: "Javier" },
        { type: 'dropzone', id: 'c1', correct: true, result: "Javier lo invita a cenar." },
        { type: 'text', text: "invita" },
        { type: 'dropzone', id: 'w2', correct: false },
        { type: 'pronoun' },
        { type: 'dropzone', id: 'w3', correct: false },
        { type: 'text', text: "a" },
        { type: 'dropzone', id: 'w4', correct: false },
        { type: 'text', text: "cenar." },
        { type: 'dropzone', id: 'w5', correct: false }
      ]
    }
  },
  {
    id: 2,
    title: "Concordancia de género y número",
    subtitle: "Intermedio / Femenino singular",
    translation: "Enrique paga la cena.",
    designIntent: "Permite al estudiante identificar rápidamente el pronombre 'la' a través de la terminación 'a' del sustantivo 'la cena', reforzando la conciencia de concordancia de género y número.",
    options: ["lo", "la", "las"],
    correctPronoun: "la",
    state0: {
      parts: [
        { type: 'text', text: "Enrique paga " },
        { type: 'do', text: "la cena" },
        { type: 'text', text: "." }
      ]
    },
    state1: {
      parts: [
        { type: 'dropzone', id: 'w1', correct: false },
        { type: 'text', text: "Enrique" },
        { type: 'dropzone', id: 'c1', correct: true, result: "Enrique la paga." },
        { type: 'text', text: "paga" },
        { type: 'dropzone', id: 'w2', correct: false },
        { type: 'pronoun' },
        { type: 'dropzone', id: 'w3', correct: false },
        { type: 'text', text: "." }
      ]
    }
  },
  {
    id: 3,
    title: "Doble opción de posición en perífrasis verbales",
    subtitle: "Avanzado / Femenino singular",
    translation: "¿Quieres pedir la sopa de marisco?",
    options: ["la"],
    correctPronoun: "la",
    state0: {
      parts: [
        { type: 'text', text: "¿Quieres pedir " },
        { type: 'do', text: "la sopa de marisco" },
        { type: 'text', text: "?" }
      ]
    },
    state1: {
      parts: [
        { type: 'text', text: "¿" },
        { type: 'dropzone', id: 'c1', correct: true, result: "¿La quieres pedir?" },
        { type: 'text', text: "quieres" },
        { type: 'dropzone', id: 'w1', correct: false },
        { type: 'text', text: "pedir" },
        { type: 'dropzone', id: 'c2', correct: true, result: "¿Quieres pedirla?" },
        { type: 'pronoun' },
        { type: 'dropzone', id: 'w2', correct: false },
        { type: 'text', text: "?" }
      ]
    }
  },
  {
    id: 4,
    title: "Desplazamiento en la estructura 'ir a + infinitivo'",
    subtitle: "Lógica / Masculino singular",
    translation: "Javier va a celebrar su cumpleaños.",
    designIntent: "Muestra la flexibilidad del pronombre en la estructura de futuro próximo (ir a + inf.).",
    options: ["lo", "los", "la"],
    correctPronoun: "lo",
    state0: {
      parts: [
        { type: 'text', text: "Javier va a celebrar " },
        { type: 'do', text: "su cumpleaños" },
        { type: 'text', text: "." }
      ]
    },
    state1: {
      parts: [
        { type: 'dropzone', id: 'w1', correct: false },
        { type: 'text', text: "Javier" },
        { type: 'dropzone', id: 'c1', correct: true, result: "Javier lo va a celebrar." },
        { type: 'text', text: "va" },
        { type: 'dropzone', id: 'w2', correct: false },
        { type: 'text', text: "a" },
        { type: 'dropzone', id: 'w3', correct: false },
        { type: 'text', text: "celebrar" },
        { type: 'dropzone', id: 'c2', correct: true, result: "Javier va a celebrarlo." },
        { type: 'pronoun' },
        { type: 'dropzone', id: 'w4', correct: false },
        { type: 'text', text: "." }
      ]
    }
  },
  {
    id: 5,
    title: "Uso del plural en 'tener que + infinitivo'",
    subtitle: "Desafío / Masculino plural",
    translation: "Nosotros tenemos que lavar los platos.",
    designIntent: "Introduce la forma plural (los) y repite la regla de doble posición en la perífrasis de obligación (tener que + inf.), completando la transición del singular al plural.",
    options: ["lo", "los", "las"],
    correctPronoun: "los",
    state0: {
      parts: [
        { type: 'text', text: "Nosotros tenemos que lavar " },
        { type: 'do', text: "los platos" },
        { type: 'text', text: "." }
      ]
    },
    state1: {
      parts: [
        { type: 'dropzone', id: 'w1', correct: false },
        { type: 'text', text: "Nosotros" },
        { type: 'dropzone', id: 'c1', correct: true, result: "Nosotros los tenemos que lavar." },
        { type: 'text', text: "tenemos" },
        { type: 'dropzone', id: 'w2', correct: false },
        { type: 'text', text: "que" },
        { type: 'dropzone', id: 'w3', correct: false },
        { type: 'text', text: "lavar" },
        { type: 'dropzone', id: 'c2', correct: true, result: "Nosotros tenemos que lavarlos." },
        { type: 'pronoun' },
        { type: 'dropzone', id: 'w4', correct: false },
        { type: 'text', text: "." }
      ]
    }
  }
];

const DraggableItem: React.FC<{ text: string, onDrop: (text: string, dropzoneId: string, isCorrect?: boolean, result?: string) => void, onDragStart?: () => void, className?: string }> = ({ text, onDrop, onDragStart, className }) => {
  return (
    <motion.div
      drag
      dragSnapToOrigin
      onDragStart={onDragStart}
      whileDrag={{ scale: 1.1, zIndex: 50, boxShadow: "0px 10px 20px rgba(0,0,0,0.15)" }}
      onDragEnd={(e, info) => {
        let clientX = 0;
        let clientY = 0;
        
        if ('touches' in e && (e as TouchEvent).changedTouches && (e as TouchEvent).changedTouches.length > 0) {
          clientX = (e as TouchEvent).changedTouches[0].clientX;
          clientY = (e as TouchEvent).changedTouches[0].clientY;
        } else if ('clientX' in e) {
          clientX = (e as MouseEvent).clientX;
          clientY = (e as MouseEvent).clientY;
        } else {
          clientX = info.point.x;
          clientY = info.point.y;
        }
        
        const target = e.target as HTMLElement;
        const originalVisibility = target.style.visibility;
        target.style.visibility = 'hidden';
        
        const elementBelow = document.elementFromPoint(clientX, clientY);
        
        target.style.visibility = originalVisibility;

        const dropzone = elementBelow?.closest('[data-dropzone]');
        if (dropzone) {
          const dropzoneId = dropzone.getAttribute('data-dropzone');
          const isCorrect = dropzone.getAttribute('data-correct') === 'true';
          const result = dropzone.getAttribute('data-result') || undefined;
          if (dropzoneId) {
            onDrop(text, dropzoneId, isCorrect, result);
          }
        } else {
          onDrop(text, '', false);
        }
      }}
      className={`inline-flex items-center justify-center font-bold rounded-lg shadow-sm cursor-grab active:cursor-grabbing touch-none ${className}`}
    >
      {text}
    </motion.div>
  );
};

const QuestionView: React.FC<{ question: QuestionDef }> = ({ question }) => {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [selectedPronoun, setSelectedPronoun] = useState<string | null>(null);
  const [finalResult, setFinalResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dropStatus, setDropStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const handleDropStep0 = (pronoun: string, dropzoneId: string) => {
    if (dropzoneId === 'do') {
      if (pronoun === question.correctPronoun) {
        setSelectedPronoun(pronoun);
        setStep(1);
        setError(null);
      } else {
        setError(`El pronombre ${pronoun} es incorrecto, presta atención a la concordancia de género y número.`);
      }
    }
  };

  const handleDropStep1 = (pronoun: string, dropzoneId: string, isCorrect?: boolean, result?: string) => {
    if (dropzoneId === '') {
      setDropStatus('wrong');
      setError("¡Por favor, arrastra el pronombre a alguna posición en la oración!");
      return;
    }

    if (isCorrect && result) {
      setDropStatus('correct');
      setFinalResult(result);
      setStep(2);
      setError(null);
    } else {
      setDropStatus('wrong');
      setError("¡Posición incorrecta, inténtalo de nuevo!");
    }
  };

  const handleDragStart = () => {
    if (dropStatus === 'wrong') {
      setDropStatus('idle');
      setError(null);
    }
  };

  const reset = () => {
    setStep(0);
    setSelectedPronoun(null);
    setFinalResult(null);
    setError(null);
    setDropStatus('idle');
  };

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <h2 className="text-xl font-bold text-slate-800">{question.title}</h2>
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-semibold">
            {question.subtitle}
          </span>
        </div>
        <p className="text-slate-500 text-sm">{question.translation}</p>
      </div>

      <div className="min-h-[200px] flex flex-col items-center justify-center bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 p-8 mb-8 relative">
        
        {step === 0 && (
          <div className="text-2xl md:text-3xl font-medium text-slate-700 leading-relaxed text-center">
            {question.state0.parts.map((part, i) => {
              if (part.type === 'text') return <span key={i}>{part.text}</span>;
              if (part.type === 'do') return (
                <span 
                  key={i} 
                  data-dropzone="do" 
                  className="inline-block px-3 py-1 mx-1 border-2 border-dashed border-amber-400 bg-amber-50 text-amber-700 rounded-lg transition-colors"
                >
                  {part.text}
                </span>
              );
            })}
          </div>
        )}

        {step === 1 && (
          <motion.div 
            animate={{ 
              color: dropStatus === 'wrong' ? '#ef4444' : '#334155',
              x: dropStatus === 'wrong' ? [-10, 10, -10, 10, 0] : 0
            }}
            transition={{ duration: 0.4 }}
            className="text-2xl md:text-3xl font-medium leading-relaxed text-center flex items-center flex-wrap justify-center"
          >
            {question.state1.parts.map((part, i) => {
              if (part.type === 'text') return <span key={i} className="pointer-events-none">{part.text}</span>;
              if (part.type === 'dropzone') return (
                <span 
                  key={i} 
                  data-dropzone={part.id} 
                  data-correct={part.correct}
                  data-result={part.result}
                  className="inline-block w-10 h-16 -mx-2 align-middle z-10 relative"
                ></span>
              );
              if (part.type === 'pronoun') return (
                <DraggableItem 
                  key={i}
                  text={selectedPronoun!} 
                  onDrop={handleDropStep1}
                  onDragStart={handleDragStart}
                  className="px-4 py-1 mx-2 bg-blue-500 text-white border-2 border-blue-600"
                />
              );
            })}
          </motion.div>
        )}

        {step === 2 && finalResult && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-2xl md:text-3xl font-bold text-emerald-600 text-center"
          >
            {finalResult}
          </motion.div>
        )}

      </div>

      <div className="min-h-[100px]">
        {step === 0 && (
          <div className="flex flex-col items-center">
            <p className="text-slate-500 mb-4 font-medium">Paso 1: Arrastra el pronombre correcto para reemplazar el objeto directo resaltado en amarillo</p>
            <div className="flex gap-4">
              {question.options.map(opt => (
                <DraggableItem 
                  key={opt} 
                  text={opt} 
                  onDrop={handleDropStep0}
                  onDragStart={() => setError(null)}
                  className="px-6 py-3 bg-white border-2 border-slate-200 text-slate-700 hover:border-blue-400 hover:text-blue-600 text-lg"
                />
              ))}
            </div>
            {error && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="text-red-500 mt-4 font-medium"
              >
                {error}
              </motion.p>
            )}
          </div>
        )}

        {step === 1 && (
          <div className="flex flex-col items-center">
            <p className="text-blue-600 mb-4 font-medium flex items-center">
              <ArrowRight className="w-5 h-5 mr-2" />
              Paso 2: Arrastra el pronombre a la posición correcta en la oración
            </p>
            {error && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="text-red-500 mt-2 font-medium"
              >
                {error}
              </motion.p>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col items-center">
            <div className="flex items-center text-emerald-600 mb-4 font-bold text-lg">
              <CheckCircle2 className="w-6 h-6 mr-2" />
              ¡Respuesta correcta!
            </div>
            {question.designIntent && (
              <div className="bg-blue-50 text-blue-800 p-4 rounded-lg flex items-start max-w-lg mb-6">
                <Info className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed">{question.designIntent}</p>
              </div>
            )}
            <button 
              onClick={reset}
              className="flex items-center px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Volver a practicar este ejercicio
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      <div className="max-w-3xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Pizarra Interactiva: Pronombres de Objeto Directo</h1>
          <p className="text-slate-600">Arrastra el pronombre para reemplazar el objeto directo y muévelo a la posición correcta.</p>
        </header>
        
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
          <div className="flex border-b border-slate-100 overflow-x-auto">
            {questions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestionIndex(idx)}
                className={`flex-1 min-w-[80px] py-3 text-sm font-medium transition-colors whitespace-nowrap px-4 ${
                  currentQuestionIndex === idx 
                    ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-600' 
                    : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                Ejercicio {q.id}
              </button>
            ))}
          </div>
          
          <div className="p-6 md:p-8">
            <QuestionView key={currentQuestionIndex} question={questions[currentQuestionIndex]} />
          </div>
        </div>
      </div>
    </div>
  );
}
