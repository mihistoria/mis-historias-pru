import React, { useState } from 'react';
import { Story } from './types';
import Header from './components/Header';
import StoryGallery from './components/StoryGallery';
import StoryModal from './components/StoryModal';

// Datos de ejemplo con la nueva temática
const initialStories: Story[] = [
  {
    id: 1,
    title: 'El Día que Abuelo Construyó la Casa del Árbol',
    description: `Recuerdo el verano del 95. El abuelo, con su martillo y una sonrisa, nos construyó un castillo en el roble más alto.

Pasamos tardes enteras allí, contando secretos y soñando con ser piratas. Era nuestro refugio, un lugar mágico donde el tiempo se detenía.`,
    imageUrl: 'https://placehold.co/600x400/98D8AA/4A4A4A?text=Casa+del+%C3%81rbol',
    category: 'Familia',
  },
  {
    id: 2,
    title: 'David y el Gigante Goliat',
    description: `Un joven pastor llamado David, con solo una honda y su fe en Dios, se enfrentó al gigante más temido de todos. 

Esta historia nos enseña que con valentía y confianza, podemos superar cualquier obstáculo, sin importar cuán grande parezca. ¡La fe es nuestra mayor fortaleza!`,
    imageUrl: 'https://placehold.co/600x400/80C9F8/4A4A4A?text=David+y+Goliat',
    category: 'Biblia',
  },
  {
    id: 3,
    title: 'El Amor es Paciente y Bondadoso',
    description: `Un mensaje importante de 1 Corintios 13. El amor no es envidioso ni jactancioso. 

Siempre protege, siempre confía, siempre tiene esperanza, siempre persevera. Es el regalo más grande que podemos dar y recibir.`,
    imageUrl: 'https://placehold.co/600x400/FFD166/4A4A4A?text=Coraz%C3%B3n+Bondadoso',
    category: 'Mensaje',
  },
  {
    id: 4,
    title: 'La Tarta de Manzana de la Abuela',
    description: `El olor a canela y manzanas horneadas llenaba toda la casa. La receta secreta de la abuela no estaba escrita en ningún papel, sino en sus manos y en su corazón. 

Cada bocado era un recuerdo de su amor y dedicación por la familia.`,
    imageUrl: 'https://placehold.co/600x400/FF8E8E/4A4A4A?text=Tarta+de+Manzana',
    category: 'Familia',
  },
  {
    id: 5,
    title: 'Jonás y la Gran Ballena',
    description: `Jonás intentó huir de la misión que Dios le encomendó, pero aprendió una gran lección sobre la obediencia y el perdón cuando pasó tres días dentro de un pez gigante.

Nos muestra que el plan de Dios es perfecto y que su misericordia es infinita.`,
    imageUrl: 'https://placehold.co/600x400/3CA8A0/FFFFFF?text=Jon%C3%A1s+y+la+Ballena',
    category: 'Biblia',
  },
  {
    id: 6,
    title: 'La Creación del Mundo',
    description: `En el principio, Dios creó los cielos y la tierra. Separó la luz de la oscuridad, llenó los mares de peces y el cielo de aves. 

Cada día fue una obra de arte, culminando con la creación del hombre y la mujer. ¡Qué maravilloso es nuestro mundo!`,
    imageUrl: 'https://placehold.co/600x400/78E0D9/4A4A4A?text=La+Creaci%C3%B3n',
    category: 'Biblia',
  }
];

// Nuevo componente para las tarjetas de categoría
const CategoryCard: React.FC<{ title: string; bgColor: string; icon: string; onClick: () => void }> = ({ title, bgColor, icon, onClick }) => (
  <div onClick={onClick} className="p-8 rounded-3xl text-center cursor-pointer transform hover:scale-105 transition-transform duration-300 shadow-md" style={{ backgroundColor: bgColor }}>
    <span className="text-5xl drop-shadow-sm">{icon}</span>
    <h3 className="text-2xl font-bold text-white mt-4 drop-shadow-sm">{title}</h3>
  </div>
);


const App: React.FC = () => {
  const [stories] = useState<Story[]>(initialStories);
  const [filteredStories, setFilteredStories] = useState<Story[]>(initialStories);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  
  const handleFilter = (category: Story['category'] | 'All') => {
    if (category === 'All') {
      setFilteredStories(stories);
    } else {
      setFilteredStories(stories.filter(s => s.category === category));
    }
  };

  const openModal = (story: Story) => setSelectedStory(story);
  const closeModal = () => setSelectedStory(null);

  return (
    <div className="min-h-screen text-[#4A4A4A]">
      <Header />
      <main className="container mx-auto px-6 py-12">
        {/* Sección de Bienvenida */}
        <section className="text-center">
          <h2 className="text-5xl font-bold text-[#E65252] leading-tight">Un lugar lleno de amor, fe y aventuras familiares.</h2>
          <p className="text-xl text-[#7D7D7D] mt-4 max-w-3xl mx-auto">
            Explora cuentos de nuestra familia y descubre las historias más hermosas de la Biblia, pensadas para ti.
          </p>
        </section>

        {/* Sección de Categorías */}
        <section className="my-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
             <CategoryCard title="Historias de Familia" bgColor="#FF6B6B" icon="👨‍👩‍👧‍👦" onClick={() => handleFilter('Familia')} />
             <CategoryCard title="Aventuras de la Biblia" bgColor="#4ECDC4" icon="📖" onClick={() => handleFilter('Biblia')} />
             <CategoryCard title="Mensajes de Amor" bgColor="#FFD166" icon="💖" onClick={() => handleFilter('Mensaje')} />
          </div>
           <div className="text-center mt-8">
            <button onClick={() => handleFilter('All')} className="text-[#7D7D7D] font-bold hover:text-[#4A4A4A] transition-colors py-2 px-4 rounded-full hover:bg-white/50">
              Mostrar Todas las Historias
            </button>
          </div>
        </section>

        {/* Sección de Galería */}
        <section>
          <StoryGallery stories={filteredStories} onStoryClick={openModal} />
        </section>
      </main>
      
      {selectedStory && <StoryModal story={selectedStory} onClose={closeModal} />}

      <footer className="text-center py-8 mt-12 border-t-2 border-[#F0EAD6]">
        <p className="text-[#7D7D7D]">Hecho con ❤️ para nuestra familia.</p>
      </footer>
    </div>
  );
};

export default App;