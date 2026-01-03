import React, { useState } from 'react';
import { Upload, Camera, Sparkles, Loader2, Image as ImageIcon } from 'lucide-react';
import { analyzeStyleImage } from '../../services/geminiService';
import { Reveal } from '../ui/Reveal';

export const ImageAnalyzer: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [userPrompt, setUserPrompt] = useState('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setAnalysis(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;
    setLoading(true);
    const result = await analyzeStyleImage(selectedImage, userPrompt || "Was empfiehlst du?");
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <section id="ai-style" className="py-24 bg-gradient-to-b from-palas-black to-palas-dark relative border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <Reveal width="100%">
          <div className="text-center mb-12">
             <div className="inline-flex items-center justify-center p-2 bg-white/5 rounded-full mb-4 border border-white/10">
                <Sparkles size={16} className="mr-2 text-white animate-pulse" />
                <span className="text-xs uppercase tracking-widest text-zinc-300">AI Powered</span>
             </div>
             <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Virtueller Style Berater</h2>
             <p className="text-zinc-400 max-w-lg mx-auto">
               Unsicher, was dir steht? Lade ein Foto hoch und lass dich von unserer Palas AI beraten. Erhalte Tipps zur Gesichtsform oder Produktempfehlungen.
             </p>
          </div>
        </Reveal>

        <Reveal width="100%" delay={200}>
          <div className="bg-zinc-900/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Upload Side */}
              <div className="flex flex-col space-y-4">
                <div className="relative aspect-square w-full bg-zinc-800 rounded-xl overflow-hidden border-2 border-dashed border-zinc-700 hover:border-white/30 transition-colors flex items-center justify-center group">
                  {selectedImage ? (
                    <img src={selectedImage} alt="Upload" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center p-6">
                      <Camera className="w-12 h-12 text-zinc-600 mx-auto mb-2 group-hover:text-zinc-400 transition-colors" />
                      <p className="text-sm text-zinc-500">Foto hierher ziehen oder klicken</p>
                    </div>
                  )}
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                </div>
                
                <input 
                  type="text" 
                  placeholder="Zusatzinfo (z.B. 'Ich will einen kürzeren Bart...')"
                  value={userPrompt}
                  onChange={(e) => setUserPrompt(e.target.value)}
                  className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-white/50 transition-colors"
                />

                <button
                  onClick={handleAnalyze}
                  disabled={!selectedImage || loading}
                  className="w-full bg-white text-black font-bold py-3 rounded-lg uppercase tracking-wider text-sm hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center"
                >
                  {loading ? (
                    <><Loader2 className="animate-spin mr-2" /> Analysiere...</>
                  ) : (
                    <><Sparkles className="mr-2" size={16} /> Style Check starten</>
                  )}
                </button>
              </div>

              {/* Result Side */}
              <div className="bg-zinc-950/50 rounded-xl p-6 border border-white/5 min-h-[300px]">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <ImageIcon size={18} className="mr-2 text-zinc-400" /> Analyse Ergebnis
                </h3>
                {analysis ? (
                  <div className="prose prose-invert prose-sm overflow-y-auto max-h-[400px]">
                    <p className="whitespace-pre-line text-zinc-300 leading-relaxed">{analysis}</p>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-zinc-600 text-sm italic">
                    {loading ? "Künstliche Intelligenz denkt nach..." : "Lade ein Bild hoch, um eine Analyse zu erhalten."}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
