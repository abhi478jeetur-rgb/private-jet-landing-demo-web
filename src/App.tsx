import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './index.css';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const navItems = ['Start', 'Story', 'Rates', 'Benefits', 'FAQ'];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="demo-banner">
        This is a demo website. Visit our main site at <a href="https://newaihubber.com" target="_blank" rel="noopener noreferrer">newaihubber.com</a>
      </div>

      <section className="relative h-screen overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_091828_e240eb17-6edc-4129-ad9d-98678e3fd238.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        
        <div className="absolute inset-0 bg-black/30" />

        <div className="relative h-full">
          <nav className="max-w-7xl mx-auto px-8 py-6">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-semibold text-gray-900">SkyElite</span>
              
              <div className="hidden md:flex items-center gap-8">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-gray-900 hover:text-gray-700 transition-colors font-medium"
                  >
                    {item}
                  </a>
                ))}
              </div>

              <button
                className="md:hidden p-2 text-gray-900"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="md:hidden absolute left-8 right-8 mt-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-lg py-6 px-6"
                >
                  <div className="flex flex-col gap-4">
                    {navItems.map((item) => (
                      <a
                        key={item}
                        href="#"
                        className="text-gray-900 hover:text-gray-700 transition-colors font-medium text-lg py-2"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>

          <div className="flex-1 flex items-center justify-center -mt-80">
            <div className="text-center px-4 max-w-4xl mx-auto">
              <motion.p
                className="text-sm font-semibold text-gray-600 tracking-wider uppercase mb-4 opacity-0 animate-fade-in-up"
                style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}
              >
                Private Jets
              </motion.p>

              <div className="mb-6">
                <motion.h1
                  className="text-6xl md:text-7xl lg:text-8xl font-normal text-gray-500 leading-none tracking-tighter opacity-0 animate-fade-in-up"
                  style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
                >
                  Premium.
                </motion.h1>
                <motion.h1
                  className="text-6xl md:text-7xl lg:text-8xl font-normal text-[#202A36] leading-none tracking-tighter -mt-3 md:-mt-4 opacity-0 animate-fade-in-up"
                  style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}
                >
                  Accessible.
                </motion.h1>
              </div>

              <motion.p
                className="text-lg md:text-xl text-gray-600 mb-6 max-w-2xl mx-auto opacity-0 animate-fade-in-up"
                style={{ animationDelay: '700ms', animationFillMode: 'forwards' }}
              >
                Your dedication deserves recognition.
              </motion.p>

              <motion.div
                className="flex items-center justify-center gap-4 opacity-0 animate-fade-in-up"
                style={{ animationDelay: '900ms', animationFillMode: 'forwards' }}
              >
                <button className="px-6 py-3 rounded-full bg-gray-300 text-gray-800 font-medium hover:bg-gray-400 transition-colors">
                  Discover
                </button>
                <button className="px-6 py-3 rounded-full bg-[#202A36] text-white font-medium hover:bg-[#1a2229] transition-colors">
                  Book Now
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;