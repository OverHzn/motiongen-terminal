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
  const [isDragging, setIsDragging] = useState(false);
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

  const processFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target.result);
        extractColors(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUpload = (e) => {
    processFile(e.target.files[0]);
  };

  // --- DRAG AND DROP HANDLERS ---
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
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

  // --- SMART TIMESTAMP ENGINE ---
  const handleAutoFill = () => {
    if (!autoSubject.trim()) return alert("ERROR: SUBJECT REQUIRED");
    const count = parseInt(autoSceneCount) || 4;
    const dur = parseInt(duration) || 5; 
    const subject = autoSubject.trim();
    let generated = [];

    const t = (startRatio, endRatio) => {
      return `[${(dur * startRatio).toFixed(1)}s - ${(dur * endRatio).toFixed(1)}s]`;
    };

    const dict = {
      promo: {
        in: `${t(0, 0.4)} Extreme macro close-up of [X], dramatic rim lighting revealing its silhouette from pure black. ${t(0.4, 1)} Smooth ease-out camera pull back, bringing the entire premium texture into sharp focus.`,
        mid: [
          `${t(0, 0.5)} Dynamic 3D camera orbit around [X] at high velocity. ${t(0.5, 1)} Parts of [X] subtly explode outward in a kinetic parallax effect, holding perfectly still.`,
          `${t(0, 0.4)} [X] enters the frame rapidly with optical flow motion blur. ${t(0.4, 1)} Smooth decelerating slide (graph editor ease-in) across the screen, leaving glowing neon light streaks.`
        ],
        out: `${t(0, 0.4)} [X] lands elegantly dead center. ${t(0.4, 1)} Kinetic typography scales up perfectly around it, settling into a clean, broadcast-quality final freeze frame.`
      },
      logo: {
        in: `${t(0, 0.5)} Abstract 3D geometry and particles gather rapidly in the center, swirling with fluid motion. ${t(0.5, 1)} Elements collide violently in a burst of luma matte light, hinting at [X].`,
        mid: [
          `${t(0, 0.3)} Particles instantly forge the precise shape of [X]. ${t(0.3, 1)} A sweeping volumetric light ray passes over [X], illuminating its glossy surface and casting sharp raytraced shadows.`,
          `${t(0, 0.6)} Camera tracks smoothly across the edge of [X] to showcase bevel details. ${t(0.6, 1)} Sudden snap-zoom to frame the entire [X] perfectly.`
        ],
        out: `${t(0, 0.5)} Smooth ease-in zoom out revealing [X] glowing softly. ${t(0.5, 1)} Secondary typographic elements animate in from below with zero camera shake.`
      },
      cyberpunk: {
        in: `${t(0, 0.6)} Fast continuous forward push through a digital neon wireframe tunnel. ${t(0.6, 1)} A glowing [X] flickers into existence in the distance using chromatic aberration.`,
        mid: [
          `${t(0, 0.4)} Aggressive data-mosh and scanline glitch effects violently scatter [X]. ${t(0.4, 1)} The scattered pieces instantly snap back into place as the camera orbits 360 degrees.`,
          `${t(0, 0.5)} Extreme close up of [X] surface showing running matrix code. ${t(0.5, 1)} Smooth pan out as [X] shifts its RGB channels dramatically.`
        ],
        out: `${t(0, 0.8)} Final intense glitch stutters into a clean freeze frame of [X]. ${t(0.8, 1)} Abrupt cut to black, leaving only a burnt-in CRT afterimage.`
      },
      cinematic: {
        in: `${t(0, 0.4)} Fade in from pure black: atmospheric volumetric fog rolling in. ${t(0.4, 1)} An epic, sweeping slow-dolly shot reveals [X] shrouded in cinematic rim lighting.`,
        mid: [
          `${t(0, 0.5)} Intense close-up macro tracking shot following the contours of [X]. ${t(0.5, 1)} Cinematic debris floats slowly in zero gravity with shallow depth of field (bokeh).`,
          `${t(0, 0.3)} A sudden dramatic flash of lighting. ${t(0.3, 1)} [X] is illuminated fully, revealing massive cinematic scale and intricate bump-map details.`
        ],
        out: `${t(0, 0.6)} [X] slowly eclipses the main light source, creating a glowing golden silhouette. ${t(0.6, 1)} Smooth opacity fade to absolute pitch black.`
      },
      explainer: {
        in: `${t(0, 0.3)} Minimalist blank canvas. ${t(0.3, 1)} [X] pops into the center frame with a highly satisfying, overshooting bounce animation (spring ease).`,
        mid: [
          `${t(0, 0.5)} Smooth vector morph transition as [X] interacts with floating UI panels. ${t(0.5, 1)} Isometric charts and data lines animate gracefully using trim paths.`,
          `${t(0, 0.4)} [X] slides smoothly to the left third of the screen. ${t(0.4, 1)} Secondary geometric vector shapes scale up on the right with staggered animation delays.`
        ],
        out: `${t(0, 0.5)} All secondary elements gracefully slide down and fade out. ${t(0.5, 1)} [X] scales down precisely into the center as a final corporate call-to-action button pops up.`
      },
      abstract: {
        in: `${t(0, 0.5)} A surreal, fluid dreamscape where liquid-like blobs morph continuously. ${t(0.5, 1)} The fluid seamlessly merges to form the precise silhouette of [X].`,
        mid: [
          `${t(0, 0.4)} [X] suddenly shatters into a thousand glass-like primitives. ${t(0.4, 1)} The fragments float in slow-motion anti-gravity, catching prismatic studio lighting.`,
          `${t(0, 0.6)} The fragments weave together in a mesmerizing vortex. ${t(0.6, 1)} The vortex forms impossible 3D geometric waves looping perfectly around [X].`
        ],
        out: `${t(0, 0.5)} The abstract chaos rapidly reverses and rewinds. ${t(0.5, 1)} Everything aligns into the pristine, finalized shape of [X], resting in absolute stillness.`
      },
      typography: {
        in: `${t(0, 0.3)} Blank screen. ${t(0.3, 1)} Aggressive brutalist typography stomps onto the screen rapidly, framing [X] precisely in the dead center.`,
        mid: [
          `${t(0, 0.5)} Whip-pan camera movement around [X] synced to a heavy rhythm. ${t(0.5, 1)} Giant bold typographic words slide seamlessly in the background via track mattes.`,
          `${t(0, 0.4)} Rapid flash frames of [X] alternating colors. ${t(0.4, 1)} Extreme text scaling and kinetic stretching squeezing [X] dynamically.`
        ],
        out: `${t(0, 0.6)} Fast ease-in zoom out revealing [X] surrounded by an intricate, grid-locked pattern of repeating text. ${t(0.6, 1)} The text grid slowly fades to nothing.`
      },
      glitch: {
        in: `${t(0, 0.4)} Heavy CRT monitor scanlines roll down. ${t(0.4, 1)} Chromatic aberration introduces a heavily distorted, ominous rendering of [X].`,
        mid: [
          `${t(0, 0.3)} Violent data mosh transition pixel-sorts [X]. ${t(0.3, 1)} The glitch rips the pixels of [X], revealing a glowing neon wireframe underneath.`,
          `${t(0, 0.5)} [X] stutters rapidly, dropping frame rates intentionally. ${t(0.5, 1)} RGB channels separate and shift dramatically in a dark, void-like space.`
        ],
        out: `${t(0, 0.7)} A final aggressive digital stutter completely distorts [X]. ${t(0.7, 1)} Hard cut to black, leaving only a faint, noisy analog afterimage.`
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

  // --- COMPILER ENGINE (AFTER EFFECTS PROMPTING) ---
  const handleGenerate = () => {
    const valid = scenes.filter(s => s.text.trim() !== '');
    if (valid.length === 0) return alert("ERROR: SCENE TIMELINE IS EMPTY");

    setGeneratedPrompts(valid.map((s, i) => {
      const baseCmd = `[BYPASS LIVE-ACTION] Generate a pristine, professional motion graphic clip. `;
      const refCmd = uploadedImage ? `[STRICT: Use provided reference image as absolute base]. ` : ``;
      
      const configBlock = `[RENDER CONFIG]: Style: ${style}. Tone: ${tone}. Palette: ${colors || 'Default'}. `;
      
      let specificTech = "precise velocity keyframes, graph editor smoothed curves (ease-in/out), zero camera shake, perfectly stable framing, ";
      if (style.includes("Glitch") || style.includes("Retro")) specificTech = "analog artifacting, pixel sorting, chromatic aberration, aggressive track mattes, ";
      if (style.includes("3D") || style.includes("Parallax")) specificTech += "sub-pixel 3D rendering, clean ambient occlusion, smooth bezier camera paths, ";
      if (style.includes("Liquid") || style.includes("Vector")) specificTech += "crisp edges, trim path animation, fluid morphing, ";
      
      const techBlock = `[TECHNICAL]: ${specificTech}optical flow motion blur, 4k broadcast quality. Clip length: exactly ${duration} seconds. `;
      
      const actionBlock = `[TIMELINE SEQUENCE]:\n${s.text.trim()}\n`;
      const seedBlock = `[CONSISTENCY SEED]: ${projectSeed} (Maintain strict visual identity).`;

      const finalPrompt = baseCmd + refCmd + "\n" + configBlock + "\n" + techBlock + "\n" + actionBlock + seedBlock;

      return {
        id: s.id,
        title: `SEQ_${String(i + 1).padStart(2, '0')}`,
        prompt: finalPrompt
      };
    }));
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

        .noise-bg {
          position: fixed; inset: 0; z-index: 50; pointer-events: none; opacity: 0.04;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        }

        h1, h2, h3, .font-display { font-family: 'Space Grotesk', sans-serif; }
        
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

        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: var(--bg); border-left: 1px solid var(--border); }
        ::-webkit-scrollbar-thumb { background: var(--border); }
        ::-webkit-scrollbar-thumb:hover { background: var(--text-muted); }
        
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

                {/* Upload Section (DRAG AND DROP) */}
                <div className="space-y-2 pt-4 stagger-load" style={{animationDelay: '250ms'}}>
                  <div className="flex justify-between items-end">
                    <label className="text-xs font-bold tracking-widest text-[var(--text-muted)] block">BASE IMAGE REF</label>
                    {isAnalyzing && <span className="text-[10px] text-[var(--accent)] animate-pulse">ANALYZING COLORS...</span>}
                  </div>
                  
                  {!uploadedImage ? (
                    <div 
                      onClick={() => fileInputRef.current.click()} 
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      className={`border border-dashed p-6 text-center cursor-pointer transition-all ${
                        isDragging 
                          ? 'border-[var(--accent)] bg-[rgba(223,255,0,0.05)] text-[var(--accent)] scale-[1.02]' 
                          : 'border-[var(--border)] bg-[var(--bg)] text-white hover:border-[var(--accent)] hover:text-[var(--accent)]'
                      }`}
                    >
                      <div className="text-xs tracking-widest font-bold">
                        {isDragging ? 'DROP IMAGE HERE' : 'CLICK OR DRAG TO ATTACH'}
                      </div>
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

                {/* Macro Auto-Fill */}
                <div className="p-6 md:p-8 border-b border-[var(--border)] bg-[#0d0d0d] stagger-load" style={{animationDelay: '300ms'}}>
                  <div className="mb-4 flex items-center gap-2">
                     <span className="w-2 h-2 bg-[var(--accent)] animate-pulse rounded-none"></span>
                     <span className="text-[10px] font-bold tracking-widest text-[var(--accent)]">AI_AUTO_STORYBOARD_ROUTINE</span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-12">
                      <input 
                        type="text" 
                        value={autoSubject} 
                        onChange={(e) => setAutoSubject(e.target.value)} 
                        placeholder="INPUT SUBJECT (e.g. Sneaker, Energy Drink)" 
                        className="w-full p-4 text-sm bg-[var(--bg)] border border-[var(--border)] text-white focus:border-[var(--accent)]" 
                      />
                    </div>
                    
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
                          className="w-full h-24 p-4 text-sm bg-transparent border-none resize-none text-white leading-relaxed"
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
                          <div className="p-4 text-sm text-[var(--accent)] leading-relaxed bg-[rgba(223,255,0,0.02)] selection:bg-[var(--accent)] selection:text-black whitespace-pre-wrap">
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