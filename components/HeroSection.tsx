'use client';

import { useEffect, useRef, useState } from 'react';
import { Music, Pause } from 'lucide-react';

export default function HeroSection() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      type: 'petal' | 'sparkle';
    }> = [];

    // Create initial particles
    for (let i = 0; i < 30; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 2 + 1,
        life: 1,
        type: Math.random() > 0.5 ? 'petal' : 'sparkle'
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, idx) => {
        p.y += p.vy;
        p.x += p.vx;
        p.life -= 0.003;

        if (p.life <= 0) {
          particles[idx] = {
            x: Math.random() * canvas.width,
            y: -10,
            vx: (Math.random() - 0.5) * 2,
            vy: Math.random() * 2 + 1,
            life: 1,
            type: Math.random() > 0.5 ? 'petal' : 'sparkle'
          };
        }

        ctx.save();
        ctx.globalAlpha = p.life;

        if (p.type === 'petal') {
          ctx.fillStyle = '#FFE4E1';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#FFD700';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-pink-100 via-lavender-100 to-pink-50 flex items-center justify-center overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
      />

      {/* Music player button */}
      <button
        onClick={toggleMusic}
        className="absolute top-8 right-8 z-20 p-3 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:shadow-xl"
        aria-label="Toggle music"
      >
        {isPlaying ? (
          <Pause className="w-5 h-5 text-pink-500" />
        ) : (
          <Music className="w-5 h-5 text-pink-500" />
        )}
      </button>

      {/* Audio element */}
      <audio
        ref={audioRef}
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source
          src="https://assets.mixkit.co/active_storage/sfx/2432/2432-preview.mp3"
          type="audio/mpeg"
        />
      </audio>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 animate-fade-in">
        {/* Decorative bows */}
        <div className="absolute top-12 left-8 text-4xl animate-float-slow opacity-60">
          🎀
        </div>
        <div className="absolute top-16 right-12 text-4xl animate-float opacity-60" style={{ animationDelay: '1s' }}>
          🎀
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-6xl md:text-7xl text-pink-600 mb-4 drop-shadow-lg text-glow-pink">
          To My Chikku
        </h1>

        <div className="text-pink-500 text-3xl mb-6 animate-float-slow">
          💕🎀
        </div>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-600 font-light mb-12">
          A Little Something From the Heart
        </p>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-16 animate-bounce">
          <div className="text-pink-400 text-2xl">
            ❤️
          </div>
        </div>
      </div>
    </section>
  );
}
