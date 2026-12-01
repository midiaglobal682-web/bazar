import { useState, useEffect } from 'react';
import { Menu, X, MapPin, Compass } from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import { WhatsAppIcon, InstagramIcon } from './Icons';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', id: 'hero' },
    { name: 'Papelaria', id: 'categories' },
    { name: 'Vitrines', id: 'showcase' },
    { name: 'Variedade', id: 'variety' },
    { name: 'Localização', id: 'location' },
    { name: 'Contato', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Top Banner Bar */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span>Atendimento via WhatsApp e Loja Física em Mogi das Cruzes - SP</span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href={STORE_INFO.mapsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-amber-300 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline">Jardim Maricá</span>
            </a>
            <span className="text-blue-400 hidden sm:inline">|</span>
            <a 
              href={STORE_INFO.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-amber-300 transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-pink-400" />
              <span>{STORE_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className={`sticky top-0 z-55 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-white/90 backdrop-blur-sm py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand */}
          <button 
            onClick={() => handleLinkClick('hero')} 
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6 text-amber-300 animate-spin-slow" />
            </div>
            <div>
              <span className="block font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight font-outfit group-hover:text-blue-600 transition-colors">
                Bazar & Papelaria Maricá
              </span>
              <span className="block text-xs font-medium text-slate-500 tracking-wide">
                Variedade & Material Escolar
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/60">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="px-4 py-2 rounded-full text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-white transition-all cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-100 text-slate-700 hover:bg-pink-50 hover:text-pink-600 transition-all border border-slate-200"
              title="Instagram"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            
            <a
              href={`${STORE_INFO.whatsappUrl}?text=Olá,%20vim%20pelo%20site%20e%20gostaria%20de%20consultar%20produtos%20na%20Bazar%20e%20Papelaria%20Maricá.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/30 transition-all transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white/98 backdrop-blur-lg border-b border-slate-200 shadow-xl py-6 px-6 animate-fadeIn">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-left py-3 px-4 rounded-xl text-base font-medium text-slate-800 hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-slate-100"
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <a
                  href={`${STORE_INFO.whatsappUrl}?text=Olá,%20vim%20pelo%20site%20e%20gostaria%20de%20consultar%20produtos.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 px-6 rounded-xl font-semibold shadow-md"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Chamar no WhatsApp</span>
                </a>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-pink-600 text-white py-3 px-6 rounded-xl font-semibold shadow-md"
                >
                  <InstagramIcon className="w-5 h-5" />
                  <span>Seguir no Instagram</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
