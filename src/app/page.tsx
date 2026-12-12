"use client";

import React, { useState } from 'react';

type GarmentType = 'boxer' | 'jockstrap';

function SeamlessPattern({ imageUrl }: { imageUrl: string }) {
  return (
    <pattern id="seam" patternUnits="userSpaceOnUse" width="90" height="90">
      <image href={imageUrl} width="90" height="90" preserveAspectRatio="xMidYMid slice" />
    </pattern>
  );
}

function FittingRoomMockup({ imageUrl, garment }: { imageUrl: string; garment: GarmentType }) {
  return (
    <div className="relative w-full bg-zinc-950 rounded-md overflow-hidden border border-zinc-800 flex items-center justify-center aspect-[4/5] max-h-[60vh]">
      <svg viewBox="0 0 400 320" className="w-full h-full" role="img" aria-label={`${garment} pattern preview`}>
        <defs>
          <SeamlessPattern imageUrl={imageUrl} />
        </defs>

        {garment === 'boxer' ? (
          <g>
            {/* Men's AOP Boxer Briefs - front view silhouette */}
            <path
              d="M40 36
                 C40 26 60 20 200 20
                 C340 20 360 26 360 36
                 L356 100
                 C355 158 320 196 280 216
                 L276 270
                 C276 286 268 292 254 292
                 C240 292 234 284 236 268
                 L242 216
                 C214 232 186 232 158 216
                 L164 268
                 C166 284 160 292 146 292
                 C132 292 124 286 124 270
                 L120 216
                 C80 196 45 158 44 100
                 Z"
              fill="url(#seam)"
              stroke="#000"
              strokeWidth="2"
              strokeOpacity="0.35"
            />
            {/* waistband */}
            <rect x="40" y="20" width="320" height="26" fill="#111" opacity="0.85" />
            {/* seam detail lines */}
            <g stroke="#000" strokeWidth="2" strokeOpacity="0.25" fill="none">
              <path d="M200 46 L200 216" />
              <path d="M44 80 C90 76 310 76 356 80" />
            </g>
          </g>
        ) : (
          <g>
            {/* Jockstrap - front silhouette: waistband, pouch, straps */}
            <rect x="52" y="30" width="296" height="26" rx="4"
              fill="#111" opacity="0.9" />
            <path
              d="M70 32
                 C70 26 96 20 200 20
                 C304 20 330 26 330 32
                 L327 56
                 C324 96 266 136 200 138
                 C134 136 76 96 73 56
                 Z"
              fill="url(#seam)"
              stroke="#000" strokeWidth="2" strokeOpacity="0.35"
            />
            {/* pouch accent */}
            <path
              d="M146 118 C150 158 250 158 254 118"
              fill="none" stroke="#000" strokeWidth="3" strokeOpacity="0.3"
            />
            {/* leg straps */}
            <g stroke="#111" strokeWidth="7" strokeLinecap="round" opacity="0.9">
              <path d="M84 34 C70 68 62 104 66 138" />
              <path d="M316 34 C330 68 338 104 334 138" />
            </g>
            <g stroke="#555" strokeWidth="2" strokeLinecap="round">
              <path d="M84 34 C70 68 62 104 66 138" fill="none" />
              <path d="M316 34 C330 68 338 104 334 138" fill="none" />
            </g>
          </g>
        )}

        <AopGuides />
      </svg>

      {/* inner shading for depth */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_60px_black]" />
      <span className="absolute bottom-2 left-3 text-[10px] uppercase tracking-widest text-zinc-500">
        {garment === 'boxer'
          ? `AOP Boxer Briefs · blueprint 406 · template 3800×5200`
          : 'Jockstrap (Premium) · pouch print'}
      </span>
    </div>
  );
}

function GarmentPicker({ value, onChange }: { value: GarmentType; onChange: (g: GarmentType) => void }) {
  const opts: { key: GarmentType; label: string; sub: string; price: string }[] = [
    { key: 'boxer', label: 'Boxer Briefs', sub: 'Automated on-demand', price: '$32' },
    { key: 'jockstrap', label: 'Jockstrap', sub: 'Premium / manual craft', price: '$48' },
  ];
  return (
    <div className="grid grid-cols-2 gap-3">
      {opts.map((o) => {
        const active = value === o.key;
        return (
          <button
            key={o.key}
            onClick={() => onChange(o.key)}
            className={`p-4 text-left rounded-md border transition-colors ${
              active
                ? 'border-fuchsia-500 bg-fuchsia-600/10'
                : 'border-zinc-800 bg-zinc-950 hover:border-zinc-600'
            }`}
          >
            <div className="text-sm font-bold uppercase tracking-wider text-white">{o.label}</div>
            <div className="text-xs text-zinc-400 mt-1">{o.sub}</div>
            <div className="text-lg font-black text-fuchsia-400 mt-2">{o.price}</div>
          </button>
        );
      })}
    </div>
  );
}

