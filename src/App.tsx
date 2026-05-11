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
        <span>🚀 This is a demo website created by</span>
        <a href="https://newaihubber.com" target="_blank" rel="noopener noreferrer">Hubber Web</a>
        <span>— Premium website design agency for coaches, consultants & course creators.</span>
        <a href="https://newaihubber.com" target="_blank" rel="noopener noreferrer" className="cta-button">Visit Hubber Web →</a>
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
                    href={`#${item.toLowerCase()}`}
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
                        href={`#${item.toLowerCase()}`}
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

      <section id="start" className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#202A36] mb-6">Premium Private Jets</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Experience the ultimate in luxury aviation. Our fleet of premium private jets offers unparalleled comfort, 
            safety, and style. Whether for business or leisure, SkyElite delivers an exceptional travel experience 
            that's accessible to those who appreciate the finer things in life.
          </p>
          <a href="https://newaihubber.com/services" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 bg-[#202A36] text-white font-medium rounded-full hover:bg-[#1a2229] transition-colors">
            Get a Custom Website for Your Business →
          </a>
        </div>
      </section>

      <section id="story" className="py-20 px-8 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#202A36] mb-12 text-center">Our Story</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-[#202A36] mb-4">Luxury Redefined</h3>
              <p className="text-gray-600 mb-6">
                SkyElite was founded on a simple belief: everyone deserves access to premium private jet travel. 
                We've curated a fleet of the finest aircraft, equipped with world-class amenities and staffed by 
                experienced professionals who prioritize your comfort and safety.
              </p>
              <p className="text-gray-600">
                From intimate executive flights to grand celebrations, we tailor every journey to your unique needs. 
                Our commitment to excellence has made us the preferred choice for discerning travelers worldwide.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#202A36] mb-4">Global Reach, Personal Touch</h3>
              <p className="text-gray-600 mb-6">
                With access to over 5,000 aircraft worldwide, SkyElite offers seamless connectivity to destinations 
                across the globe. Our dedicated team works around the clock to ensure every detail of your journey 
                is perfected.
              </p>
              <p className="text-gray-600">
                From takeoff to landing, experience the difference of traveling with a company that truly values 
                your time and investment. Join thousands of satisfied clients who have made SkyElite their trusted 
                aviation partner.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="rates" className="py-20 px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#202A36] mb-12 text-center">Our Rates</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-semibold text-[#202A36] mb-4">Light Jet</h3>
              <p className="text-4xl font-bold text-[#202A36] mb-2">$4,500</p>
              <p className="text-gray-500 mb-6">per flight hour</p>
              <ul className="text-left space-y-3 text-gray-600">
                <li>✓ Up to 7 passengers</li>
                <li>✓ 1,200 nm range</li>
                <li>✓ Luggage capacity: 60 cu ft</li>
                <li>✓ Wi-Fi available</li>
              </ul>
            </div>
            <div className="bg-[#202A36] rounded-2xl p-8 text-center text-white">
              <h3 className="text-2xl font-semibold mb-4">Mid-Size Jet</h3>
              <p className="text-4xl font-bold mb-2">$7,800</p>
              <p className="text-gray-400 mb-6">per flight hour</p>
              <ul className="text-left space-y-3 text-gray-300">
                <li>✓ Up to 9 passengers</li>
                <li>✓ 2,500 nm range</li>
                <li>✓ Luggage capacity: 120 cu ft</li>
                <li>✓ Full Wi-Fi & entertainment</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-semibold text-[#202A36] mb-4">Heavy Jet</h3>
              <p className="text-4xl font-bold text-[#202A36] mb-2">$12,500</p>
              <p className="text-gray-500 mb-6">per flight hour</p>
              <ul className="text-left space-y-3 text-gray-600">
                <li>✓ Up to 14 passengers</li>
                <li>✓ 4,000+ nm range</li>
                <li>✓ Luggage capacity: 300 cu ft</li>
                <li>✓ Private suites available</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="benefits" className="py-20 px-8 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#202A36] mb-12 text-center">Why Choose SkyElite</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-semibold text-[#202A36] mb-2">Safety First</h3>
              <p className="text-gray-600">Wyas audited operators with impeccable safety records.</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">⏱️</div>
              <h3 className="text-xl font-semibold text-[#202A36] mb-2">Time Saver</h3>
              <p className="text-gray-600">No security lines, no delays. Fly on your schedule.</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-semibold text-[#202A36] mb-2">Global Access</h3>
              <p className="text-gray-600">5,000+ aircraft worldwide ready for your next destination.</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-semibold text-[#202A36] mb-2">Luxury Experience</h3>
              <p className="text-gray-600">Premium interiors with gourmet catering and top amenities.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#202A36] mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <details className="bg-gray-50 rounded-xl p-6 group">
              <summary className="font-semibold text-[#202A36] cursor-pointer list-none flex justify-between items-center">
                How far in advance should I book?
                <span className="text-2xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-4 text-gray-600">
                While we can accommodate last-minute requests, we recommend booking at least 48 hours in advance 
                to ensure the best availability and pricing. For peak seasons or special events, earlier booking is advised.
              </p>
            </details>
            <details className="bg-gray-50 rounded-xl p-6 group">
              <summary className="font-semibold text-[#202A36] cursor-pointer list-none flex justify-between items-center">
                Can I customize my flight experience?
                <span className="text-2xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-4 text-gray-600">
                Absolutely! From catering preferences to specific aircraft requirements, we tailor every aspect 
                of your journey. Our team is available 24/7 to accommodate special requests.
              </p>
            </details>
            <details className="bg-gray-50 rounded-xl p-6 group">
              <summary className="font-semibold text-[#202A36] cursor-pointer list-none flex justify-between items-center">
                What airports can you fly to?
                <span className="text-2xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-4 text-gray-600">
                We have access to over 40,000 airports worldwide, including thousands of private terminals 
                not serviced by commercial airlines. This gives you the flexibility to land closer to your destination.
              </p>
            </details>
            <details className="bg-gray-50 rounded-xl p-6 group">
              <summary className="font-semibold text-[#202A36] cursor-pointer list-none flex justify-between items-center">
                Is pricing all-inclusive?
                <span className="text-2xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-4 text-gray-600">
                Our quoted prices include crew, fuel, and landing fees. Additional services like catering, 
                ground transportation, or in-flight entertainment can be arranged at your request.
              </p>
            </details>
          </div>
        </div>
      </section>

      <footer className="bg-[#202A36] text-white py-12 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <span className="text-2xl font-semibold">SkyElite</span>
              <p className="text-gray-400 mt-2">Premium Private Jets</p>
            </div>
            <div className="text-center">
              <p className="text-gray-400">
                Demo website by <a href="https://newaihubber.com" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">Hubber Web</a>
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Premium websites for coaches, consultants & creators
              </p>
            </div>
            <div className="flex gap-6">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-500">
            <p>© 2026 SkyElite. All rights reserved.</p>
            <p className="mt-2 text-sm">
              Powered by <a href="https://newaihubber.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">Hubber Web</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;