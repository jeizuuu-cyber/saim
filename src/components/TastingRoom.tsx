import { useState, useEffect, useRef } from "react";
import { X, Volume2, VolumeX, Wind, Flame, CloudRain, Sparkles, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface TastingRoomProps {
  isOpen: boolean;
  onClose: () => void;
}

type SoundType = "forest" | "rain" | "fireplace";

export default function TastingRoom({ isOpen, onClose }: TastingRoomProps) {
  const [activeSound, setActiveSound] = useState<SoundType | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [poemIndex, setPoemIndex] = useState(0);

  // Web Audio Synth references
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthNodesRef = useRef<{
    noiseSource?: AudioBufferSourceNode;
    gainNode?: GainNode;
    filterNode?: BiquadFilterNode;
    lfo?: OscillatorNode;
    intervalId?: any;
  }>({});

  const poems = [
    {
      title: "유대관령망친정 (逾大關嶺望親庭)",
      poet: "신사임당 (申師任堂)",
      original: "慈親鶴髮在臨瀛\n身向長安獨去情\n回首北坪時一望\n白雲飛下暮山靑",
      translation: "늙으신 어머님 고향 땅에 두고\n외로이 서울 길로 가오며\n머리 돌려 저녁 산길 바라보니\n흰 구름 두둥실 아래 푸른 산이 슬프네.",
      meaning: "대관령을 넘으며 친정어머니를 향한 지극한 효심과 절제된 슬픔을 노래한 한시입니다."
    },
    {
      title: "사친 (思親)",
      poet: "신사임당 (申師任堂)",
      original: "千里家山萬疊峰\n歸心長在夢魂中\n寒松亭畔雙輪月\n鏡浦臺前一陣風",
      translation: "천 리 떨어진 친정집은 만첩 산에 가렸으니\n가고 싶은 내 마음 언제나 꿈속에 사네.\n한송정 가의 두 바퀴 둥근 달빛,\n경포대 앞에는 차가운 한결바람.",
      meaning: "가까이 갈 수 없는 그리움을 자연의 여백에 의지해 표현한, 사임의 철학적 깊이를 보여주는 대표작입니다."
    }
  ];

  // Initialize Audio Context on user click
  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass) {
        audioCtxRef.current = new AudioCtxClass();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
  };

  const stopAllSounds = () => {
    // Clear any sound generation loops/intervals
    if (synthNodesRef.current.intervalId) {
      clearInterval(synthNodesRef.current.intervalId);
      synthNodesRef.current.intervalId = null;
    }

    try {
      if (synthNodesRef.current.noiseSource) {
        synthNodesRef.current.noiseSource.stop();
        synthNodesRef.current.noiseSource.disconnect();
      }
      if (synthNodesRef.current.lfo) {
        synthNodesRef.current.lfo.stop();
        synthNodesRef.current.lfo.disconnect();
      }
      if (synthNodesRef.current.filterNode) {
        synthNodesRef.current.filterNode.disconnect();
      }
      if (synthNodesRef.current.gainNode) {
        synthNodesRef.current.gainNode.disconnect();
      }
    } catch (e) {
      // already stopped or not started
    }

    synthNodesRef.current = {};
  };

  // Sound generator
  const playSynthesizedSound = (type: SoundType) => {
    stopAllSounds();
    initAudio();

    const ctx = audioCtxRef.current;
    if (!ctx) return;

    // Create a white noise buffer
    const bufferSize = 2 * ctx.sampleRate;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const filterNode = ctx.createBiquadFilter();
    const gainNode = ctx.createGain();

    noiseSource.connect(filterNode);
    filterNode.connect(gainNode);
    gainNode.connect(ctx.destination);

    gainNode.gain.setValueAtTime(isMuted ? 0 : 0.05, ctx.currentTime);

    if (type === "forest") {
      // Wind: Low-pass filter with slow frequency LFO
      filterNode.type = "lowpass";
      filterNode.frequency.setValueAtTime(400, ctx.currentTime);
      filterNode.Q.setValueAtTime(3, ctx.currentTime);

      const lfo = ctx.createOscillator();
      lfo.frequency.setValueAtTime(0.15, ctx.currentTime); // 0.15 Hz slow sweep

      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(250, ctx.currentTime); // sweep range

      lfo.connect(lfoGain);
      lfoGain.connect(filterNode.frequency);

      lfo.start();
      synthNodesRef.current.lfo = lfo;

      noiseSource.start();
      synthNodesRef.current.noiseSource = noiseSource;
      synthNodesRef.current.gainNode = gainNode;
      synthNodesRef.current.filterNode = filterNode;
    } else if (type === "rain") {
      // Rain: High-pass noise with volume sputtering
      filterNode.type = "bandpass";
      filterNode.frequency.setValueAtTime(1500, ctx.currentTime);
      filterNode.Q.setValueAtTime(1.5, ctx.currentTime);

      gainNode.gain.setValueAtTime(isMuted ? 0 : 0.04, ctx.currentTime);

      noiseSource.start();
      synthNodesRef.current.noiseSource = noiseSource;
      synthNodesRef.current.gainNode = gainNode;
      synthNodesRef.current.filterNode = filterNode;

      // Sputter LFO or interval to mimic falling drops
      const intervalId = setInterval(() => {
        if (!isMuted && gainNode) {
          const randVolume = 0.02 + Math.random() * 0.03;
          gainNode.gain.setValueAtTime(randVolume, ctx.currentTime);
        }
      }, 120);
      synthNodesRef.current.intervalId = intervalId;
    } else if (type === "fireplace") {
      // Fireplace: Low filter and sharp crackles via intervals
      filterNode.type = "lowpass";
      filterNode.frequency.setValueAtTime(180, ctx.currentTime);

      noiseSource.start();
      synthNodesRef.current.noiseSource = noiseSource;
      synthNodesRef.current.gainNode = gainNode;
      synthNodesRef.current.filterNode = filterNode;

      const intervalId = setInterval(() => {
        if (!isMuted && ctx) {
          // Trigger a short crackle sound
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          
          osc.type = "triangle";
          osc.frequency.setValueAtTime(80 + Math.random() * 150, ctx.currentTime);
          
          oscGain.gain.setValueAtTime(0.08, ctx.currentTime);
          oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

          osc.connect(oscGain);
          oscGain.connect(ctx.destination);

          osc.start();
          osc.stop(ctx.currentTime + 0.1);
        }
      }, 450);
      synthNodesRef.current.intervalId = intervalId;
    }
  };

  const handleSoundToggle = (sound: SoundType) => {
    initAudio();
    if (activeSound === sound) {
      stopAllSounds();
      setActiveSound(null);
    } else {
      setActiveSound(sound);
      playSynthesizedSound(sound);
    }
  };

  // Apply mute
  useEffect(() => {
    if (synthNodesRef.current.gainNode) {
      if (isMuted) {
        synthNodesRef.current.gainNode.gain.setValueAtTime(0, audioCtxRef.current?.currentTime || 0);
      } else {
        const defaultGain = activeSound === "rain" ? 0.04 : 0.05;
        synthNodesRef.current.gainNode.gain.setValueAtTime(defaultGain, audioCtxRef.current?.currentTime || 0);
      }
    }
  }, [isMuted]);

  // Clean up on unmount or close
  useEffect(() => {
    if (!isOpen) {
      stopAllSounds();
      setActiveSound(null);
    }
    return () => stopAllSounds();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-brand-ink/40 backdrop-blur-md">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full border border-brand-ink/10 hover:border-brand-ink text-brand-ink cursor-pointer transition-colors z-55"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center bg-brand-cream border border-brand-sand rounded-lg p-6 md:p-12 relative overflow-hidden shadow-2xl">
          {/* Decorative Corner Borders */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-brand-olive/30" />
          <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-brand-olive/30" />
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-brand-olive/30" />
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-brand-olive/30" />

          {/* Left Column: Traditional Poem & Art Card (7 cols) */}
          <div className="md:col-span-7 space-y-6 md:border-r border-brand-sand md:pr-10">
            <span className="font-sans text-[10px] tracking-[0.3em] text-brand-olive font-medium uppercase block">
              SAIM'S LITERARY GALLERY
            </span>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif-kr text-xl font-light text-brand-ink">
                  {poems[poemIndex].title}
                </h3>
                <span className="font-serif-kr text-xs text-brand-olive/80">
                  {poems[poemIndex].poet}
                </span>
              </div>

              {/* Poem Content container with subtle traditional Hanji lines */}
              <div className="bg-white/40 border border-brand-sand p-6 rounded-lg relative space-y-4 shadow-none">
                <p className="font-serif-kr text-xs md:text-sm text-stone-500 italic whitespace-pre-line leading-relaxed text-center">
                  {poems[poemIndex].original}
                </p>
                <div className="h-[1px] bg-brand-sand w-12 mx-auto" />
                <p className="font-serif-kr text-xs md:text-sm text-stone-600 whitespace-pre-line leading-relaxed text-center font-light">
                  {poems[poemIndex].translation}
                </p>
              </div>

              <div className="flex justify-between items-center pt-2">
                <p className="font-serif-kr text-[11px] text-stone-500 max-w-[80%] font-light">
                  {poems[poemIndex].meaning}
                </p>
                <button
                  onClick={() => setPoemIndex((prev) => (prev === 0 ? 1 : 0))}
                  className="font-serif-kr text-xs text-brand-olive hover:underline cursor-pointer"
                >
                  다음 시 감상
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Audio & Sound Controller (5 cols) */}
          <div className="md:col-span-5 flex flex-col items-center justify-center space-y-8 py-4">
            <div className="text-center space-y-2">
              <span className="font-sans text-[10px] tracking-[0.25em] text-brand-olive font-medium uppercase block">
                VIRTUAL SOUND ROOM
              </span>
              <h4 className="font-serif-kr text-lg font-light text-brand-ink">
                가상 음소(音所)
              </h4>
              <p className="font-serif-kr text-[11px] text-stone-500 max-w-[240px] mx-auto leading-normal font-light">
                조선 자연의 소리를 들으며, 사임의 여백과 고결한 향을 가상으로 느껴보세요.
              </p>
            </div>

            {/* Ripple Wave Animation */}
            <div className="relative w-32 h-32 flex items-center justify-center bg-white/40 border border-brand-sand rounded-full">
              {activeSound && !isMuted ? (
                <>
                  <motion.div
                    animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                    className="absolute w-20 h-20 border border-brand-olive/40 rounded-full"
                  />
                  <motion.div
                    animate={{ scale: [1, 1.5], opacity: [0.4, 0] }}
                    transition={{ repeat: Infinity, duration: 2, delay: 0.8, ease: "easeOut" }}
                    className="absolute w-20 h-20 border border-brand-olive/30 rounded-full"
                  />
                </>
              ) : null}
              <div className="relative z-10 w-16 h-16 bg-brand-cream border border-brand-olive/40 rounded-full flex items-center justify-center text-brand-olive shadow-none">
                {activeSound ? (
                  isMuted ? (
                    <VolumeX className="w-5 h-5 text-stone-400 animate-pulse" />
                  ) : (
                    <Volume2 className="w-5 h-5 text-brand-olive animate-bounce" />
                  )
                ) : (
                  <Heart className="w-5 h-5 text-brand-olive/30" />
                )}
              </div>
            </div>

            {/* Ambient Sound Selection Row */}
            <div className="flex flex-col gap-2.5 w-full">
              <span className="font-serif-kr text-[10px] font-medium text-stone-400 text-center uppercase tracking-wider block">
                전통 음향 경치 선택
              </span>
              <div className="grid grid-cols-3 gap-2 w-full">
                {/* Forest Wind */}
                <button
                  onClick={() => handleSoundToggle("forest")}
                  className={`p-3 rounded-lg border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                    activeSound === "forest"
                      ? "bg-brand-olive border-transparent text-brand-cream font-medium shadow-none"
                      : "bg-white/60 border-brand-sand text-stone-600 hover:border-brand-olive hover:text-brand-ink"
                  }`}
                >
                  <Wind className="w-4 h-4" />
                  <span className="font-serif-kr text-[10px]">대숲 바람</span>
                </button>

                {/* Rain */}
                <button
                  onClick={() => handleSoundToggle("rain")}
                  className={`p-3 rounded-lg border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                    activeSound === "rain"
                      ? "bg-brand-olive border-transparent text-brand-cream font-medium shadow-none"
                      : "bg-white/60 border-brand-sand text-stone-600 hover:border-brand-olive hover:text-brand-ink"
                  }`}
                >
                  <CloudRain className="w-4 h-4" />
                  <span className="font-serif-kr text-[10px]">기와 빗소리</span>
                </button>

                {/* Fireplace */}
                <button
                  onClick={() => handleSoundToggle("fireplace")}
                  className={`p-3 rounded-lg border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                    activeSound === "fireplace"
                      ? "bg-brand-olive border-transparent text-brand-cream font-medium shadow-none"
                      : "bg-white/60 border-brand-sand text-stone-600 hover:border-brand-olive hover:text-brand-ink"
                  }`}
                >
                  <Flame className="w-4 h-4" />
                  <span className="font-serif-kr text-[10px]">소나무 화로</span>
                </button>
              </div>
            </div>

            {/* Mute and Control buttons */}
            {activeSound && (
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="text-[10px] font-sans font-medium uppercase tracking-wider text-brand-olive hover:underline cursor-pointer flex items-center gap-1.5 mt-2"
              >
                {isMuted ? "Unmute" : "Mute Sound"}
              </button>
            )}
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
}