// AOP safe/print/bleed overlay drawn over the garment so the preview matches
// the print blueprint the fulfillment provider actually uses.
function AopGuides() {
  return (
    <g pointerEvents="none" aria-hidden="true">
      {/* print area boundary (blueprint canvas) */}
      <rect x="6" y="6" width="388" height="288" fill="none"
        stroke="#22d3ee" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="6 5" />
      {/* safe area - dashed line, keep important elements inside */}
      <rect x="34" y="34" width="332" height="232" fill="#22d3ee"
        fillOpacity="0.04" stroke="#22d3ee" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 4" />
      <text x="12" y="316" fill="#38bdf8" fillOpacity="0.7" fontSize="9" fontFamily="monospace">
        BLEED  ·  PRINT AREA  ·  SAFE  (avoid seams)
      </text>
    </g>
  );
}

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [garment, setGarment] = useState<GarmentType>('boxer');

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

  const goCheckout = () => {
    if (!result?.public_image_url) return;
    const type = garment === 'jockstrap' ? 'jockstrap' : 'boxer-brief';
    window.location.href =
      `/api/checkout?imageUrl=${encodeURIComponent(result.public_image_url)}&type=${encodeURIComponent(type)}`;
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans selection:bg-fuchsia-600 selection:text-white">
      {/* Hero / Builder */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center px-6 py-24 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-fuchsia-900/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto w-full">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase text-white">
              Bespoke Hardware. <br />
              <span className="text-fuchsia-500">No Apologies.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Your exact aesthetic, kink, or identity—rendered in high-res AI, mapped to a real garment, and shipped discreetly to your door. Forget mass-market pride drops. Build your own fantasy.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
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
          </div>

          {result && (
            <div className="mt-10 p-6 bg-zinc-900 border border-zinc-800 rounded-md shadow-2xl space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-fuchsia-500 font-bold uppercase tracking-wider text-sm">Virtual Fitting Room</h3>
                {result.style_category && (
                  <span className="text-[11px] uppercase tracking-widest text-zinc-500">
                    {result.style_category}
                  </span>
                )}
              </div>

              {result.public_image_url ? (
                <div className="space-y-6">
                  <FittingRoomMockup imageUrl={result.public_image_url} garment={garment} />
                  <GarmentPicker value={garment} onChange={setGarment} />

                  <div className="flex items-center justify-between gap-4 flex-wrap pt-2 border-t border-zinc-800">
                    <div className="text-xs text-zinc-500 leading-relaxed">
                      {result.negative_prompt ? `Guardrails: abstract/symbolic only — no explicit content.` : ''}
                    </div>
                    <button
                      onClick={goCheckout}
                      className="w-full sm:w-auto px-8 py-4 bg-fuchsia-600 text-white font-bold uppercase tracking-wider hover:bg-fuchsia-500 transition-colors"
                    >
                      Buy {garment === 'jockstrap' ? 'Jockstrap - $48' : 'Boxer Briefs - $32'}
                    </button>
                  </div>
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

      {/* Marquee */}
      <div className="w-full bg-zinc-900 border-y border-zinc-800 py-4 overflow-hidden flex whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="animate-marquee flex gap-8 items-center text-sm md:text-base font-semibold tracking-widest text-zinc-500 uppercase px-4" aria-hidden={k === 1}>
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
        ))}
      </div>

      {/* How It Works */}
      <section className="px-6 py-32 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase text-white mb-16 text-center">
          Zero Compromise. <span className="text-zinc-600">Three Steps.</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="text-fuchsia-500 font-mono text-xl font-bold">01</div>
            <h3 className="text-2xl font-bold uppercase text-white">Prompt Your Fantasy</h3>
            <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
              Tell the AI exactly what you want. From hyper-specific leather textures and latex gloss to neo-cyberpunk neon or classic minimalist geometry. Our engine renders your vision in flawless, high-res detail.
            </p>
          </div>
          <div className="space-y-4">
            <div className="text-fuchsia-500 font-mono text-xl font-bold">02</div>
            <h3 className="text-2xl font-bold uppercase text-white">Map the Fit</h3>
            <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
              Watch your custom pattern map onto a real garment template. Compare boxer briefs vs jockstrap, pick the tier that fits, and lock in your design before checkout.
            </p>
          </div>
          <div className="space-y-4">
            <div className="text-fuchsia-500 font-mono text-xl font-bold">03</div>
            <h3 className="text-2xl font-bold uppercase text-white">Claim the Gear</h3>
            <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
              We print, cut, and sew your 1-of-1 piece on demand. It arrives at your door in entirely anonymous, matte-black packaging. No questions. No labels.
            </p>
          </div>
        </div>
      </section>

      {/* Hardware */}
      <section className="bg-zinc-950 px-6 py-32 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto space-y-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter uppercase text-white leading-tight">
            Engineered for the Afterparty <br />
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

      {/* Pricing */}
      <section className="px-6 py-32 text-center max-w-4xl mx-auto">
        <div className="inline-block border border-zinc-800 bg-zinc-950 p-12 w-full shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-900/30 blur-[60px] rounded-full pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-sm font-bold tracking-widest text-zinc-500 uppercase mb-8">Exclusive to you.</h2>
            <div className="grid grid-cols-2 gap-6 max-w-xl mx-auto mb-8">
              <div>
                <div className="text-5xl font-black text-white">$32</div>
                <p className="text-xs text-zinc-400 mt-2 uppercase tracking-widest">AOP Boxer Briefs</p>
              </div>
              <div>
                <div className="text-5xl font-black text-fuchsia-400">$48</div>
                <p className="text-xs text-zinc-400 mt-2 uppercase tracking-widest">Jockstrap (Premium)</p>
              </div>
            </div>
            <p className="text-zinc-400 mb-12 max-w-md mx-auto">
              Includes one (1) custom-printed, cut-and-sew garment + 4K Digital Download File. Ships in plain packaging.
            </p>

            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="w-full sm:w-auto px-12 py-5 bg-fuchsia-600 text-white font-black uppercase tracking-widest hover:bg-fuchsia-500 transition-colors duration-300">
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
