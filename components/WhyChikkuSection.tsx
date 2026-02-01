'use client';

import { useEffect, useRef } from 'react';

const reasons = [
  'You never gave up on me',
  'You brought my life back on track',
  'Anghol nhi karat tri pnn',
  'From friends to best friends',
  'Our daily chats make my day',
  'Tu bihar sodun aali',
  'You let me make my decisions',
  'You\'re my end takk person',
  'Your smile lights up my world',
  'You\'re irreplaceable',
  'My Makduu',
  'Waiting for that special day with you'
];

export default function WhyChikkuSection() {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observerRef.current?.observe(card);
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observerRef.current?.unobserve(card);
      });
    };
  }, []);

  return (
    <section className="w-full py-20 px-4 bg-gradient-to-b from-lavender-50 to-pink-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-pink-600 mb-4">
            Why Chikku Is The Best
          </h2>
          <p className="text-pink-500 text-2xl">💖</p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => (
            <div
              key={idx}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className="opacity-0"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="bg-gradient-to-br from-pink-100 via-lavender-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 h-full flex items-center">
                <div className="flex items-start gap-4 w-full">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-br from-pink-400 to-pink-500 text-white font-semibold text-sm">
                      🎀
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-800 font-light text-base leading-relaxed">
                      {reason}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Decorative hearts */}
        <div className="flex justify-center gap-8 mt-16">
          <div className="text-4xl animate-float-slow">❤️</div>
          <div className="text-4xl animate-float opacity-60" style={{ animationDelay: '0.5s' }}>
            💕
          </div>
          <div className="text-4xl animate-float-slow opacity-40" style={{ animationDelay: '1s' }}>
            ❤️
          </div>
        </div>
      </div>
    </section>
  );
}
