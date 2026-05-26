import React, { useState, useRef, useEffect } from 'react';

export default function App() {
  // --- STATE MANAGEMENT ---
  const [style, setStyle] = useState('Flat Vector Animation');
  const [tone, setTone] = useState('Energetic & Dynamic');
  const [colors, setColors] = useState('');
  const [duration, setDuration] = useState(5);
  const [projectSeed, setProjectSeed] = useState('');
  
  const [autoSubject, setAutoSubject] = useState('');
  const [autoTemplate, setAutoTemplate] = useState('promo');
  const [autoSceneCount, setAutoSceneCount] = useState(4);

  const [scenes, setScenes] = useState([{ id: Date.now(), text: '' }]);
  const [generatedPrompts, setGeneratedPrompts] = useState([]);
  const [copiedId, setCopiedId] = useState(null);
  
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setProjectSeed(Math.floor(Math.random() * 90000) + 10000); // 5 digit seed
  }, []);

  // --- DATA DICTIONARIES ---

  const styles = [
    { value: 'Flat Vector Animation', label: 'FLAT VECTOR 2D' },
    { value: 'Kinetic Typography', label: 'KINETIC TYPOGRAPHY' },
    { value: 'Corporate Memphis', label: 'CORPORATE MEMPHIS' },
    { value: 'Typographic Swiss Design', label: 'SWISS GRID TYPE' },
    { value: 'Line Art Animation', label: 'LINE ART MOTION' },
    { value: 'Isometric 3D', label: 'ISOMETRIC 3D' },
    { value: 'Abstract 3D Primitives', label: 'ABSTRACT C4D' },
    { value: '3D Claymation', label: '3D CLAYMATION' },
    { value: 'Low Poly 3D', label: 'LOW POLY 3D' },
    { value: 'Glassmorphism 3D', label: 'GLASSMORPHISM 3D' },
    { value: 'HUD / Sci-Fi UI', label: 'HUD SCIFI UI' },
    { value: 'Neon Glowing Lines', label: 'NEON SABER EFFECT' },
    { value: 'Glitch & VHS Retro', label: 'GLITCH VHS RETRO' },
    { value: 'Hologram Projection', label: 'HOLOGRAM PROJECTION' },
    { value: 'Double Exposure Effect', label: 'DOUBLE EXPOSURE' },
    { value: 'Liquid Motion', label: 'LIQUID MOTION' },
    { value: 'Paper Cutout / Stop Motion', label: 'PAPER CUTOUT' },
    { value: 'Cel Shaded / Anime Style', label: 'CEL SHADED ANIME' },
    { value: 'Collage Animation', label: 'COLLAGE ANIMATION' },
    { value: 'Hand-Drawn Frame by Frame', label: 'HAND DRAWN FBF' },
    { value: 'Riso Print / Halftone', label: 'RISO HALFTONE' }
  ];

  const tones = [
    { value: 'Energetic & Dynamic', label: 'ENERGETIC DYNAMIC' },
    { value: 'Professional & Corporate', label: 'CORPORATE CLEAN' },
    { value: 'Minimalist & Elegant', label: 'MINIMAL REFINED' },
    { value: 'High-Key & Bright', label: 'HIGH KEY BRIGHT' },
    { value: 'Soft & Glassmorphism', label: 'SOFT GLASSMORPHISM' },
    { value: 'Cinematic & Epic', label: 'CINEMATIC EPIC' },
    { value: 'Dark & Gritty', label: 'DARK GRITTY' },
    { value: 'Horror & Dark Thriller', label: 'DARK THRILLER' },
    { value: 'Mysterious & Suspenseful', label: 'MYSTERIOUS SUSPENSE' },
    { value: 'Futuristic & Cyberpunk', label: 'CYBERPUNK NEON' },
    { value: 'Tech-Savvy & Data-Driven', label: 'TECH DATA DRIVEN' },
    { value: 'Holographic & Matrix', label: 'HOLOGRAPHIC MATRIX' },
    { value: 'Vintage VHS & Retro', label: 'VINTAGE VHS RETRO' },
    { value: 'Synthwave & 80s', label: 'SYNTHWAVE 80S' },
    { value: '90s Grunge', label: '90S GRUNGE' },
    { value: 'Y2K Digital Aesthetic', label: 'Y2K DIGITAL AESTHETIC' },
    { value: 'Aggressive & Edgy', label: 'AGGRESSIVE RAW' },
    { value: 'Streetwear & Hypebeast', label: 'STREETWEAR HYPE' },
    { value: 'Glitch & Distorted', label: 'GLITCH DISTORTED' },
    { value: 'Dreamy & Ethereal', label: 'DREAMY ETHEREAL' },
    { value: 'Lo-Fi & Chill', label: 'LO-FI CHILL' },
    { value: 'Pastel & Dreamy', label: 'PASTEL SOFT' },
    { value: 'Playful & Bouncy', label: 'PLAYFUL BOUNCY' },
    { value: 'Pop Art & Comic', label: 'POP ART COMIC' },
    { value: 'Luxury & Premium (Gold/Dark)', label: 'LUXURY PREMIUM' }
  ];

  // --- LOGIC FUNCTIONS ---
  const extractColors = (imageSrc) => {
    setIsAnalyzing(true);
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageSrc;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = img.width; canvas.height = img.height;
      ctx.drawImage(img, 0, 0, img.width, img.height);
      try {
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        const colorCounts = {};
        for (let i = 0; i < data.length; i += 40) {
          const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
          if (a < 255 || (r > 240 && g > 240 && b > 240) || (r < 15 && g < 15 && b < 15)) continue;
          const rgb = `${Math.round(r/20)*20},${Math.round(g/20)*20},${Math.round(b/20)*20}`;
          colorCounts[rgb] = (colorCounts[rgb] || 0) + 1;
        }
        const topColors = Object.entries(colorCounts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(c => {
          const [r, g, b] = c[0].split(',');
          return "#" + (1 << 24 | parseInt(r) << 16 | parseInt(g) << 8 | parseInt(b)).toString(16).slice(1).toUpperCase();
        });
        setColors(topColors.length > 0 ? `HEX: ${topColors.join(', ')}` : 'VIBRANT NEON');
      } catch (e) { setColors('VIBRANT NEON'); }
      setIsAnalyzing(false);
    };
    img.onerror = () => setIsAnalyzing(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target.result);
        extractColors(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setUploadedImage(null);
    setColors('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAddScene = () => setScenes([...scenes, { id: Date.now(), text: '' }]);
  
  const handleRemoveScene = (id) => {
    if (scenes.length > 1) {
      setScenes(scenes.filter(scene => scene.id !== id));
    }
  };
  
  const handleSceneChange = (id, newText) => {
    setScenes(scenes.map(scene => scene.id === id ? { ...scene, text: newText } : scene));
  };

  const handleAutoFill = () => {
    if (!autoSubject.trim()) return alert("ERROR: SUBJECT REQUIRED");
    const count = parseInt(autoSceneCount) || 4;
    const subject = autoSubject.trim();
    let generated = [];

    const dict = {
      promo: {
        in: `Extreme close-up macro shot of [X], dramatic lighting revealing its texture and silhouette from the shadows.`,
        mid: [
          `Dynamic camera spin around [X], parts subtly separating or expanding in mid-air to highlight key features.`,
          `Fast-paced action montage of [X] moving rapidly across the screen, leaving glowing light streaks.`
        ],
        out: `[X] lands elegantly in center frame, typography smoothly scaling up around it for a clean final reveal.`
      },
      logo: {
        in: `Abstract geometry and particles gather rapidly in the center, swirling and hinting at the form of [X].`,
        mid: [
          `Elements collide violently in a burst of light, instantly forging the precise shape of [X].`,
          `A sweeping light ray passes over [X], illuminating its glossy surface and casting sharp, premium shadows.`
        ],
        out: `Camera pulls back smoothly, revealing [X] glowing softly, settling perfectly with a tagline appearing below.`
      },
      cyberpunk: {
        in: `Camera flies rapidly through a digital neon grid tunnel towards a glowing [X] in the distance.`,
        mid: [
          `Aggressive digital glitch effects scatter [X] across the screen in a matrix-like explosion of data.`,
          `The scattered pieces instantly reconstruct as camera orbits 360 degrees around [X] in slow motion.`
        ],
        out: `Final freeze frame on [X], perfectly focused, with neon code streams flowing continuously in the background.`
      },
      cinematic: {
        in: `Fade in from black: an epic, sweeping establishing shot of [X] shrouded in atmospheric fog and cinematic rim lighting.`,
        mid: [
          `Intense close-up tracking shot following the contours of [X] as cinematic debris floats slowly in zero gravity.`,
          `A sudden flash of lighting illuminates [X] fully, revealing its massive scale and intricate details.`
        ],
        out: `[X] eclipses the main light source, creating a stunning glowing silhouette before fading to pitch black.`
      },
      explainer: {
        in: `Clean, minimalist introduction: [X] pops into the frame with a satisfying, smooth bounce animation against a solid background.`,
        mid: [
          `Smooth transition as [X] morphs into a related icon, accompanied by abstract floating charts and UI data.`,
          `Stylized isometric view of [X] with dotted lines connecting it to floating geometric info-panels.`
        ],
        out: `Elements gracefully slide out of frame, leaving [X] perfectly centered as a final call-to-action button pops up.`
      },
      abstract: {
        in: `A surreal, fluid dreamscape where liquid-like forms morph seamlessly into the shape of [X].`,
        mid: [
          `[X] shatters into a thousand glass-like pieces floating in anti-gravity, catching beautiful prismatic light.`,
          `The fragments weave together in a mesmerizing vortex forming impossible 3D geometry around [X].`
        ],
        out: `The abstract chaos perfectly aligns into the pristine, finalized shape of [X], resting in absolute stillness.`
      },
      typography: {
        in: `Aggressive kinetic typography stomps onto the screen, rapidly framing [X] precisely in the center.`,
        mid: [
          `Camera whips rapidly around [X] as giant bold typographic words slide seamlessly in the background.`,
          `Flash frames of [X] synced perfectly to a heavy rhythmic beat, matched with brutalist text scaling.`
        ],
        out: `Fast zoom out revealing [X] surrounded by an intricate, grid-locked pattern of repeating text that slowly fades.`
      },
      glitch: {
        in: `Heavy CRT monitor scanlines and chromatic aberration introduce a heavily distorted, ominous [X].`,
        mid: [
          `Data mosh effect violently rips the pixels of [X], revealing a digital wireframe underneath.`,
          `[X] stutters and drops frames, shifting RGB channels dramatically in a dark, void-like space.`
        ],
        out: `A final aggressive glitch cuts to black abruptly, leaving only a burnt-in afterimage of [X].`
      }
    };

    const tpl = dict[autoTemplate] || dict['promo'];

    for (let i = 0; i < count; i++) {
      let txt = "";
      if (i === 0) txt = tpl.in.replace(/\[X\]/g, subject);
      else if (i === count - 1 && count > 1) txt = tpl.out.replace(/\[X\]/g, subject);
      else txt = tpl.mid[(i - 1) % tpl.mid.length].replace(/\[X\]/g, subject);
      generated.push({ id: Date.now() + i, text: txt });
    }
    setScenes(generated);
  };

  const handleGenerate = () => {
    const valid = scenes.filter(s => s.text.trim() !== '');
    if (valid.length === 0) return alert("ERROR: SCENE TIMELINE IS EMPTY");

    let base = `Generate high-quality professional motion graphic video. `;
    if (uploadedImage) base += `[Use provided reference image as absolute visual base]. `;
    
    const styleBlock = `Style: ${style}, resembling Adobe After Effects render. Tone: ${tone}. Palette: ${colors || 'Default'}. `;
    
    let tech = "smooth keyframed movements, ease-in out, fluid motion, zero camera shake, ";
    if (style.includes("Glitch")) tech = "digital distortion, chromatic aberration, scanlines, aggressive cuts, ";
    if (style.includes("3D")) tech += "depth of field, clean ambient occlusion, 3D camera, ";
    
    const techBlock = `Tech: ${tech}broadcast quality, 4k. Duration: exact ${duration}s. `;
    const seedBlock = `Seed: ${projectSeed} (Maintain strict visual identity).`;

    setGeneratedPrompts(valid.map((s, i) => ({
      id: s.id,
      title: `SEQUENCE ${String(i + 1).padStart(2, '0')}`,
      prompt: base + styleBlock + `Action: ${s.text.trim()}. ` + techBlock + seedBlock
    })));
  };

  const copyPrompt = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  // --- UI RENDER ---
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700;800&family=Space+Grotesk:wght@700;900&display=swap');
        
        :root {
          --bg: #050505;
          --surface: #111111;
          --border: #333333;
          --border-hover: #555555;
          --text-main: #E5E5E5;
          --text-muted: #666666;
          --accent: #DFFF00; /* Acid Yellow */
          --danger: #FF3366;
        }

        body {
          background-color: var(--bg);
          color: var(--text-main);
          font-family: 'JetBrains Mono', monospace;
          -webkit-font-smoothing: antialiased;
        }

        /* Tactical Noise Overlay */
        .noise-bg {
          position: fixed; inset: 0; z-index: 50; pointer-events: none; opacity: 0.04;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        }

        /* Typography */
        h1, h2, h3, .font-display { font-family: 'Space Grotesk', sans-serif; }
        
        /* Brutalist Forms */
        input, select, textarea {
          background: transparent;
          border: 1px solid var(--border);
          color: var(--text-main);
          border-radius: 0 !important;
          transition: all 0.1s ease;
        }
        input:focus, select:focus, textarea:focus {
          outline: none;
          border-color: var(--accent);
          background: rgba(223, 255, 0, 0.02);
        }
        
        select option {
          background-color: var(--surface);
          color: var(--text-main);
        }

        select {
          appearance: none;
          background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23666666%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem top 50%;
          background-size: 0.65rem auto;
        }

        /* Brutalist Button */
        .btn-brutal {
          background: var(--bg);
          border: 1px solid var(--border);
          color: var(--text-main);
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 0.05em;
          cursor: pointer;
          transition: all 0.1s linear;
          position: relative;
        }
        .btn-brutal:hover {
          border-color: var(--accent);
          color: var(--accent);
          transform: translate(-3px, -3px);
          box-shadow: 3px 3px 0 var(--accent);
        }
        .btn-brutal:active {
          transform: translate(0, 0);
          box-shadow: none;
        }
        
        .btn-primary {
          background: var(--accent);
          color: #000;
          border: 1px solid var(--accent);
        }
        .btn-primary:hover {
          background: var(--bg);
          color: var(--accent);
        }

        /* Custom Scrollbar */
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: var(--bg); border-left: 1px solid var(--border); }
        ::-webkit-scrollbar-thumb { background: var(--border); }
        ::-webkit-scrollbar-thumb:hover { background: var(--text-muted); }
        
        /* Staggered Load Animation */
        .stagger-load { animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; transform: translateY(10px); }
        @keyframes slideUp { to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <div className="noise-bg"></div>

      <div className="min-h-screen p-4 md:p-8 flex justify-center">
        <div className="w-full max-w-7xl border border-[var(--border)] bg-[var(--surface)] relative overflow-hidden stagger-load" style={{animationDelay: '0ms'}}>
          
          {/* HEADER BAR */}
          <header className="border-b border-[var(--border)] p-6 md:px-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 bg-[var(--bg)]">
            <div>
              <div className="text-[10px] text-[var(--accent)] tracking-widest mb-1 font-bold">/// AI MOTION DIRECTOR V2.0</div>
              <h1 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tighter leading-none text-white">
                MOTION GEN <span className="text-[var(--accent)]">TERMINAL</span>
              </h1>
            </div>
            <div className="flex gap-6 text-[10px] uppercase text-[var(--text-muted)] text-right">
              <div>
                <div className="text-white font-bold">STATUS</div>
                <div className="text-[var(--accent)]">SYS READY</div>
              </div>
              <div>
                <div className="text-white font-bold">SESSION SEED</div>
                <div className="text-[var(--text-main)]">{projectSeed}</div>
              </div>
            </div>
          </header>

          {/* MAIN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* LEFT COL: CFG */}
            <div className="lg:col-span-4 border-r border-[var(--border)] flex flex-col">
              <div className="p-2 border-b border-[var(--border)] bg-[#1a1a1a] text-[10px] tracking-widest text-[var(--text-muted)] pl-4">
                [01] GLOBAL CONFIG
              </div>
              
              <div className="p-6 md:p-8 space-y-6 flex-1">
                
                {/* Visual Style */}
                <div className="space-y-2 stagger-load" style={{animationDelay: '100ms'}}>
                  <label className="text-xs font-bold tracking-widest text-[var(--text-muted)] block">TARGET STYLE</label>
                  <select value={style} onChange={(e) => setStyle(e.target.value)} className="w-full p-3 text-sm font-bold bg-[var(--bg)] text-white">
                    {styles.map(s => <option key={s.value} value={s.value} className="bg-[#111] text-white">{s.label}</option>)}
                  </select>
                </div>

                {/* Tone */}
                <div className="space-y-2 stagger-load" style={{animationDelay: '150ms'}}>
                  <label className="text-xs font-bold tracking-widest text-[var(--text-muted)] block">ATMOSPHERE TONE</label>
                  <select value={tone} onChange={(e) => setTone(e.target.value)} className="w-full p-3 text-sm font-bold bg-[var(--bg)] text-white">
                    {tones.map(t => <option key={t.value} value={t.value} className="bg-[#111] text-white">{t.label}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4 stagger-load" style={{animationDelay: '200ms'}}>
                  <div className="space-y-2">
                    <label className="text-xs font-bold tracking-widest text-[var(--text-muted)] block">COLOR PALETTE</label>
                    <input type="text" value={colors} onChange={(e) => setColors(e.target.value)} placeholder="HEX OR NAME" className="w-full p-3 text-sm bg-[var(--bg)] text-white focus:bg-[rgba(223,255,0,0.05)]" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold tracking-widest text-[var(--text-muted)] block">DUR SEC</label>
                    <input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} className="w-full p-3 text-sm bg-[var(--bg)] text-center font-bold text-white" />
                  </div>
                </div>

                {/* Upload Section */}
                <div className="space-y-2 pt-4 stagger-load" style={{animationDelay: '250ms'}}>
                  <div className="flex justify-between items-end">
                    <label className="text-xs font-bold tracking-widest text-[var(--text-muted)] block">BASE IMAGE REF</label>
                    {isAnalyzing && <span className="text-[10px] text-[var(--accent)] animate-pulse">ANALYZING COLORS...</span>}
                  </div>
                  
                  {!uploadedImage ? (
                    <div onClick={() => fileInputRef.current.click()} className="border border-dashed border-[var(--border)] p-6 text-center cursor-pointer hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors bg-[var(--bg)]">
                      <div className="text-xs tracking-widest font-bold text-white">CLICK TO ATTACH</div>
                      <div className="text-[10px] text-[var(--text-muted)] mt-1">JPG OR PNG</div>
                    </div>
                  ) : (
                    <div className="border border-[var(--border)] bg-[var(--bg)] relative group h-32">
                      <img src={uploadedImage} alt="Ref" className="w-full h-full object-contain p-2 opacity-70 group-hover:opacity-100 transition-opacity" />
                      <button onClick={removeImage} className="absolute top-0 right-0 bg-[var(--danger)] text-white text-[10px] font-bold px-2 py-1 hover:bg-white hover:text-black transition-colors">
                        [X] PURGE
                      </button>
                    </div>
                  )}
                  <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                </div>
              </div>
            </div>

            {/* RIGHT COL: SEQUENCE & OUTPUT */}
            <div className="lg:col-span-8 flex flex-col bg-[var(--bg)]">
              
              {/* TOP: SEQUENCE BUILDER */}
              <div className="border-b border-[var(--border)] min-h-[50%] flex flex-col">
                <div className="p-2 border-b border-[var(--border)] bg-[#1a1a1a] text-[10px] tracking-widest text-[var(--text-muted)] pl-4 flex justify-between">
                  <span>[02] SEQUENCE TIMELINE</span>
                  <span>TOTAL NODES: {scenes.length}</span>
                </div>

                {/* --- DIPERBAIKI: MACRO AUTO-FILL LEBIH LUAS & TERSUSUN --- */}
                <div className="p-6 md:p-8 border-b border-[var(--border)] bg-[#0d0d0d] stagger-load" style={{animationDelay: '300ms'}}>
                  <div className="mb-4 flex items-center gap-2">
                     <span className="w-2 h-2 bg-[var(--accent)] animate-pulse rounded-none"></span>
                     <span className="text-[10px] font-bold tracking-widest text-[var(--accent)]">AI_AUTO_STORYBOARD_ROUTINE</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    {/* Baris 1: Subject Input (Penuh) */}
                    <div className="md:col-span-12">
                      <input 
                        type="text" 
                        value={autoSubject} 
                        onChange={(e) => setAutoSubject(e.target.value)} 
                        placeholder="INPUT SUBJECT (e.g. Sneaker, Energy Drink)" 
                        className="w-full p-4 text-sm bg-[var(--bg)] border border-[var(--border)] text-white focus:border-[var(--accent)]" 
                      />
                    </div>
                    
                    {/* Baris 2: Template, Scene Count, Button */}
                    <div className="md:col-span-6">
                      <select 
                        value={autoTemplate} 
                        onChange={(e) => setAutoTemplate(e.target.value)} 
                        className="w-full p-4 text-sm font-bold bg-[var(--bg)] border border-[var(--border)] text-white uppercase"
                      >
                        <option value="promo" className="bg-[#111] text-white">TEMPLATE PROMO</option>
                        <option value="logo" className="bg-[#111] text-white">TEMPLATE LOGO</option>
                        <option value="cyberpunk" className="bg-[#111] text-white">TEMPLATE CYBER</option>
                        <option value="cinematic" className="bg-[#111] text-white">TEMPLATE CINEMATIC</option>
                        <option value="explainer" className="bg-[#111] text-white">TEMPLATE EXPLAINER</option>
                        <option value="abstract" className="bg-[#111] text-white">TEMPLATE ABSTRACT</option>
                        <option value="typography" className="bg-[#111] text-white">TEMPLATE KINETIC TYPO</option>
                        <option value="glitch" className="bg-[#111] text-white">TEMPLATE GLITCH</option>
                      </select>
                    </div>
                    
                    <div className="md:col-span-2 relative">
                      <input 
                        type="number" 
                        value={autoSceneCount} 
                        onChange={(e) => setAutoSceneCount(e.target.value)} 
                        className="w-full p-4 text-sm bg-[var(--bg)] border border-[var(--border)] text-center font-bold text-white pr-8" 
                        title="Scene Count" 
                      />
                    </div>

                    <div className="md:col-span-4">
                      <button 
                        onClick={handleAutoFill} 
                        className="btn-brutal btn-primary w-full h-full py-3 text-sm flex items-center justify-center gap-2"
                      >
                        EXECUTE
                      </button>
                    </div>
                  </div>
                </div>
                {/* ----------------------------------------------------- */}

                {/* Timeline Nodes */}
                <div className="flex-1 p-6 md:p-8 space-y-4 overflow-y-auto max-h-[500px]">
                  {scenes.map((scene, index) => (
                    <div key={scene.id} className="flex gap-4 group stagger-load" style={{animationDelay: `${350 + (index * 50)}ms`}}>
                      <div className="flex flex-col items-center mt-2 shrink-0 w-8">
                        <div className="text-[10px] font-bold text-[var(--text-muted)] group-focus-within:text-[var(--accent)]">
                          {String(index + 1).padStart(2, '0')}
                        </div>
                        {index !== scenes.length - 1 && <div className="w-[1px] h-full bg-[var(--border)] mt-2 group-focus-within:bg-[var(--accent)]"></div>}
                      </div>
                      <div className="flex-1 border border-[var(--border)] bg-[var(--surface)] group-focus-within:border-[var(--accent)] transition-colors relative">
                        <textarea 
                          value={scene.text} onChange={(e) => handleSceneChange(scene.id, e.target.value)}
                          placeholder="DEFINE ACTION..."
                          className="w-full h-24 p-4 text-sm bg-transparent border-none resize-none text-white"
                        />
                        {scenes.length > 1 && (
                          <button onClick={() => handleRemoveScene(scene.id)} className="absolute top-0 right-0 bg-[var(--bg)] border-l border-b border-[var(--border)] text-[var(--danger)] px-2 py-1 text-[10px] font-bold hover:bg-[var(--danger)] hover:text-white transition-colors">
                            DELETE
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  <div className="flex gap-4 ml-[3.25rem] mt-4">
                    <button onClick={handleAddScene} className="btn-brutal w-full py-3 text-xs text-[var(--text-muted)] border-dashed hover:text-[var(--text-main)] hover:border-[var(--text-main)]">
                      + ADD_NODE
                    </button>
                  </div>
                </div>

                {/* Master Generate */}
                <div className="p-6 md:px-8 border-t border-[var(--border)] bg-[var(--surface)]">
                   <button onClick={handleGenerate} className="btn-brutal btn-primary w-full py-4 text-lg font-display tracking-wider">
                     COMPILE PROMPTS
                   </button>
                </div>
              </div>

              {/* BOTTOM: OUTPUT TERMINAL */}
              <div className="flex-1 flex flex-col min-h-[300px]">
                <div className="p-2 border-b border-[var(--border)] bg-[#1a1a1a] text-[10px] tracking-widest text-[var(--accent)] pl-4">
                  [03] OUTPUT TERMINAL
                </div>
                <div className="flex-1 p-6 md:p-8 bg-[#0a0a0a] overflow-y-auto">
                  {generatedPrompts.length > 0 ? (
                    <div className="space-y-6">
                      {generatedPrompts.map((item, i) => (
                        <div key={item.id} className="border border-[var(--border)] stagger-load" style={{animationDelay: `${i * 100}ms`}}>
                          <div className="flex justify-between items-center bg-[var(--surface)] border-b border-[var(--border)] px-4 py-2">
                            <span className="text-xs font-bold text-white">{item.title}</span>
                            <button 
                              onClick={() => copyPrompt(item.id, item.prompt)}
                              className={`text-[10px] font-bold px-3 py-1 transition-colors ${copiedId === item.id ? 'bg-[var(--accent)] text-black' : 'bg-[var(--bg)] border border-[var(--border)] text-white hover:border-[var(--accent)] hover:text-[var(--accent)]'}`}
                            >
                              {copiedId === item.id ? '[ COPIED TO CLIPBOARD ]' : '[ COPY DATA ]'}
                            </button>
                          </div>
                          <div className="p-4 text-sm text-[var(--accent)] leading-relaxed bg-[rgba(223,255,0,0.02)] selection:bg-[var(--accent)] selection:text-black">
                            {item.prompt}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-[var(--text-muted)] space-y-2 opacity-50">
                      <div className="font-display text-4xl mb-2">_</div>
                      <p className="text-xs tracking-widest uppercase">AWAITING COMPILATION</p>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}