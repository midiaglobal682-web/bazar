import { useEffect, useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CATEGORIES } from '../data/storeData';

gsap.registerPlugin(ScrollTrigger);

interface CategoriesProps {
  onSelectCategory: (categoryId: string) => void;
}

export default function CategoriesSection({ onSelectCategory }: CategoriesProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        
        gsap.from(card, {
          y: 50,
          opacity: 0,
          scale: 0.96,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="categories" className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Departamentos</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 font-outfit tracking-tight">
            Explore um mundo de <span className="text-blue-600">possibilidades.</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Navegue por nossas categorias e descubra produtos selecionados para todas as necessidades do seu dia a dia, estudos e lazer.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((category, index) => (
            <div
              key={category.id}
              ref={(el) => { cardsRef.current[index] = el; }}
              onClick={() => onSelectCategory(category.id)}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-200/80 flex flex-col cursor-pointer transform hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                
                {/* Badge */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-900 shadow-md">
                  {category.badge}
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs font-medium text-amber-300 block mb-1">{category.itemCount}</span>
                  <h3 className="text-2xl font-bold font-outfit">{category.name}</h3>
                </div>
              </div>

              {/* Content Description */}
              <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {category.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-blue-600 font-semibold text-sm group-hover:text-amber-600 transition-colors">
                  <span>Ver produtos da categoria</span>
                  <div className="w-8 h-8 rounded-full bg-blue-50 group-hover:bg-amber-50 flex items-center justify-center transition-colors">
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
