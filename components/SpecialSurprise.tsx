'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function SpecialSurprise() {
  const [showSurprise, setShowSurprise] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!showSurprise) return;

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
      type: 'heart' | 'confetti';
      color: string;
    }> = [];

    const colors = ['#FFC0CB', '#FFB6C1', '#FFD700', '#E6E6FA', '#FFE4E1'];

    // Create confetti burst
    for (let i = 0; i < 100; i++) {
      const angle = (Math.PI * 2 * i) / 100;
      const velocity = 8 + Math.random() * 4;

      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        life: 1,
        type: Math.random() > 0.5 ? 'heart' : 'confetti',
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2; // gravity
        p.life -= 0.01;

        if (p.life <= 0) {
          particles.splice(idx, 1);
          return;
        }

        ctx.save();
        ctx.globalAlpha = p.life;

        if (p.type === 'heart') {
          ctx.font = '20px Arial';
          ctx.fillText('❤️', p.x, p.y);
        } else {
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x, p.y, 5, 5);
        }

        ctx.restore();
      });

      if (particles.length > 0) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, [showSurprise]);

  const handleSurpriseClick = () => {
    setShowSurprise(true);
  };

  const containerVariants: any = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.34, 1.56, 0.64, 1],
        staggerChildren: 0.3
      }
    }
  };

  const lineVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }
    }
  };

  return (
    <section className="w-full py-20 px-4 bg-gradient-to-b from-pink-50 to-lavender-50">
      <div className="max-w-3xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl text-pink-600 mb-4">
            A Special Surprise For Chikku
          </h2>
          <p className="text-gray-500">✨</p>
        </div>

        {/* Surprise Button */}
        <div className="flex justify-center">
          <button
            onClick={handleSurpriseClick}
            className="px-8 py-4 bg-gradient-to-r from-pink-400 to-pink-500 text-white text-lg font-semibold rounded-full hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-pulse-glow"
          >
            Chikku, Click Here! 💕
          </button>
        </div>
      </div>

      {/* Confetti Canvas */}
      <canvas
        ref={canvasRef}
        className={`fixed inset-0 pointer-events-none z-40 transition-opacity duration-300 ${showSurprise ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
      />

      {/* Ultra-Premium Surprise Modal */}
      <AnimatePresence>
        {showSurprise && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-2xl flex items-center justify-center p-4 z-50"
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="relative max-w-2xl w-full"
            >
              {/* Close button */}
              <button
                onClick={() => setShowSurprise(false)}
                className="absolute -top-4 -right-4 p-3 bg-white/90 hover:bg-white rounded-full transition-all z-10 shadow-lg hover:shadow-xl"
              >
                <X className="w-6 h-6 text-pink-600" />
              </button>

              {/* Decorative bows at top corners */}
              <div className="absolute -top-6 left-8 text-4xl animate-float-slow z-10">🎀</div>
              <div className="absolute -top-6 right-8 text-4xl animate-float z-10" style={{ animationDelay: '0.5s' }}>🎀</div>

              {/* Premium Glass Message Card */}
              <div
                className="rounded-3xl p-12 md:p-16 text-center space-y-8 relative overflow-hidden"
                style={{
                  background: 'rgba(255, 255, 255, 0.7)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.8)',
                  boxShadow: '0 20px 50px rgba(255, 182, 193, 0.5), 0 0 80px rgba(236, 72, 153, 0.2)'
                }}
              >
                {/* Small Title */}
                <motion.p
                  variants={lineVariants}
                  className="text-xs text-pink-500 font-semibold tracking-widest uppercase"
                >
                  A Special Message
                </motion.p>

                {/* Elegant Script Headline */}
                <motion.h3
                  variants={lineVariants}
                  className="text-6xl md:text-7xl text-pink-600"
                  style={{ fontFamily: "'Great Vibes', cursive", color: '#FFD700' }}
                >
                  Chikku,
                </motion.h3>

                {/* Message Body with better spacing */}
                <div className="space-y-6 text-gray-700 text-lg md:text-xl leading-relaxed font-light">
                  <motion.p variants={lineVariants}>
                    No matter what ship we're in - friendship, best friendship, or any other ship...
                  </motion.p>

                  <motion.div variants={lineVariants} className="relative">
                    <p className="text-pink-600 font-bold text-2xl md:text-3xl leading-relaxed" style={{ lineHeight: '1.6' }}>
                      I just want you by my side, END TAKK. 🧿🤌🏻
                    </p>
                  </motion.div>

                  <motion.div variants={lineVariants} className="relative inline-block">
                    <p>
                      It's actually 100% in my heart.
                      {/* Orbiting star */}
                      <span className="absolute top-1/2 left-1/2 text-2xl animate-orbit"></span>
                    </p>
                  </motion.div>

                  <motion.p variants={lineVariants} className="text-pink-500 text-xl">
                    Waiting for that special day... 🫶🏻
                  </motion.p>
                </div>

                {/* Elegant Divider */}
                <motion.div
                  variants={lineVariants}
                  className="w-32 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent mx-auto"
                />

                {/* Handwritten Signature */}
                <motion.p
                  variants={lineVariants}
                  className="text-3xl md:text-4xl text-pink-600"
                  style={{ fontFamily: "'Caveat', cursive" }}
                >
                  Made with Love,
                  <br />
                  <span className="text-pink-500">Nonsense 💕</span>
                </motion.p>

                {/* Premium Button with Shimmer */}
                <motion.button
                  variants={lineVariants}
                  onClick={() => setShowSurprise(false)}
                  className="button-shimmer mt-8 px-10 py-4 bg-gradient-to-r from-pink-300 via-pink-400 to-purple-300 text-white rounded-full text-lg font-medium hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  Close & Replay
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
