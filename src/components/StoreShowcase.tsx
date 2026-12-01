import { useState, useEffect, useRef } from 'react';
import { Eye, Sparkles, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCTS, CATEGORIES, Product, STORE_INFO } from '../data/storeData';
import { WhatsAppIcon } from './Icons';

gsap.registerPlugin(ScrollTrigger);

interface StoreShowcaseProps {
  activeCategory: string;
  onSelectCategory: (catId: string) => void;
  onOpenProductModal: (product: Product) => void;
}

export default function StoreShowcase({ activeCategory, onSelectCategory, onOpenProductModal }: StoreShowcaseProps) {
  const [filter, setFilter] = useState<string>(activeCategory || 'all');
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setFilter(activeCategory || 'all');
  }, [activeCategory]);

  const filteredProducts = filter === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.categoryId === filter);

  useEffect(() => {
    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.children,
        { y: 30, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.05, duration: 0.5, ease: 'power2.out', overwrite: 'auto' }
      );
    }
  }, [filter]);

  const handleCategoryTab = (catId: string) => {
    setFilter(catId);
    onSelectCategory(catId);
  };

  return (
    <section ref={sectionRef} id="showcase" className="py-24 lg:py-32 bg-amber-50/40 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-200 text-amber-950 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Vitrine Comercial</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 font-outfit tracking-tight">
            Tudo o que você procura em <span className="text-amber-600">um só lugar.</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Confira alguns dos destaques disponíveis em nossa loja em Mogi das Cruzes. Gostou de algo? Consulte disponibilidade e reserve pelo WhatsApp!
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          <button
            onClick={() => handleCategoryTab('all')}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
              filter === 'all'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25 scale-105'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Todos os Produtos
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryTab(cat.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                filter === cat.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25 scale-105'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => {
              const whatsappMsg = encodeURIComponent(`Olá, gostaria de consultar a disponibilidade do produto "${product.title}" (${product.category}) na Bazar e Papelaria Maricá.`);
              const whatsappLink = `${STORE_INFO.whatsappUrl}?text=${whatsappMsg}`;

              return (
                <div
                  key={product.id}
                  className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-blue-400 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between transform hover:-translate-y-2"
                >
                  {/* Image & Badges */}
                  <div className="relative h-64 overflow-hidden bg-slate-100">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Category Tag */}
                    <span className="absolute top-3 left-3 bg-blue-900/95 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                      {product.category}
                    </span>

                    {product.highlight && (
                      <span className="absolute top-3 right-3 bg-amber-400 text-slate-950 text-xs font-extrabold px-2.5 py-1 rounded-full shadow">
                        Destaque
                      </span>
                    )}

                    {/* Quick View Button overlay */}
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
                      <button
                        onClick={() => onOpenProductModal(product)}
                        className="bg-white text-slate-900 px-5 py-3 rounded-2xl font-bold shadow-xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105 cursor-pointer flex items-center gap-2 text-sm"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Detalhes</span>
                      </button>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 font-outfit mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {product.title}
                      </h3>
                      <p className="text-slate-600 text-xs line-clamp-2 mb-4 leading-relaxed">
                        {product.description}
                      </p>

                      <div className="space-y-1.5 mb-6">
                        {product.features.slice(0, 2).map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* WhatsApp Consultation Button with official icon */}
                    <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-4 rounded-xl font-semibold text-xs shadow-md shadow-emerald-600/20 transition-all transform hover:-translate-y-0.5"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Consultar no WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-slate-200">
              <p className="text-slate-600 text-lg font-medium">Nenhum produto encontrado nesta categoria no momento.</p>
              <button 
                onClick={() => handleCategoryTab('all')}
                className="mt-4 px-6 py-2.5 bg-blue-600 text-white rounded-xl font-semibold text-sm shadow-md"
              >
                Ver todos os produtos
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
