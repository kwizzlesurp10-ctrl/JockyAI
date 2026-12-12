"use client";

import React, { useState } from 'react';

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;
    setIsLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans selection:bg-fuchsia-600 selection:text-white">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center px-6 py-24 text-center overflow-hidden">
        {/* Abstract background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-fuchsia-900/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase text-white">
            Bespoke Hardware. <br />
            <span className="text-fuchsia-500">No Apologies.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Your exact aesthetic, kink, or identity—rendered in high-res AI, mapped to premium gear, and shipped discreetly to your door. Forget mass-market pride drops. Build your own fantasy.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full">
            <input 
              type="text" 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., retro 1970s gym class but with neon colors"
              className="w-full max-w-lg px-6 py-4 bg-zinc-900 border border-zinc-800 text-white focus:outline-none focus:border-fuchsia-500"
            />
            <button 
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors duration-300 disabled:opacity-50 flex-shrink-0"
            >
              {isLoading ? "Generating..." : "Generate Pattern"}
            </button>
          </div>
          
          {result && (
            <div className="mt-8 p-6 bg-zinc-900 border border-zinc-800 text-left overflow-auto rounded-md shadow-2xl w-full max-w-2xl mx-auto space-y-6">
              <h3 className="text-fuchsia-500 font-bold uppercase tracking-wider text-sm">Virtual Fitting Room</h3>
              
              {result.public_image_url ? (
                <div className="space-y-6">
                  <div className="relative w-full aspect-[4/3] bg-zinc-950 rounded-md overflow-hidden flex items-center justify-center border border-zinc-800">
                     {/* Repeating pattern background */}
                     <div 
                        className="absolute inset-0 opacity-90 transition-all duration-300" 
                        style={{
                          backgroundImage: `url(${result.public_image_url})`,
                          backgroundSize: '150px 150px',
                          backgroundRepeat: 'repeat'
                        }} 
                     />
                     {/* Fake Jockstrap Mask / Overlay Placeholder */}
                     <div className="absolute inset-0 shadow-[inset_0_0_100px_black] pointer-events-none" />
                     <div className="absolute w-[80%] h-[80%] border-[20px] border-black/90 rounded-b-full pointer-events-none shadow-2xl" />
                  </div>
                  
                  <button 
                    onClick={() => window.location.href = `/api/checkout?imageUrl=${encodeURIComponent(result.public_image_url)}&type=${encodeURIComponent('boxer-brief')}`}
                    className="w-full px-8 py-4 bg-fuchsia-600 text-white font-bold uppercase tracking-wider hover:bg-fuchsia-500 transition-colors"
                  >
                    Buy Boxer Briefs - $32
                  </button>

                  <button 
                    onClick={() => window.location.href = `/api/checkout?imageUrl=${encodeURIComponent(result.public_image_url)}&type=${encodeURIComponent('jockstrap')}`}
                    className="w-full px-8 py-4 mt-3 bg-white text-black font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors"
                  >
                    Buy Jockstrap - $48 (Premium)
                  </button>
                </div>
              ) : (
                <pre className="text-zinc-300 text-sm whitespace-pre-wrap font-mono">
                  {JSON.stringify(result, null, 2)}
                </pre>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Social Proof / Marquee */}
      <div className="w-full bg-zinc-900 border-y border-zinc-800 py-4 overflow-hidden flex whitespace-nowrap">
        {/* We use two identical blocks to make an infinite seamless marquee */}
        <div className="animate-marquee flex gap-8 items-center text-sm md:text-base font-semibold tracking-widest text-zinc-500 uppercase px-4">
          <span>1-OF-1 DESIGN</span> <span>•</span>
          <span>DISCREET SHIPPING</span> <span>•</span>
          <span>PREMIUM POLY-BLEND</span> <span>•</span>
          <span>NO STEREOTYPES</span> <span>•</span>
          <span>YOUR KINK, YOUR CALL</span> <span>•</span>
          <span>1-OF-1 DESIGN</span> <span>•</span>
          <span>DISCREET SHIPPING</span> <span>•</span>
          <span>PREMIUM POLY-BLEND</span> <span>•</span>
          <span>NO STEREOTYPES</span> <span>•</span>
          <span>YOUR KINK, YOUR CALL</span> <span>•</span>
        </div>
        <div className="animate-marquee flex gap-8 items-center text-sm md:text-base font-semibold tracking-widest text-zinc-500 uppercase px-4" aria-hidden="true">
          <span>1-OF-1 DESIGN</span> <span>•</span>
          <span>DISCREET SHIPPING</span> <span>•</span>
          <span>PREMIUM POLY-BLEND</span> <span>•</span>
          <span>NO STEREOTYPES</span> <span>•</span>
          <span>YOUR KINK, YOUR CALL</span> <span>•</span>
          <span>1-OF-1 DESIGN</span> <span>•</span>
          <span>DISCREET SHIPPING</span> <span>•</span>
          <span>PREMIUM POLY-BLEND</span> <span>•</span>
          <span>NO STEREOTYPES</span> <span>•</span>
          <span>YOUR KINK, YOUR CALL</span> <span>•</span>
        </div>
      </div>

      {/* The Forge (How It Works) */}
      <section className="px-6 py-32 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase text-white mb-16 text-center">
          Zero Compromise. <span className="text-zinc-600">Three Steps.</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Step 1 */}
          <div className="space-y-4">
            <div className="text-fuchsia-500 font-mono text-xl font-bold">01</div>
            <h3 className="text-2xl font-bold uppercase text-white">Prompt Your Fantasy</h3>
            <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
              Tell the AI exactly what you want. From hyper-specific leather textures and latex gloss to neo-cyberpunk neon or classic minimalist geometry. Our engine renders your vision in flawless, high-res detail.
            </p>
          </div>
          {/* Step 2 */}
          <div className="space-y-4">
            <div className="text-fuchsia-500 font-mono text-xl font-bold">02</div>
            <h3 className="text-2xl font-bold uppercase text-white">Map the Fit</h3>
            <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
              Watch your custom pattern map dynamically onto our 3D hardware block. Adjust the scale, tweak the placement, and lock in the palette until it hits exactly right.
            </p>
          </div>
          {/* Step 3 */}
          <div className="space-y-4">
            <div className="text-fuchsia-500 font-mono text-xl font-bold">03</div>
            <h3 className="text-2xl font-bold uppercase text-white">Claim the Gear</h3>
            <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
              We print, cut, and sew your 1-of-1 piece on demand. It arrives at your door in entirely anonymous, matte-black packaging. No questions. No labels.
            </p>
          </div>
        </div>
      </section>

      {/* The Hardware (Features) */}
      <section className="bg-zinc-950 px-6 py-32 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto space-y-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter uppercase text-white leading-tight">
            Engineered for the Afterparty <br/>
            <span className="text-zinc-600">(And everything before it)</span>
          </h2>

          <div className="space-y-12">
            <div className="border-l border-fuchsia-900 pl-6 space-y-2">
              <h4 className="text-xl font-bold uppercase text-white">Action-Ready Fabric</h4>
              <p className="text-zinc-400 leading-relaxed">
                A premium, sweat-wicking poly-spandex blend that holds the print—and holds you—without blowing out or losing saturation.
              </p>
            </div>
            
            <div className="border-l border-fuchsia-900 pl-6 space-y-2">
              <h4 className="text-xl font-bold uppercase text-white">The Digital Master</h4>
              <p className="text-zinc-400 leading-relaxed">
                Your physical piece is only half the equation. Every order includes the 4K digital master file of your unique pattern. Keep it, remix it, or use it as your avatar.
              </p>
            </div>

            <div className="border-l border-fuchsia-900 pl-6 space-y-2">
              <h4 className="text-xl font-bold uppercase text-white">Absolute Discretion</h4>
              <p className="text-zinc-400 leading-relaxed">
                Your prompts, your purchases, and your data are strictly yours. Secure checkout, zero data selling, and shipping that tells the neighbors absolutely nothing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Final CTA */}
      <section className="px-6 py-32 text-center max-w-4xl mx-auto">
        <div className="inline-block border border-zinc-800 bg-zinc-950 p-12 w-full shadow-2xl relative overflow-hidden">
          {/* subtle accent glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-900/30 blur-[60px] rounded-full pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-sm font-bold tracking-widest text-zinc-500 uppercase mb-8">Exclusive to you.</h2>
            <div className="text-7xl font-black text-white mb-6">$48</div>
            <p className="text-zinc-400 mb-12 max-w-md mx-auto">
              Includes one (1) custom-printed, cut-and-sew jockstrap + 4K Digital Download File.
            </p>
            
            <button className="w-full sm:w-auto px-12 py-5 bg-fuchsia-600 text-white font-black uppercase tracking-widest hover:bg-fuchsia-500 transition-colors duration-300">
              Build Your 1-of-1 Now
            </button>
            
            <p className="mt-6 text-xs text-zinc-600 uppercase tracking-wider">
              * Usually ships within 3-5 business days. Ships in plain packaging.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-4 max-w-xl text-zinc-600 text-xs leading-relaxed">
            <p>
              <strong>Disclaimer:</strong> Jocky AI operates on strict principles of consent and safety. Our engine does not generate non-consensual deepfakes, underage imagery, or hate speech. Keep it fierce, keep it consensual.
            </p>
            <p>&copy; {new Date().getFullYear()} Jocky AI. All rights reserved.</p>
          </div>
          
          <div className="flex flex-wrap gap-6 text-sm font-semibold uppercase tracking-wider text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">FAQ</a>
            <a href="#" className="hover:text-white transition-colors">Sizing Guide</a>
            <a href="#" className="hover:text-white transition-colors">Privacy & Consent</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
