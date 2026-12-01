import { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORE_INFO } from '../data/storeData';

gsap.registerPlugin(ScrollTrigger);

export default function VarietyExperience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(leftColRef.current, {
        y: -30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(rightColRef.current, {
        y: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const highlights = [
    {
      title: 'Papelaria & Escrita',
      desc: 'Canetas hidrográficas, lápis grafite, borrachas divertidas, corretivos e cadernos de todas as marcas e gramaturas.',
      icon: '✒️'
    },
    {
      title: 'Material Escolar Completo',
      desc: 'Listas escolares atendidas com agilidade e os melhores preços e marcas recomendadas pelos colégios de Mogi das Cruzes.',
      icon: '🎒'
    },
    {
      title: 'Brinquedos & Lazer',
      desc: 'Opções criativas, jogos de tabuleiro, brinquedos educativos e recreativos para presentear e divertir.',
      icon: '🧩'
    },
    {
      title: 'Artigos de Bazar & Presentes',
      desc: 'Utilidades práticas para o dia a dia, embalagens de presente, artigos de festa e novidades constantes.',
      icon: '🎁'
    }
  ];

  return (
    <section ref={sectionRef} id="variety" className="py-24 lg:py-32 bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 text-white relative overflow-hidden">
      {/* Ambient background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Visual Collage with Parallax */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div ref={leftColRef} className="space-y-4">
              <div className="rounded-3xl overflow-hidden shadow-2xl h-64 border border-white/10 group">
                <img 
                  src="https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=800" 
                  alt="Papelaria e Materiais" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="rounded-3xl overflow-hidden shadow-2xl h-48 border border-white/10 group">
                <img 
                  src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800" 
                  alt="Cadernos e Escrita" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>

            <div ref={rightColRef} className="space-y-4 pt-12">
              <div className="rounded-3xl overflow-hidden shadow-2xl h-48 border border-white/10 group">
                <img 
                  src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&q=80&w=800" 
                  alt="Brinquedos e Jogos" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="rounded-3xl overflow-hidden shadow-2xl h-64 border border-white/10 group">
                <img 
                  src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800" 
                  alt="Mochilas e Estojos" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
          </div>

          {/* Right Text Content with new title */}
          <div className="lg:col-span-6 space-y-8">
            <div className="inline-flex items-center gap-2 bg-blue-900/60 border border-blue-500/40 px-4 py-1.5 rounded-full text-amber-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Universo Creativo</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold font-outfit tracking-tight leading-tight">
              Tudo para <span className="text-amber-300">criar,</span> <span className="text-cyan-400">estudar</span> e <span className="text-emerald-400">organizar.</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Um universo de possibilidades para acompanhar sua rotina, despertar a criatividade e facilitar o dia a dia na <strong className="text-white">{STORE_INFO.name}</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {highlights.map((item, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-all hover:scale-[1.02]">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="text-white font-bold font-outfit text-lg mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-4">
              <a
                href={`${STORE_INFO.whatsappUrl}?text=Olá,%20gostaria%20de%20consultar%20a%20disponibilidade%20de%20produtos%20na%20Bazar%20e%20Papelaria%20Maricá.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-bold px-8 py-4 rounded-2xl shadow-xl shadow-amber-500/25 hover:from-amber-300 hover:to-yellow-400 transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2"
              >
                <span>Falar com Atendimento</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
