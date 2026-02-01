'use client';

export default function Footer() {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long'
  });

  return (
    <footer className="w-full py-12 px-4 bg-gradient-to-b from-lavender-50 to-pink-100">
      <div className="max-w-6xl mx-auto">
        {/* Decorative divider */}
        <div className="flex justify-center mb-8">
          <div className="text-3xl animate-shimmer">🎀 ✨ 🎀</div>
        </div>

        {/* Footer content */}
        <div className="text-center space-y-4">
          <p className="text-gray-700 text-lg font-light">
            Made with love, just for you, Chikku ✨🎀
          </p>

          <p className="text-gray-600 font-light">
            {currentDate}
          </p>

          <p className="font-serif text-2xl text-pink-600 pt-4">
            [Nonsense] 💕
          </p>

          <p className="text-gray-600 italic font-light pt-2">
            P.S. Bass mi tyach divasachi vaat pahtoy... 🫶🏻
          </p>
        </div>

        {/* Floating hearts animation */}
        <div className="flex justify-center gap-12 mt-12">
          <div className="text-2xl animate-float">❤️</div>
          <div className="text-2xl animate-float opacity-60" style={{ animationDelay: '0.5s' }}>
            💕
          </div>
          <div className="text-2xl animate-float opacity-40" style={{ animationDelay: '1s' }}>
            ❤️
          </div>
          <div className="text-2xl animate-float opacity-60" style={{ animationDelay: '1.5s' }}>
            💕
          </div>
        </div>
      </div>
    </footer>
  );
}
