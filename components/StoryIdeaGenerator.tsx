import React, { useState, useRef, MouseEventHandler } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { StoryIdea } from '../types';

interface StoryIdeaGeneratorProps {
  onGenerate: (theme: string) => void;
  ideas: StoryIdea[];
  isLoading: boolean;
  error: string | null;
  onIdeaClick: (prompt: string) => void;
}

const StoryIdeaGenerator: React.FC<StoryIdeaGeneratorProps> = ({ onGenerate, ideas, isLoading, error, onIdeaClick }) => {
  const [theme, setTheme] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (theme.trim()) {
      onGenerate(theme);
    }
  };

  const IdeaCard: React.FC<{ idea: StoryIdea }> = ({ idea }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-100, 100], [15, -15]);
    const rotateY = useTransform(x, [-100, 100], [-15, 15]);

    const handleMouseMove: MouseEventHandler<HTMLDivElement> = (event) => {
      const rect = cardRef.current?.getBoundingClientRect();
      if (!rect) return;
      const { width, height, left, top } = rect;
      const mouseX = event.clientX - left;
      const mouseY = event.clientY - top;
      const xPct = mouseX / width - 0.5;
      const yPct = mouseY / height - 0.5;
      x.set(xPct * 100);
      y.set(yPct * 100);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };
    
    return (
      <motion.div
        ref={cardRef}
        className="relative bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-purple-500 transition-colors duration-300 cursor-pointer"
        style={{
          transformStyle: 'preserve-3d',
          rotateX,
          rotateY,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onIdeaClick(idea.prompt)}
        title="Usar este prompt para generar una imagen"
      >
        <div style={{ transform: 'translateZ(20px)' }}>
          <h4 className="text-lg font-bold text-purple-400">{idea.title}</h4>
          <p className="text-gray-300 mt-2 text-sm">"{idea.prompt}"</p>
        </div>
      </motion.div>
    );
  };

  return (
    <section className="bg-gray-800/50 p-6 md:p-8 rounded-xl border border-gray-700">
      <h2 className="text-3xl font-bold text-center mb-4 text-purple-400">Paso 1: Generador de Ideas</h2>
      <p className="text-center text-gray-400 mb-6 max-w-2xl mx-auto">
        ¿Sin inspiración? Escribe un tema y deja que la IA genere ideas para tu próxima historia visual.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
        <input
          type="text"
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          placeholder="Ej: 'Aventura espacial', 'Misterio en el bosque'..."
          className="flex-grow bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          disabled={isLoading}
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white font-bold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generando...
            </>
          ) : (
            'Generar Ideas'
          )}
        </button>
      </form>

      {error && <p className="text-center text-red-400 mt-4">{error}</p>}

      {ideas.length > 0 && (
        <div className="mt-8">
          <h3 className="text-2xl font-semibold text-center mb-4">¡Ideas generadas! <span className="text-sm text-gray-400">(Haz clic en una para generar una imagen)</span></h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: '1000px' }}>
            {ideas.map((idea, index) => (
              <IdeaCard key={index} idea={idea} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default StoryIdeaGenerator;