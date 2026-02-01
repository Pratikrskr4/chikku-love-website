'use client';

import { useState } from 'react';

const jokes = [
  {
    title: 'The Notes Incident',
    emoji: '📝',
    content: 'When you discovered all my messy notes and still didn\'t judge me!',
    color: 'from-pink-200 to-pink-100'
  },
  {
    title: 'Headphone Talks',
    emoji: '🎧',
    content: 'Our endless conversations while wearing the same headphones 🎵',
    color: 'from-lavender-200 to-lavender-100'
  },
  {
    title: 'Daily Bhandan',
    emoji: '😤',
    content: 'We banter every single day but it\'s full of love',
    color: 'from-peach-200 to-peach-100'
  },
  {
    title: 'Manav Mode Activated',
    emoji: '🎭',
    content: 'When you put on your "serious mode" but I know you\'re laughing inside',
    color: 'from-mint-200 to-mint-100'
  },
  {
    title: 'Situationship Struggle',
    emoji: '😅',
    content: 'The status quo that we embrace and navigate together',
    color: 'from-sky-200 to-sky-100'
  },
  {
    title: 'End Takk Promise',
    emoji: '🤌🏻',
    content: 'No matter what, we\'re in this together till the very end',
    color: 'from-cream-200 to-cream-100'
  },
  {
    title: 'Our Secret Code',
    emoji: '🤫',
    content: 'Those little things only we understand and smile about',
    color: 'from-rose-200 to-rose-100'
  },
  {
    title: 'That Moment We...',
    emoji: '😂',
    content: 'The inside joke that will make us laugh forever',
    color: 'from-lilac-200 to-lilac-100'
  },
];

type FlipCard = typeof jokes[0];

function FlipCard({ joke, flipped, onFlip }: { joke: FlipCard; flipped: boolean; onFlip: () => void }) {
  return (
    <button
      onClick={onFlip}
      className={`h-48 rounded-xl cursor-pointer transition-all duration-500 transform relative ${flipped ? 'scale-95' : 'hover:scale-105'
        }`}
    >
      <div
        className={`w-full h-full rounded-xl p-6 flex flex-col items-center justify-center space-y-4 transform transition-all duration-500 ${flipped
            ? 'glass-effect'
            : `bg-gradient-to-br ${joke.color}`
          } shadow-lg`}
      >
        {!flipped ? (
          <>
            <div className="text-5xl animate-bounce">{joke.emoji}</div>
            <h3 className="font-semibold text-gray-800 text-center">{joke.title}</h3>
            <p className="text-xs text-gray-600 text-center">Click to reveal</p>
          </>
        ) : (
          <div className="space-y-3 text-center">
            <p className="text-gray-700 font-light text-sm">{joke.content}</p>
            <div className="flex justify-center gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1 h-1 bg-pink-400 rounded-full animate-shimmer"
                  style={{ animationDelay: `${i * 0.3}s` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </button>
  );
}

export default function FlipCardsSection() {
  const [flipped, setFlipped] = useState<{ [key: number]: boolean }>({});

  const toggleFlip = (idx: number) => {
    setFlipped((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <section className="w-full py-20 px-4 bg-gradient-to-b from-pink-50 via-white to-lavender-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-pink-600 mb-2">
            Our Cheeky Inside Jokes
          </h2>
          <p className="text-gray-500 text-lg">😄</p>
        </div>

        {/* Flip Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {jokes.map((joke, idx) => (
            <FlipCard
              key={idx}
              joke={joke}
              flipped={flipped[idx] || false}
              onFlip={() => toggleFlip(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
