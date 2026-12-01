import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoriesSection from './components/CategoriesSection';
import StoreShowcase from './components/StoreShowcase';
import VarietyExperience from './components/VarietyExperience';
import LocationSection from './components/LocationSection';
import ContactFooter from './components/ContactFooter';
import ProductModal from './components/ProductModal';
import { Product } from './data/storeData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    handleNavigate('showcase');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Header / Navbar */}
      <Navbar onNavigate={handleNavigate} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Seção 1 — Entrada da Loja / Hero */}
        <Hero onExplore={() => handleNavigate('categories')} />

        {/* Seção 2 — Nossas Categorias */}
        <CategoriesSection onSelectCategory={handleSelectCategory} />

        {/* Seção 3 — Vitrine da Loja */}
        <StoreShowcase 
          activeCategory={activeCategory} 
          onSelectCategory={setActiveCategory}
          onOpenProductModal={(product) => setSelectedProduct(product)}
        />

        {/* Seção 4 — Variedade e Experiência */}
        <VarietyExperience />

        {/* Seção 5 — Nossa Localização */}
        <LocationSection />

        {/* Seção 6 — Contato e Conversão & Footer */}
        <ContactFooter onNavigate={handleNavigate} />
      </main>

      {/* Product Details Modal */}
      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </div>
  );
}
