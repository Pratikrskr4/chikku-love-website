'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const photos = [
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20251221_114558-AEJdYTUbKu4DhAnIMBHcycE2YjOkDt.jpg',
    caption: 'That smile that lights up my world 💕'
  },
  {
    url: '/chikku-photo-1.jpg',
    caption: 'Your happiness is my favorite thing 🌟'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20251224_163134-aPR38c8TPXw1BrGd29qxaeZlrXJ2Js.jpg',
    caption: 'Our Makduu moments 🐵💕',
    isMakduu: true
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20251223_155630-OE81AHh4N5ywphjke3iC4EVXVbGhqG.jpg',
    caption: 'Finding beauty in simple moments 🌸'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20251224_154623-LRQiZZ6SOHioBRDSrBCJAv3M2wYuDt.jpg',
    caption: 'Living our best life together 🚗✨'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20251221_114627-luQuvIkv7l0tTfWjl4fS77tejjpe8S.jpg',
    caption: 'Confidence looks good on you 🎀'
  },
  {
    url: '/chikku-photo-2.jpg',
    caption: 'From college days to forever days 💫'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20251225_094435-tSUZ4aocMYH7RpSjA6IU1a929gbkaQ.jpg',
    caption: 'Just being perfectly you 🤍'
  },
];

export default function PhotoGallery() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const nextPhoto = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % photos.length);
    }
  };

  const prevPhoto = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + photos.length) % photos.length);
    }
  };

  return (
    <section className="w-full py-20 px-4 bg-gradient-to-b from-lavender-50 to-pink-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-pink-600 mb-2">
            Our Memories Together
          </h2>
          <p className="text-gray-500 text-lg">📸</p>
        </div>

        {/* Photo Grid - Polaroid Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {photos.map((photo, idx) => {
            // Generate a random rotation between -2 and 2 degrees for each card
            const randomRotation = (Math.random() * 4 - 2).toFixed(2);

            return (
              <button
                key={idx}
                onClick={() => setSelectedIdx(idx)}
                className="group flex flex-col cursor-pointer transition-all duration-300 transform hover:scale-105"
                style={{ transform: `rotate(${randomRotation}deg)` }}
              >
                {/* Polaroid Frame */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden border-4 border-pink-200 transition-all duration-300 group-hover:shadow-2xl group-hover:rotate-0">
                  {/* Image container */}
                  <div className="relative w-full aspect-square overflow-hidden bg-gradient-to-br from-pink-50 to-lavender-50">
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      crossOrigin="anonymous"
                    />

                    {/* Bow sticker */}
                    <div className="absolute top-2 right-2 text-xl z-10 group-hover:scale-110 transition-transform animate-float-slow">
                      🎀
                    </div>
                  </div>

                  {/* Polaroid Caption Area */}
                  <div className="p-4 bg-white">
                    <p className="text-center text-gray-700 font-light text-sm leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </div>

                {/* Rotate indicator */}
                <div className="text-center mt-2 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  Click to view
                </div>
              </button>
            );
          })}
        </div>

        {/* Lightbox */}
        {selectedIdx !== null && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="relative max-w-4xl w-full animate-fade-in-up">
              {/* Close button */}
              <button
                onClick={() => setSelectedIdx(null)}
                className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full transition-all z-10"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              {/* Main photo - Polaroid Style */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl border-4 border-pink-200 max-w-2xl">
                <img
                  src={photos[selectedIdx].url}
                  alt={photos[selectedIdx].caption}
                  className="w-full h-auto max-h-[500px] object-cover"
                  crossOrigin="anonymous"
                />
                <div className="p-8 bg-white">
                  <p className="text-center text-gray-800 font-light text-lg mb-3">
                    {photos[selectedIdx].caption}
                  </p>
                  <p className="text-center text-gray-400 text-sm">
                    {selectedIdx + 1} / {photos.length}
                  </p>
                </div>
              </div>

              {/* Navigation buttons */}
              <button
                onClick={prevPhoto}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 p-3 bg-white/20 hover:bg-white/40 rounded-full transition-all"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
              <button
                onClick={nextPhoto}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 p-3 bg-white/20 hover:bg-white/40 rounded-full transition-all"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
