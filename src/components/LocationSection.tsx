import { MapPin, Clock, ExternalLink, Navigation, Sparkles, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';

export default function LocationSection() {
  return (
    <section id="location" className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>Nossa Localização</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 font-outfit tracking-tight">
            Venha conhecer <span className="text-blue-600">nossa loja.</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Estamos localizados em Jardim Maricá, Mogi das Cruzes - SP. Visite-nos ou tire suas dúvidas rapidamente pelo WhatsApp.
          </p>
        </div>

        {/* Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info Card */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/80 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/20">
                <MapPin className="w-7 h-7 text-amber-300" />
              </div>

              <div>
                <h3 className="text-2xl font-bold font-outfit text-slate-900 mb-2">
                  {STORE_INFO.name}
                </h3>
                <p className="text-slate-600 text-base leading-relaxed">
                  {STORE_INFO.address}
                </p>
              </div>

              {/* Hours */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-slate-900 font-semibold mb-4">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span>Horário de Funcionamento</span>
                </div>
                <div className="space-y-3">
                  {STORE_INFO.hours.map((h, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm py-2 border-b border-slate-100 last:border-0">
                      <span className="text-slate-700 font-medium">{h.days}</span>
                      <span className="font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-full text-xs">
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-8">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white py-4 px-6 rounded-2xl font-bold text-base shadow-xl shadow-blue-600/20 transition-all transform hover:-translate-y-0.5"
              >
                <Navigation className="w-5 h-5" />
                <span>Abrir rota no Google Maps</span>
                <ExternalLink className="w-4 h-4 ml-1 opacity-70" />
              </a>
            </div>
          </div>

          {/* Interactive Map Visual Card */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 min-h-[420px] flex flex-col justify-end bg-slate-900">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000" 
              alt="Mogi das Cruzes Mapa" 
              className="absolute inset-0 w-full h-full object-cover opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"></div>

            <div className="relative z-10 p-8 sm:p-10 space-y-4">
              <div className="inline-flex items-center gap-2 bg-amber-400 text-slate-950 px-3.5 py-1 rounded-full text-xs font-bold shadow">
                Localização Fácil
              </div>
              <h3 className="text-white text-2xl sm:text-3xl font-bold font-outfit">
                Jardim Maricá, Mogi das Cruzes - SP
              </h3>
              <p className="text-slate-300 text-sm max-w-md">
                Venha nos fazer uma visita pessoalmente. Atendimento atencioso e variedade incrível esperando por você.
              </p>
              
              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-amber-300 font-bold px-6 py-3 rounded-xl text-sm shadow-lg transition-colors"
                >
                  <MapPin className="w-4 h-4 text-blue-600" />
                  <span>Ver no Google Maps</span>
                </a>
                <a
                  href={`tel:11948445728`}
                  className="inline-flex items-center gap-2 bg-slate-800/80 hover:bg-slate-800 text-white font-bold px-6 py-3 rounded-xl text-sm backdrop-blur-md border border-white/10 transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>{STORE_INFO.phone}</span>
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
