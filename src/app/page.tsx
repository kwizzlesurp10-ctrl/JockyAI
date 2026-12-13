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

function FittingRoomMockup({ imageUrl, garment, productionUrl }: { imageUrl: string; garment: GarmentType; productionUrl?: string | null }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  return (
    <div className="relative w-full bg-zinc-950 rounded-md overflow-hidden border border-zinc-800 flex items-center justify-center aspect-[4/5] max-h-[60vh]">
      {productionUrl ? (
        <div className="relative w-full h-full">
          {!imgLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex items-center gap-3 text-zinc-400">
                <span className="inline-block w-4 h-4 border-2 border-fuchsia-500 border-t-transparent rounded-full animate-spin"></span>
                <span className="text-xs uppercase tracking-widest">Rendering on Printify…</span>
              </div>
            </div>
          )}
          <img
            src={productionUrl}
            alt={`${garment} production render`}
            onLoad={() => setImgLoaded(true)}
            className={`w-full h-full object-contain transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
        </div>
      ) : (
        <svg viewBox="0 0 400 320" className="w-full h-full" role="img" aria-label={`${garment} pattern preview`}>
          <defs>
            <SeamlessPattern imageUrl={imageUrl} />
          </defs>

        {garment === 'boxer' ? (
          <g>
            {/* Men's AOP Boxer Briefs - front technical flat.
                Contoured front pouch (drop centre seam), short legs,
                elastic waistband with center-front fly seam. */}
            <path
              d="M54 34
                 C54 24 78 16 200 16
                 C322 16 346 24 346 34
                 L342 106
                 C340 172 300 208 252 232
                 L252 286
                 C252 302 243 308 228 308
                 C213 308 205 300 207 284
                 L212 234
                 C188 246 164 244 140 230
                 L138 288
                 C136 304 127 310 112 310
                 C97 310 91 304 93 288
                 L98 216
                 C58 196 44 152 46 92
                 Z"
              fill="url(#seam)"
              stroke="#0b0f14"
              strokeWidth="2.5"
              strokeOpacity="0.5"
            />
            {/* elastic waistband */}
            <path d="M54 34 C78 22 106 16 200 16 C294 16 322 22 346 34 L342 44 C318 32 282 26 200 26 C118 26 82 32 58 44 Z"
              fill="#0d1117" opacity="0.95" />
            {/* contoured pouch - centre drop seam */}
            <path
              d="M200 60 C188 96 178 128 168 164 C162 188 172 208 200 224 C228 208 238 188 232 164 C222 128 212 96 200 60 Z"
              fill="none" stroke="#0b0f14" strokeWidth="2" strokeOpacity="0.35"
            />
            {/* centre-front fly seam down to pouch */}
            <path d="M200 40 L200 78" fill="none" stroke="#0b0f14" strokeWidth="1.6" strokeOpacity="0.3" />
          </g>
        ) : (
          <g transform="translate(200 100) scale(1.55) translate(-200 -100)">
            {/* Jockstrap - front technical flat: high front waistband,
                contoured drop pouch, two leg straps running from pouch to
                the legs, rear is waistband-only. */}
            {/* waistband (front panel) */}
            <path
              d="M64 22 C64 10 118 4 200 4 C282 4 336 10 336 22 L336 42 C336 54 282 58 200 58 C118 58 76 54 76 42 Z"
              fill="#0d1117" opacity="0.95"
            />
            {/* waistband centre front seam tab */}
            <path d="M200 4 L200 20" fill="none" stroke="#0b0f14" strokeWidth="2" strokeOpacity="0.4" />
            {/* contoured pouch (drops below waistband) */}
            <path
              d="M88 40
                 C88 34 116 28 200 28
                 C284 28 312 34 312 40
                 C312 74 276 112 200 118
                 C124 112 88 74 88 40
                 Z"
              fill="url(#seam)"
              stroke="#0b0f14"
              strokeWidth="2.5"
              strokeOpacity="0.5"
            />
            {/* pouch centre seam + side dart seams for anatomical contour */}
            <path d="M200 40 C190 64 188 92 200 116" fill="none" stroke="#0b0f14" strokeWidth="2" strokeOpacity="0.35" />
            <path d="M112 52 C128 66 148 78 176 90" fill="none" stroke="#0b0f14" strokeWidth="2" strokeOpacity="0.28" />
            <path d="M288 52 C272 66 252 78 224 90" fill="none" stroke="#0b0f14" strokeWidth="2" strokeOpacity="0.28" />
            {/* leg straps (front view shows the two straps dropping from pouch
                sides down to the leg line and wrapping forward) */}
            <g fill="none" strokeLinecap="round">
              <path d="M96 44 C78 84 70 132 76 176" stroke="#0d1117" strokeWidth="9" opacity="0.95" />
              <path d="M304 44 C322 84 330 132 324 176" stroke="#0d1117" strokeWidth="9" opacity="0.95" />
              <path d="M96 44 C78 84 70 132 76 176" stroke="#5a6472" strokeWidth="2.5" />
              <path d="M304 44 C322 84 330 132 324 176" stroke="#5a6472" strokeWidth="2.5" />
            </g>
            {/* strap-to-pouch attachment points */}
            <circle cx="96" cy="46" r="3.5" fill="#0d1117" />
            <circle cx="304" cy="46" r="3.5" fill="#0d1117" />
          </g>
        )}

        <AopGuides />
        </svg>
      )}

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

function FinalProductPreview({ frontUrl, backUrl }: { frontUrl?: string | null; backUrl?: string | null }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [fpView, setFpView] = useState<'front' | 'back'>('front');
  const src = fpView === 'back' && backUrl ? backUrl : frontUrl;

  if (!src) return null;

  return (
    <div className="border-t border-zinc-800 pt-6">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-fuchsia-400 font-black uppercase tracking-wider text-sm">Final Product</h4>
        {backUrl && (
          <div className="flex gap-1">
            {(['front', 'back'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setFpView(v)}
                className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded border transition-colors ${
                  fpView === v ? 'border-fuchsia-500 text-white' : 'border-zinc-700 text-zinc-500'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative rounded-md overflow-hidden bg-black border border-zinc-700 flex items-center justify-center aspect-[4/5] max-h-[70vh]">
        {!imgLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex items-center gap-3 text-zinc-400">
              <span className="inline-block w-5 h-5 border-2 border-fuchsia-500 border-t-transparent rounded-full animate-spin"></span>
              <span className="text-xs uppercase tracking-widest">Preparing your final product…</span>
            </div>
          </div>
        )}
        <img
          src={src}
          alt="Final product"
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-contain transition-opacity duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        {/* soft vignette for a product-photo feel */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_90px_black]" />
      </div>

      <p className="mt-3 text-center text-[11px] uppercase tracking-widest text-zinc-500">
        Photorealistic render of your garment — printed, cut &amp; sewn
      </p>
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
  const [view, setView] = useState<'front' | 'back'>('front');

  // Per-generation real Printify render of this pattern, produced by /api/generate
  // via the mockup-selection path. Null when render is off/slow/unavailable ->
  // falls back to the accurate SVG silhouette. Front/back selectable for boxers.
  const productionUrl: string | null =
    garment === 'boxer'
      ? view === 'back'
        ? (result?.production_render_back_url || result?.production_render_url || null)
        : (result?.production_render_url || null)
      : null;

  const handleGenerate = async (garmentOverride?: GarmentType) => {
    if (!prompt) return;
    const target = garmentOverride || garment;
    if (target !== garment) setGarment(target);
    setView('front');
    setIsLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, garment: target })
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const switchGarment = (g: GarmentType) => {
    setGarment(g);
    setView('front');
    // Re-render against the chosen garment so the pattern + final product match.
    if (result?.public_image_url && prompt) handleGenerate(g);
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

            <div className="flex items-center justify-center gap-2 pt-4">
              {(['boxer', 'jockstrap'] as const).map((g) => (
                <button
                  key={g}
                  onClick={() => switchGarment(g)}
                  className={`px-5 py-2 text-sm font-bold uppercase tracking-widest rounded-md border transition-colors ${
                    garment === g
                      ? 'border-fuchsia-500 bg-fuchsia-600/15 text-white'
                      : 'border-zinc-700 text-zinc-500 hover:border-zinc-500'
                  }`}
                >
                  {g === 'boxer' ? 'Boxer Briefs' : 'Jockstrap'}
                </button>
              ))}
            </div>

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
                onClick={() => handleGenerate()}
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
                  <FittingRoomMockup imageUrl={result.public_image_url} garment={garment} productionUrl={productionUrl} />
                  <GarmentPicker value={garment} onChange={switchGarment} />

                  {garment === 'boxer' && (
                    <div className="flex items-center justify-center gap-2">
                      {(['front', 'back'] as const).map((v) => (
                        <button
                          key={v}
                          onClick={() => setView(v)}
                          className={`px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-md border transition-colors ${
                            view === v
                              ? 'border-fuchsia-500 bg-fuchsia-600/15 text-white'
                              : 'border-zinc-800 text-zinc-500 hover:border-zinc-600'
                          }`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  )}

                  <FinalProductPreview
                    frontUrl={
                      garment === 'boxer'
                        ? (result.final_product_url || result.production_render_url)
                        : (result.production_render_url || result.final_product_url)
                    }
                    backUrl={garment === 'boxer' ? (result.final_product_back_url || null) : null}
                  />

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
