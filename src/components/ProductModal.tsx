import { X, CheckCircle2 } from 'lucide-react';
import { Product, STORE_INFO } from '../data/storeData';
import { WhatsAppIcon } from './Icons';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  if (!product) return null;

  const whatsappMsg = encodeURIComponent(`Olá, gostaria de consultar a disponibilidade do produto "${product.title}" (${product.category}) na Bazar e Papelaria Maricá.`);
  const whatsappLink = `${STORE_INFO.whatsappUrl}?text=${whatsappMsg}`;

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 transform transition-all scale-100 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 transition-colors cursor-pointer"
          aria-label="Fechar modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative h-72 md:h-full bg-slate-100">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 bg-blue-900 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
              {product.category}
            </div>
          </div>

          {/* Product Content */}
          <div className="p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="text-amber-600 text-xs font-bold uppercase tracking-wider block mb-1">
                  Bazar e Papelaria Maricá
                </span>
                <h3 className="text-2xl font-bold font-outfit text-slate-900 leading-tight">
                  {product.title}
                </h3>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                {product.description}
              </p>

              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">Principais Características</span>
                {product.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-slate-100 space-y-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-6 rounded-2xl font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Consultar no WhatsApp</span>
              </a>

              <p className="text-center text-xs text-slate-400">
                Atendimento rápido para dúvidas e estoque.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
