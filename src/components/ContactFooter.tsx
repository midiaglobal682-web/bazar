import { MapPin, Compass, Phone, ExternalLink } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import { WhatsAppIcon, InstagramIcon } from './Icons';

interface ContactFooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function ContactFooter({ onNavigate }: ContactFooterProps) {
  return (
    <footer id="contact" className="bg-slate-950 text-white relative overflow-hidden pt-20 pb-12">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Contact Callout Banner */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 rounded-3xl p-8 sm:p-12 mb-16 border border-blue-500/30 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center lg:text-left">
            <span className="text-amber-300 text-xs font-bold uppercase tracking-wider">Atendimento Rápido</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-outfit text-white">
              Está procurando alguma coisa? Fale com a gente!
            </h2>
            <p className="text-slate-300 text-base max-w-2xl">
              Entre em contato com a Bazar e Papelaria Maricá pelo WhatsApp ou acompanhe a loja pelo Instagram para conferir as novidades.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 shrink-0 w-full lg:w-auto">
            <a
              href={`${STORE_INFO.whatsappUrl}?text=Olá,%20vim%20pelo%20site%20e%20gostaria%20de%20atendimento.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-emerald-600/30 transition-all transform hover:-translate-y-1"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Chamar no WhatsApp</span>
            </a>
            
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white px-8 py-4 rounded-2xl font-bold shadow-xl transition-all transform hover:-translate-y-1"
            >
              <InstagramIcon className="w-5 h-5" />
              <span>Seguir no Instagram</span>
            </a>
          </div>
        </div>

        {/* Footer Navigation & Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Compass className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <span className="block font-extrabold text-xl text-white tracking-tight font-outfit">
                  {STORE_INFO.name}
                </span>
                <span className="block text-xs font-medium text-slate-400">
                  Variedade, Papelaria & Material Escolar
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Sua loja completa de papelaria e variedades em Mogi das Cruzes - SP. Qualidade, atendimento atencioso e tudo o que você precisa em um só lugar.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={STORE_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
                title="WhatsApp"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a
                href={STORE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-pink-400 hover:border-pink-500/50 transition-colors"
                title="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-blue-400 hover:border-blue-500/50 transition-colors"
                title="Google Maps"
              >
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold font-outfit text-base tracking-wide">Navegação</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button onClick={() => onNavigate('hero')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  Início
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('categories')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  Papelaria
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('showcase')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  Vitrines da Loja
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('variety')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  Variedade & Experiência
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('location')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  Nossa Localização
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-white font-bold font-outfit text-base tracking-wide">Contato & Endereço</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span>{STORE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                <a href="tel:11948445728" className="hover:text-white transition-colors">{STORE_INFO.phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <InstagramIcon className="w-5 h-5 text-pink-400 shrink-0" />
                <a href={STORE_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {STORE_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Mandatory Signature */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {STORE_INFO.name}. Todos os direitos reservados.</p>
          
          <div className="flex items-center gap-2">
            <span>Desenvolvido por</span>
            <a 
              href="https://www.midiaglobaldigital.com.br/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-bold text-slate-300 hover:text-amber-400 transition-colors inline-flex items-center gap-1"
            >
              <span>Mídia Global Digital</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
