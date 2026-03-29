import React, { useState } from 'react';
import { Upload, X, Shirt, Coffee, ArrowRight } from 'lucide-react';

interface FabricationForgeProps {
  customImage: string | null;
  setCustomImage: (img: string | null) => void;
  setMainUploadedFile: (file: File | null) => void;
  setSelectedMainCategory: (cat: 'Preset Design' | 'Your Design') => void;
  onAddToCart: (product: any, customDesign: string) => void;
}

export default function FabricationForge({
  customImage,
  setCustomImage,
  setMainUploadedFile,
  setSelectedMainCategory,
  onAddToCart
}: FabricationForgeProps) {
  const [productView, setProductView] = useState<'Tee Front' | 'Tee Back' | 'Mug'>('Tee Front');
  const [scale, setScale] = useState(1);
  const [posX, setPosX] = useState(0);
  const [posY, setPosY] = useState(0);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMainUploadedFile(file);
      const reader = new FileReader();
      reader.onload = (event) => {
        setCustomImage(event.target?.result as string);
        setSelectedMainCategory('Your Design');
      };
      reader.readAsDataURL(file);
    }
  };

  const getProductImage = () => {
    switch (productView) {
      case 'Tee Front':
        return 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800';
      case 'Tee Back':
        return 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800';
      case 'Mug':
        return 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=800';
    }
  };

  const handleAdd = () => {
    if (!customImage) return;
    const isMug = productView === 'Mug';
    const customProduct = {
      id: `custom-${productView}-${Date.now()}`,
      name: `Custom ${productView}`,
      price: isMug ? 25 : 35,
      image: getProductImage(),
      category: isMug ? 'mug' : 'tshirt',
      description: `Your unique custom design on a premium ${productView}.`
    };
    onAddToCart(customProduct, customImage);
  };

  return (
    <section id="customize" className="pt-20 pb-32 px-6 bg-brand-cream transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-20 gap-8">
          <div className="max-w-xl">
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-brand-accent mb-4 block">Bespoke Studio</span>
            <h2 className="text-5xl md:text-6xl font-serif mb-6 leading-tight text-brand-ink">Personalize <br/><span className="italic">Your Aura</span></h2>
            <p className="text-brand-ink/60 leading-relaxed text-lg">
              Upload your unique artwork and transform our premium essentials into your personal canvas. 
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 bg-brand-ink/5 p-2 rounded-full border border-brand-ink/10">
            <button 
              onClick={() => setProductView('Tee Front')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all duration-300 ${productView === 'Tee Front' ? 'bg-brand-ink text-brand-cream shadow-xl scale-105' : 'hover:bg-brand-ink/10 text-brand-ink/60'}`}
            >
              <Shirt size={18} /> Tee Front
            </button>
            <button 
              onClick={() => setProductView('Tee Back')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all duration-300 ${productView === 'Tee Back' ? 'bg-brand-ink text-brand-cream shadow-xl scale-105' : 'hover:bg-brand-ink/10 text-brand-ink/60'}`}
            >
              <Shirt size={18} /> Tee Back
            </button>
            <button 
              onClick={() => setProductView('Mug')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all duration-300 ${productView === 'Mug' ? 'bg-brand-ink text-brand-cream shadow-xl scale-105' : 'hover:bg-brand-ink/10 text-brand-ink/60'}`}
            >
              <Coffee size={18} /> Mug
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Preview Area */}
          <div className="bg-surface border border-brand-ink/20 rounded-[2rem] p-10 shadow-xl shadow-brand-ink/5 flex flex-col items-center">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-accent mb-6 w-full text-left">01. Live Preview</h3>
            
            {/* THE STACK */}
            <div className="relative w-full max-w-md aspect-[4/5] bg-brand-ink/5 rounded-2xl overflow-hidden flex items-center justify-center">
              {/* Bottom Layer: Product Image */}
              <img 
                src={getProductImage()} 
                alt={productView}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              
              {/* Top Layer: User Design */}
              {customImage && (
                <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
                  <img 
                    src={customImage} 
                    alt="Custom Design"
                    className="max-w-[50%] max-h-[50%] object-contain"
                    style={{
                      transform: `translate(${posX}px, ${posY}px) scale(${scale})`,
                      mixBlendMode: 'multiply',
                      pointerEvents: 'none'
                    }}
                  />
                </div>
              )}
            </div>

            {/* THE CONTROLS */}
            {customImage && (
              <div className="w-full mt-8 space-y-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-ink/60 flex justify-between">
                    <span>Scale</span>
                    <span>{scale.toFixed(2)}x</span>
                  </label>
                  <input 
                    type="range" 
                    min="0.1" 
                    max="3" 
                    step="0.05" 
                    value={scale} 
                    onChange={(e) => setScale(parseFloat(e.target.value))}
                    className="w-full accent-brand-ink"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-ink/60 flex justify-between">
                    <span>Position X</span>
                    <span>{posX}px</span>
                  </label>
                  <input 
                    type="range" 
                    min="-200" 
                    max="200" 
                    step="1" 
                    value={posX} 
                    onChange={(e) => setPosX(parseInt(e.target.value))}
                    className="w-full accent-brand-ink"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-ink/60 flex justify-between">
                    <span>Position Y</span>
                    <span>{posY}px</span>
                  </label>
                  <input 
                    type="range" 
                    min="-200" 
                    max="200" 
                    step="1" 
                    value={posY} 
                    onChange={(e) => setPosY(parseInt(e.target.value))}
                    className="w-full accent-brand-ink"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Upload & Actions */}
          <div className="space-y-8">
            <div className="bg-surface border border-brand-ink/20 rounded-[2rem] p-10 shadow-xl shadow-brand-ink/5">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-accent mb-10">02. Design Integration</h3>
              <div className="relative group">
                <input 
                  type="file" 
                  id="design-upload" 
                  className="hidden" 
                  accept="image/*"
                  onChange={handleFileUpload}
                />
                <label 
                  htmlFor="design-upload"
                  className="flex flex-col items-center justify-center w-full aspect-video border-2 border-dashed border-brand-ink/20 rounded-3xl cursor-pointer hover:border-brand-accent hover:bg-brand-ink/[0.02] transition-all duration-500 group overflow-hidden"
                >
                  {customImage ? (
                    <div className="relative w-full h-full p-6 flex flex-col items-center justify-center">
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setCustomImage(null);
                          setMainUploadedFile(null);
                          setScale(1);
                          setPosX(0);
                          setPosY(0);
                        }}
                        className="absolute top-4 right-4 z-20 p-2 bg-brand-ink/80 text-brand-cream rounded-full hover:bg-brand-accent transition-all duration-300 backdrop-blur-md border border-brand-cream/10 shadow-xl"
                        title="Remove Artwork"
                      >
                        <X size={16} />
                      </button>
                      <img 
                        src={customImage} 
                        alt="Preview" 
                        className="max-h-32 object-contain drop-shadow-2xl mb-4"
                      />
                      <div className="bg-brand-ink text-brand-cream px-6 py-3 rounded-full font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                        <Upload size={14} /> Replace Artwork
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="p-6 bg-brand-ink/5 rounded-full mb-6 group-hover:scale-110 group-hover:bg-brand-accent/20 transition-all duration-500">
                        <Upload size={32} className="text-brand-ink/40 group-hover:text-brand-accent" />
                      </div>
                      <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand-ink/60 group-hover:text-brand-ink">Select Artwork</span>
                      <span className="text-[10px] text-brand-ink/30 mt-3 uppercase tracking-widest">High-resolution PNG preferred</span>
                    </>
                  )}
                </label>
              </div>
            </div>

            <div className="bg-surface border border-brand-ink/20 rounded-[2rem] p-10 shadow-xl shadow-brand-ink/5">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-accent mb-10">03. Finalize</h3>
              <button 
                onClick={handleAdd}
                disabled={!customImage}
                className={`w-full py-5 rounded-full font-bold text-lg transition-all duration-500 flex items-center justify-center gap-3 shadow-2xl ${
                  customImage 
                    ? 'bg-brand-ink text-brand-cream hover:bg-brand-accent hover:shadow-brand-accent/30' 
                    : 'bg-brand-ink/20 text-brand-ink/60 cursor-not-allowed'
                }`}
              >
                Add to Bag <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
