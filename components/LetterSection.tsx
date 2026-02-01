'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

export default function LetterSection() {
  const [showMakduuModal, setShowMakduuModal] = useState(false);
  const [showHopeBar, setShowHopeBar] = useState(false);
  const [hopeProgress, setHopeProgress] = useState(1);

  const handleHopeHover = () => {
    setShowHopeBar(true);
    let progress = 1;
    const interval = setInterval(() => {
      progress += 2;
      if (progress >= 100) {
        setHopeProgress(100);
        clearInterval(interval);
      } else {
        setHopeProgress(progress);
      }
    }, 30);
  };

  const letterContent = `Tu bolli paragraph write kar,
Mi tula pan mahitiye mi tya peksha jastach karel kayam... 😎

Kay lihu tuzyabaddal Makduu 🐵
Tu aalya pasun mazi life track var aali asa mhanu shakto... ❤️‍🩹

Tu jevha aaleli tevha mi maybe laksh pan dil nasel tuzyakade... 🥲
Pan aata mazi life tuzyashivay imagine pan nahi hot bala... 🤍

Tu mazyasobat aahe hya sathi mi forever grateful asel... 🥰

Pahile friend zalo,
Te pan kasa notes aani te 🎧
😅😅

Magh Best friends...
Roj chatting karan
Roj bhandan
Kadhi tu manvnar kadhi mi ♥️

Pan tu mazyavar kadhi give up nahi kela...
Tya goshti mule mi ajun padlo tuzyasathi mazi bihaaree 🫠

Aata tu bolli kay te situationship te khitri aahe,
Te kahi pan aso,
Konti pan ship aso mala tu pahije fakt end takk... 🧿🤌🏻

Aani tula mazi 1% hope tar mahitich ye na... 💫

Baki kahi pan aso jar sobat yaych rahil tar to decision tuzach rahil kayam... 💯

Bass mi tyach divasachi vaat pahtoy... 🫶🏻`;

  return (
    <section className="relative w-full py-20 px-4 bg-gradient-to-b from-pink-50 via-white to-lavender-50 overflow-hidden">
      <div className="max-w-3xl mx-auto">
        {/* Floating bow at top */}
        <div className="flex justify-center mb-12">
          <div className="text-5xl animate-float-slow">🎀</div>
        </div>

        {/* Letter Card */}
        <div
          className="glass-effect rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden animate-fade-in-up"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10,50 Q20,40 30,50 T50,50' fill='none' stroke='%23FFB6C1' opacity='0.1' strokeWidth='0.5'/%3E%3C/svg%3E")`,
          }}
        >
          {/* Decorative hearts */}
          <div className="absolute top-6 right-8 text-2xl animate-float">❤️</div>
          <div className="absolute bottom-8 left-6 text-2xl opacity-60 animate-float-slow" style={{ animationDelay: '1s' }}>💕</div>

          {/* Letter Title */}
          <h2 className="font-serif text-4xl md:text-5xl text-pink-600 mb-8 text-center">
            Dear Chikku... 🎀
          </h2>

          {/* Letter Content */}
          <div className="space-y-4 text-gray-700 font-light leading-relaxed text-base md:text-lg whitespace-pre-line">
            {letterContent.split('\n').map((line, idx) => {
              // Make "Makduu 🐵" clickable
              if (line.includes('Makduu 🐵')) {
                return (
                  <div key={idx} className="space-y-1">
                    {line.split('Makduu 🐵').map((part, i) => (
                      <span key={i}>
                        {part}
                        {i === 0 && (
                          <button
                            onClick={() => setShowMakduuModal(true)}
                            className="cursor-pointer hover:text-pink-600 hover:underline transition-colors font-medium"
                          >
                            Makduu 🐵
                          </button>
                        )}
                      </span>
                    ))}
                  </div>
                );
              }

              // Make "1% hope 💫" interactive
              if (line.includes('1% hope')) {
                return (
                  <div key={idx} onMouseEnter={handleHopeHover} className="space-y-2">
                    <div className="cursor-pointer hover:text-pink-600 transition-colors">
                      {line}
                    </div>
                    {showHopeBar && (
                      <div className="space-y-2 animate-fade-in-up">
                        <div className="w-full bg-pink-100 rounded-full h-3 overflow-hidden">
                          <div
                            className={`bg-gradient-to-r from-pink-400 to-pink-600 h-full rounded-full transition-all duration-500 ${hopeProgress === 100 ? 'animate-neon-pulse' : 'shadow-lg'
                              }`}
                            style={{ width: `${hopeProgress}%` }}
                          />
                        </div>
                        {hopeProgress === 100 && (
                          <div className="text-center text-pink-600 font-semibold animate-fade-in-up">
                            But my hope for us is 100% 💕
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              }

              return <div key={idx}>{line}</div>;
            })}
          </div>

          {/* Signature */}
          <div className="mt-12 text-right space-y-2">
            <p className="font-serif text-2xl text-pink-600">Forever yours,</p>
            <p className="font-serif text-xl text-pink-500">[Nonsense] 💕🎀</p>
          </div>
        </div>
      </div>

      {/* Makduu Modal */}
      {showMakduuModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl animate-fade-in-up relative">
            <button
              onClick={() => setShowMakduuModal(false)}
              className="absolute top-4 right-4 p-2 hover:bg-pink-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-6">
              <h3 className="font-serif text-3xl text-pink-600">
                Our special Makduu moment 🐵💕
              </h3>

              {/* Makduu Photo */}
              <div className="bg-white rounded-xl overflow-hidden border-4 border-pink-200 shadow-lg">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20251224_163134-aPR38c8TPXw1BrGd29qxaeZlrXJ2Js.jpg"
                  alt="Our Makduu moments"
                  className="w-full h-auto max-h-80 object-cover"
                  crossOrigin="anonymous"
                />
                <div className="p-4 bg-white">
                  <p className="text-pink-600 font-light text-sm">
                    Our Makduu moments 🐵💕
                  </p>
                </div>
              </div>

              <p className="text-gray-700 font-light">
                Every moment with you is precious and unforgettable. 💫
              </p>

              <button
                onClick={() => setShowMakduuModal(false)}
                className="w-full bg-gradient-to-r from-pink-400 to-pink-500 text-white py-2 rounded-lg hover:shadow-lg transition-all duration-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
