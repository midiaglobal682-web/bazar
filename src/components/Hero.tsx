import { useEffect, useRef } from 'react';
import { Sparkles, ShieldCheck, MapPin, Star } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORE_INFO } from '../data/storeData';
import { WhatsAppIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onExplore: () => void;
}

export default function Hero({ onExplore }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.from(contentRef.current.children, {
          y: 45,
          opacity: 0,
          stagger: 0.15,
          duration: 1.2,
          ease: 'power3.out',
        });
      }

      if (videoRef.current) {
        gsap.to(videoRef.current, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={heroRef} 
      id="hero" 
      className="relative min-h-[90vh] lg:min-h-[95vh] flex items-center bg-slate-950 text-white overflow-hidden py-20 lg:py-32"
    >
      {/* Background Video Layer */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <video 
          ref={videoRef}
          src="/assets/aistudio/Create_looping_video_from_image_03b86039_6466f668.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 filter brightness-[0.88]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/50 backdrop-blur-[1px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div ref={contentRef} className="lg:col-span-8 space-y-6 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-900/80 border border-blue-400/40 px-4 py-2 rounded-full text-amber-300 text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md shadow-lg">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Papelaria & Variedades em Mogi das Cruzes - SP</span>
            </div>

            {/* Main Title with expressive typography and color highlights */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-outfit leading-[1.1]">
              Tudo para sua <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-300">rotina</span> ganhar <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400">mais cor.</span>
            </h1>

            {/* Description Text */}
            <p className="text-base sm:text-xl text-slate-200 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed drop-shadow">
              Encontre inspiração, criatividade e variedade em papelaria, materiais escolares, brinquedos e artigos de bazar.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
              <button
                onClick={onExplore}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-slate-950 px-8 py-4 rounded-2xl font-bold text-base shadow-xl shadow-amber-500/30 transition-all transform hover:-translate-y-1 cursor-pointer"
              >
                <span>Explorar a loja</span>
                <span className="text-xl">→</span>
              </button>

              <a
                href={`${STORE_INFO.whatsappUrl}?text=Olá,%20gostaria%20de%20consultar%20produtos%20na%20Bazar%20e%20Papelaria%20Maricá.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl shadow-emerald-600/30 transition-all transform hover:-translate-y-1"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Falar pelo WhatsApp</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span>Atendimento de Qualidade</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span>Jardim Maricá, Mogi das Cruzes</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="font-semibold text-white">Referência Local</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
