import React, { useState, useEffect, useRef } from "react";
import { 
  Volume2, 
  VolumeX, 
  Flame, 
  Droplet, 
  Library, 
  Activity, 
  Play, 
  Pause, 
  HelpCircle,
  Sparkles
} from "lucide-react";

interface SoundscapeLayer {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  benefit: string;
  frequency: string;
  volume: number;
  isActive: boolean;
  colorClass: string;
}

export default function HearthSoundscape() {
  const [isPlayingGlobal, setIsPlayingGlobal] = useState<boolean>(false);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  
  // Array of layered synthesizers
  const [layers, setLayers] = useState<SoundscapeLayer[]>([
    {
      id: "hearth_fire",
      name: "Cozy Hearth Flame",
      icon: <Flame className="w-4 h-4 text-amber-600" />,
      description: "Organic wood fire popping & warm thermal low hum.",
      benefit: "Soothes task anxiety, creates a safe emotional space.",
      frequency: "Low frequency rumble + intermittent high pop crackle",
      volume: 0.5,
      isActive: false,
      colorClass: "bg-amber-50 border-amber-200"
    },
    {
      id: "forest_rain",
      name: "Gentle Forest Rain",
      icon: <Droplet className="w-4 h-4 text-emerald-600" />,
      description: "Low-pass modulated Brownian filter sweeps resembling rainfall.",
      benefit: "Masks unpredictable office or residential background noise.",
      frequency: "Sweeping noise band filter from 200Hz to 650Hz",
      volume: 0.4,
      isActive: false,
      colorClass: "bg-emerald-50 border-emerald-200"
    },
    {
      id: "library_drone",
      name: "Cozy Academic Hum",
      icon: <Library className="w-4 h-4 text-stone-600" />,
      description: "Tri-tone vintage wooden library resonance hum.",
      benefit: "Fosters steady intellectual momentum and steady flow.",
      frequency: "Warm harmonic series (85Hz, 123Hz, 171Hz sine blend)",
      volume: 0.3,
      isActive: false,
      colorClass: "bg-stone-100 border-stone-300"
    },
    {
      id: "binaural_beats",
      name: "Alpha Binaural Beats",
      icon: <Activity className="w-4 h-4 text-indigo-600" />,
      description: "Left/Right phase offset generating a 12Hz mental trigger.",
      benefit: "Triggers deep active concentration and neuro-associative focus.",
      frequency: "Left 200Hz, Right 212Hz (12Hz Alpha pulse)",
      volume: 0.3,
      isActive: false,
      colorClass: "bg-indigo-50 border-indigo-200"
    },
  ]);

  // Audio nodes and context reference holders to prevent memory leaks and duplicate triggers
  const audioCtxRef = useRef<AudioContext | null>(null);
  
  // Layer gain nodes & generator references
  const mainGainRef = useRef<GainNode | null>(null);
  const campfireGainRef = useRef<GainNode | null>(null);
  const rainGainRef = useRef<GainNode | null>(null);
  const libraryGainRef = useRef<GainNode | null>(null);
  const binauralGainRef = useRef<GainNode | null>(null);

  // Buffer sources & oscillator nodes for cleanup on disable
  const rainSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const rainLfoRef = useRef<OscillatorNode | null>(null);
  
  const libraryOscsRef = useRef<OscillatorNode[]>([]);
  const binauralOscsRef = useRef<OscillatorNode[]>([]);
  const flameIntervalRef = useRef<any>(null);

  // State mapping for visualizer bar levels
  const [visualizerBars, setVisualizerBars] = useState<number[]>([15, 8, 22, 10, 31, 16, 25, 12, 18, 9, 27, 14]);

  // Handle visualizer animation loop
  useEffect(() => {
    let animId: number;
    let counter = 0;
    
    const animateVisualizer = () => {
      counter++;
      if (isPlayingGlobal) {
        setVisualizerBars(prev => 
          prev.map((val, idx) => {
            // compute organic breathing sin wave offsets mapped to index
            const noise = Math.sin(counter * 0.15 + idx * 0.5) * 12 + Math.cos(counter * 0.08 - idx) * 8;
            const computed = Math.max(4, Math.min(45, Math.round(24 + noise)));
            return computed;
          })
        );
      } else {
        // settle back to resting state
        setVisualizerBars(prev => prev.map(val => Math.max(3, Math.round(val * 0.85))));
      }
      animId = requestAnimationFrame(animateVisualizer);
    };

    animId = requestAnimationFrame(animateVisualizer);
    return () => cancelAnimationFrame(animId);
  }, [isPlayingGlobal]);

  // Cleans all synth threads
  const stopAllAudioGenerations = () => {
    // 1. Rain sources
    if (rainSourceRef.current) {
      try { rainSourceRef.current.stop(); } catch(e){}
      rainSourceRef.current.disconnect();
      rainSourceRef.current = null;
    }
    if (rainLfoRef.current) {
      try { rainLfoRef.current.stop(); } catch(e){}
      rainLfoRef.current.disconnect();
      rainLfoRef.current = null;
    }

    // 2. Library drone
    libraryOscsRef.current.forEach(osc => {
      try { osc.stop(); } catch(e){}
      osc.disconnect();
    });
    libraryOscsRef.current = [];

    // 3. Binaural oscs
    binauralOscsRef.current.forEach(osc => {
      try { osc.stop(); } catch(e){}
      osc.disconnect();
    });
    binauralOscsRef.current = [];

    // 4. Fire Intermittent Click Thread
    if (flameIntervalRef.current) {
      clearInterval(flameIntervalRef.current);
      flameIntervalRef.current = null;
    }
  };

  // Instantiates or returns existing context
  const getOrCreateAudioContext = (): AudioContext => {
    if (!audioCtxRef.current) {
      // support cross browser contexts safely
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtxClass();
      audioCtxRef.current = ctx;

      // Master output Node
      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(0.85, ctx.currentTime);
      mainGain.connect(ctx.destination);
      mainGainRef.current = mainGain;

      // Build dedicated sub-mixer channel gains
      campfireGainRef.current = ctx.createGain();
      rainGainRef.current = ctx.createGain();
      libraryGainRef.current = ctx.createGain();
      binauralGainRef.current = ctx.createGain();

      campfireGainRef.current.connect(mainGain);
      rainGainRef.current.connect(mainGain);
      libraryGainRef.current.connect(mainGain);
      binauralGainRef.current.connect(mainGain);
    }
    return audioCtxRef.current;
  };

  // Synchronizes synthesis nodes with current configuration layers model
  const syncSynthesizers = () => {
    const ctx = audioCtxRef.current;
    if (!ctx || !isPlayingGlobal) return;

    if (ctx.state === "suspended") {
      ctx.resume();
    }

    // Capture volume multipliers
    const fireLayer = layers.find(l => l.id === "hearth_fire")!;
    const rainLayer = layers.find(l => l.id === "forest_rain")!;
    const libraryLayer = layers.find(l => l.id === "library_drone")!;
    const binauralLayer = layers.find(l => l.id === "binaural_beats")!;

    // 1. FIRE SYNTHESIZER CHANNEL
    if (campfireGainRef.current) {
      campfireGainRef.current.gain.setValueAtTime(
        fireLayer.isActive ? fireLayer.volume * 0.95 : 0.0001,
        ctx.currentTime
      );
    }
    
    if (fireLayer.isActive && !flameIntervalRef.current) {
      const triggerPop = () => {
        if (!ctx || ctx.state !== "running") return;
        try {
          // Low warm fireplace thud sound
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = 45 + Math.random() * 65; 
          gain.gain.setValueAtTime(0.015 + Math.random() * 0.025, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.06 + Math.random() * 0.09);
          
          // High crisp embers popping sound 
          const crackleOsc = ctx.createOscillator();
          const crackleGain = ctx.createGain();
          crackleOsc.type = "triangle";
          crackleOsc.frequency.value = 1400 + Math.random() * 1200;
          crackleGain.gain.setValueAtTime(0.006 + Math.random() * 0.012, ctx.currentTime);
          crackleGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.01 + Math.random() * 0.02);
          
          if (campfireGainRef.current) {
            osc.connect(gain).connect(campfireGainRef.current);
            crackleOsc.connect(crackleGain).connect(campfireGainRef.current);
          }
          
          osc.start();
          crackleOsc.start();
          osc.stop(ctx.currentTime + 0.16);
          crackleOsc.stop(ctx.currentTime + 0.04);
        } catch(e) {}
      };

      flameIntervalRef.current = setInterval(() => {
        if (Math.random() > 0.45) {
          triggerPop();
        }
      }, 160);
    } else if (!fireLayer.isActive && flameIntervalRef.current) {
      clearInterval(flameIntervalRef.current);
      flameIntervalRef.current = null;
    }

    // 2. FOREST RAIN FILTER SWEEPS CHANNEL
    if (rainGainRef.current) {
      rainGainRef.current.gain.setValueAtTime(
        rainLayer.isActive ? rainLayer.volume * 0.9 : 0.0001,
        ctx.currentTime
      );
    }

    if (rainLayer.isActive && !rainSourceRef.current) {
      try {
        const bufferSize = 2.5 * ctx.sampleRate;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        let lastOut = 0.0;
        
        // Loop generation of high fidelity natural brown noise approximation
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + (0.022 * white)) / 1.022;
          lastOut = data[i];
          data[i] *= 3.8; // scaling up amplitude to rich audible range
        }

        const source = ctx.createBufferSource();
        source.buffer = noiseBuffer;
        source.loop = true;

        // Create low-pass sweeps
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 380;

        // Dynamically sweep the filter using LFO to model rain dynamics
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.12; // slow drift 8 seconds cycle
        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 140; 

        lfo.connect(lfoGain).connect(filter.frequency);
        source.connect(filter).connect(rainGainRef.current!);

        lfo.start();
        source.start();

        rainSourceRef.current = source;
        rainLfoRef.current = lfo;
      } catch(e) {}
    } else if (!rainLayer.isActive && rainSourceRef.current) {
      try { rainSourceRef.current.stop(); } catch(e){}
      try { rainLfoRef.current?.stop(); } catch(e){}
      rainSourceRef.current = null;
      rainLfoRef.current = null;
    }

    // 3. COZY LIBRARY THREE-TONE HUM CHANNEL
    if (libraryGainRef.current) {
      libraryGainRef.current.gain.setValueAtTime(
        libraryLayer.isActive ? libraryLayer.volume * 0.8 : 0.0001,
        ctx.currentTime
      );
    }

    if (libraryLayer.isActive && libraryOscsRef.current.length === 0) {
      try {
        const frequencies = [85, 123, 171]; // blended low resonance tones
        frequencies.forEach(freq => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          
          osc.type = "sine";
          osc.frequency.value = freq;
          
          // modulate amplitude slightly to prevent digital cold stiffness
          oscGain.gain.setValueAtTime(0.33, ctx.currentTime);
          
          osc.connect(oscGain).connect(libraryGainRef.current!);
          osc.start();
          libraryOscsRef.current.push(osc);
        });
      } catch(e) {}
    } else if (!libraryLayer.isActive && libraryOscsRef.current.length > 0) {
      libraryOscsRef.current.forEach(o => {
        try { o.stop(); } catch(e){}
      });
      libraryOscsRef.current = [];
    }

    // 4. ALPHA BINAURAL BRAINWAVE GENERATOR CHANNEL
    if (binauralGainRef.current) {
      binauralGainRef.current.gain.setValueAtTime(
        binauralLayer.isActive ? binauralLayer.volume * 0.75 : 0.0001,
        ctx.currentTime
      );
    }

    if (binauralLayer.isActive && binauralOscsRef.current.length === 0) {
      try {
        // Binaural beats require left and right separated signals
        const oscL = ctx.createOscillator();
        const oscR = ctx.createOscillator();
        
        oscL.frequency.value = 200; // Carrier
        oscR.frequency.value = 212; // Modulated carrier offset for 12Hz Alpha stimulus

        const panL = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
        const panR = ctx.createStereoPanner ? ctx.createStereoPanner() : null;

        if (panL && panR) {
          panL.pan.value = -1;
          panR.pan.value = 1;
          
          oscL.connect(panL).connect(binauralGainRef.current!);
          oscR.connect(panR).connect(binauralGainRef.current!);
        } else {
          // split fallback using merger nodes
          const merger = ctx.createChannelMerger(2);
          oscL.connect(merger, 0, 0);
          oscR.connect(merger, 0, 1);
          merger.connect(binauralGainRef.current!);
        }

        oscL.start();
        oscR.start();

        binauralOscsRef.current = [oscL, oscR];
      } catch(e) {}
    } else if (!binauralLayer.isActive && binauralOscsRef.current.length > 0) {
      binauralOscsRef.current.forEach(o => {
        try { o.stop(); } catch(e){}
      });
      binauralOscsRef.current = [];
    }
  };

  // Synchronizers change triggers
  useEffect(() => {
    if (isPlayingGlobal) {
      syncSynthesizers();
    } else {
      stopAllAudioGenerations();
    }
  }, [isPlayingGlobal, layers]);

  // Cleanup on unmount or routing changes
  useEffect(() => {
    return () => {
      stopAllAudioGenerations();
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, []);

  const handleToggleGlobalPlay = () => {
    getOrCreateAudioContext();
    setIsPlayingGlobal(!isPlayingGlobal);
  };

  const handleToggleLayer = (id: string) => {
    getOrCreateAudioContext();
    setLayers(prev => 
      prev.map(l => {
        if (l.id === id) {
          const updatedActive = !l.isActive;
          // auto enable global play if we activate an individual layer
          if (updatedActive && !isPlayingGlobal) {
            setIsPlayingGlobal(true);
          }
          return { ...l, isActive: updatedActive };
        }
        return l;
      })
    );
  };

  const handleVolumeChange = (id: string, newVol: number) => {
    setLayers(prev => 
      prev.map(l => l.id === id ? { ...l, volume: newVol } : l)
    );
  };

  return (
    <div className="bg-white rounded-[32px] border border-brand-border p-6 shadow-sm flex flex-col relative overflow-hidden" id="hearth_soundscape_card">
      <div className="absolute top-0 right-0 w-24 h-24 bg-brand-stone/15 rounded-full blur-xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-[#8C887D] font-mono font-bold">Atmospheres</span>
          <h3 className="text-lg font-serif text-brand-charcoal flex items-center gap-2 mt-0.5">
            <Volume2 className="w-5 h-5 text-brand-sage animate-pulse" />
            Hearth Soundscapes
          </h3>
        </div>
        <button
          onClick={() => setShowExplanation(!showExplanation)}
          className="p-1.5 rounded-lg border border-brand-border hover:bg-brand-sand text-brand-muted hover:text-brand-charcoal hover:shadow-xs transition duration-200 cursor-pointer text-xs flex items-center gap-1"
          id="btn_ambient_info"
          title="Learn scientific benefits of noise layers"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span className="text-[10px] uppercase font-mono font-bold hidden sm:inline">Science</span>
        </button>
      </div>

      <p className="text-xs text-brand-muted leading-relaxed font-serif italic mb-4">
        Client-side sound synthesis. Blend ambient waves together for uninterrupted concentration.
      </p>

      {/* Science benefits card drawer */}
      {showExplanation && (
        <div className="bg-brand-sand/50 border border-brand-stone rounded-2xl p-4 text-xs space-y-3 mb-4 animate-fade-in text-left">
          <h4 className="font-semibold text-brand-charcoal flex items-center gap-1 text-xs">
            <Sparkles className="w-3.5 h-3.5 text-brand-sage" />
            Neurobiological Benefits
          </h4>
          <div className="space-y-2 leading-relaxed text-brand-muted">
            <p>
              <strong>Sound Masking:</strong> Continuous low-pass dynamic filters mapping rainfall reduce the cognitive impact of sporadic domestic disturbances.
            </p>
            <p>
              <strong>Neural Entrainment:</strong> Binaural Alpha waves establish a subtle 12Hz phase-offset in auditory pathways, which is biologically optimal for sustained vocabulary recall and semantic study states.
            </p>
          </div>
        </div>
      )}

      {/* Interactive Global Master Control Switch */}
      <div className="bg-brand-cream/60 border border-brand-border p-4 rounded-2xl mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={handleToggleGlobalPlay}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition duration-200 cursor-pointer shadow-sm ${
              isPlayingGlobal
                ? "bg-brand-sage hover:bg-brand-sage-dark text-[#F9F7F2]"
                : "bg-brand-sand hover:bg-brand-stone text-brand-charcoal"
            }`}
            id="btn_toggle_global_audio"
          >
            {isPlayingGlobal ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </button>
          <div className="text-left">
            <p className="text-xs font-semibold text-brand-charcoal">
              {isPlayingGlobal ? "Atmosphere Active" : "Soundscape Muted"}
            </p>
            <p className="text-[9px] font-mono uppercase tracking-wider text-brand-muted mt-0.5 animate-pulse">
              {isPlayingGlobal ? "Synthesizing real-time sound models" : "Select layers below to begin focus session"}
            </p>
          </div>
        </div>

        {/* Visual equalizer display representation */}
        <div className="flex items-end gap-0.5 h-6">
          {visualizerBars.map((h, i) => (
            <div 
              key={i} 
              className={`w-1 bg-brand-sage rounded-t transition-all duration-300 ${isPlayingGlobal ? "opacity-100" : "opacity-35"}`} 
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>

      {/* Layer selector dials list */}
      <div className="space-y-3.5 text-left">
        {layers.map((layer) => (
          <div 
            key={layer.id}
            className={`p-3.5 border rounded-xl transition duration-200 ${
              layer.isActive 
                ? "bg-white border-brand-sage/40 shadow-xs" 
                : "bg-brand-cream/35 border-brand-border"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <button
                  onClick={() => handleToggleLayer(layer.id)}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition ${
                    layer.isActive ? "bg-brand-sage text-[#F9F7F2]" : "bg-brand-sand text-brand-muted"
                  }`}
                >
                  {layer.icon}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span 
                      onClick={() => handleToggleLayer(layer.id)}
                      className="text-xs font-semibold font-serif text-brand-charcoal cursor-pointer hover:text-brand-sage transition"
                    >
                      {layer.name}
                    </span>
                    {layer.isActive && (
                      <span className="text-[8px] font-mono font-bold uppercase text-brand-sage bg-brand-stone/30 px-1 py-0.2 rounded">
                        On
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-brand-muted truncate mt-0.5">{layer.description}</p>
                </div>
              </div>

              {/* Toggle slider switch */}
              <button
                onClick={() => handleToggleLayer(layer.id)}
                className={`w-8 h-4.5 rounded-full transition-colors relative cursor-pointer flex-shrink-0 ${
                  layer.isActive ? "bg-brand-sage" : "bg-brand-border"
                }`}
              >
                <div className={`w-3.5 h-3.5 bg-white rounded-full absolute top-0.5 transition-transform ${
                  layer.isActive ? "left-4" : "left-0.5"
                }`} />
              </button>
            </div>

            {/* Slider to adjust volume if active */}
            {layer.isActive && (
              <div className="mt-3.5 flex items-center justify-between gap-3 bg-brand-sand/30 p-2 border border-brand-border rounded-lg animate-fade-in">
                <div className="flex items-center gap-1">
                  <Volume2 className="w-3.5 h-3.5 text-brand-sage" />
                  <span className="text-[9px] font-mono text-brand-muted uppercase font-bold">Vol: {Math.round(layer.volume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={layer.volume}
                  onChange={(e) => handleVolumeChange(layer.id, parseFloat(e.target.value))}
                  className="w-1/2 h-1 bg-brand-sand rounded-lg appearance-none cursor-pointer accent-brand-sage"
                />
                <span className="text-[8px] font-mono text-brand-muted-light truncate font-semibold max-w-[120px] uppercase">{layer.benefit.split(",")[0]}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
