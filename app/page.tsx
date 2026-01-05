"use client";

import { useState, useEffect } from 'react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    'https://placehold.co/1200x600/0f172a/FFFFFF?text=Solar+Farm+in+Nigeria',
    'https://placehold.co/1200x600/1e293b/FFFFFF?text=Commercial+Solar+Installation',
    'https://placehold.co/1200x600/334155/FFFFFF?text=Rural+Mini-Grid+Project'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const whySolarBubbles = [
    { label: "Save 80%", desc: "Slash electricity bills" },
    { label: "24/7 Power", desc: "No more outages" },
    { label: "Eco-Safe", desc: "Zero emissions" },
    { label: "Low Cost", desc: "Payback in 2–4 years" },
    { label: "Value ↑", desc: "Boost property worth" },
  ];

  const whyChooseItems = [
    { icon: "🇳🇬", title: "Built for Nigeria", desc: "Systems engineered for dust, heat & voltage swings." },
    { icon: "🔧", title: "End-to-End Service", desc: "Design, install, maintain — we handle it all." },
    { icon: "💼", title: "Trusted by Giants", desc: "MTN, Shell, Chrones & more rely on us." }
  ];

  const clients = [
    { name: "MTN", initial: "M" },
    { name: "Shell", initial: "S" },
    { name: "Chrones", initial: "C" }
  ];

  return (
    <div className="font-sans text-gray-800 bg-white">
      {/* TWO-LAYER HEADER */}
      <header className="sticky top-0 z-50">
        {/* LAYER 1: Dark Blue Bar — Logo left, Contact Us right */}
        <div className="bg-slate-900 text-white py-2 px-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center font-bold text-slate-900">FS</div>
            <span className="font-bold">Flemtec Solar</span>
          </div>
          <a
            href="/contact"
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 text-sm font-bold px-4 py-1 rounded-full transition whitespace-nowrap"
          >
            Contact Us
          </a>
        </div>

        {/* LAYER 2: Navigation — MENU CENTERED with LIGHT SQUARE BUTTONS */}
        <div className="bg-white/95 backdrop-blur-sm border-b border-gray-200 px-4 py-3">
          <div className="flex justify-center">
            <nav className="hidden md:flex space-x-3">
              {['Home', 'About', 'Solutions', 'Why Solar?'].map((item, i) => (
                <a
                  key={i}
                  href={i === 0 ? '/' : i === 1 ? '/menu' : i === 2 ? '#solutions' : '#why'}
                  className="px-5 py-2 text-slate-900 font-medium bg-white rounded-md shadow-sm hover:shadow-md hover:bg-amber-50 transition-all duration-200 whitespace-nowrap"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:hidden flex justify-center mt-2">
            <button
              className="text-slate-900 text-xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white py-4 space-y-3 text-center border-t border-gray-200">
            <a href="/" className="block px-4 py-2 text-slate-900 hover:bg-amber-50 rounded-md transition">Home</a>
            <link href="/menu" className="block px-4 py-2 text-slate-900 hover:bg-amber-50 rounded-md transition">Aboutrrr</link>
            <a href="/projects" className="block px-4 py-2 text-slate-900 hover:bg-amber-50 rounded-md transition">projecteee</a>
            <a href="#why" className="block px-4 py-2 text-slate-900 hover:bg-amber-50 rounded-md transition">Why Solar?</a>
          </div>
        )}
      </header>

      {/* Hero with Rotating Background */}
      <section
        id="home"
        className="relative h-[70vh] min-h-[500px] flex items-center justify-center text-center text-white"
      >
        <div
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{
            backgroundImage: `url(${heroImages[currentImageIndex]})`,
          }}
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 px-4 max-w-4xl">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 drop-shadow-md">
            Integrated Renewable Energy for Nigeria
          </h1>
          <p className="text-lg md:text-xl mb-8 opacity-90 drop-shadow">
            Like Rubitec, Flemtec Solar provides solar, mini-grids, agrosolar & hybrid systems to power rural and urban Nigeria.
          </p>
          <a
            href="/contact"
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-3 px-8 rounded-full text-lg transition transform hover:scale-105 shadow-lg inline-block"
          >
            Get a Free Assessment
          </a>
        </div>

        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentImageIndex(i)}
              className={`w-3 h-3 rounded-full transition ${
                i === currentImageIndex ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* WHY SOLAR? — CENTERED BUBBLES */}
      <section id="why" className="py-14 bg-slate-50 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Why Solar?</h2>
          <div className="flex justify-center">
            <div className="flex overflow-x-auto gap-6 pb-4 hide-scrollbar max-w-4xl">
              {whySolarBubbles.map((item, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 w-36 h-36 bg-white rounded-full flex flex-col items-center justify-center p-3 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-amber-100"
                >
                  <div className="font-bold text-amber-600 text-sm text-center">{item.label}</div>
                  <div className="text-xs text-gray-500 text-center mt-1 px-2">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Flemtec */}
      <section id="about" className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">About Flemtec Solar</h2>
            <p className="text-gray-700 mb-4">
              Flemtec Solar is a Nigerian company specializing in Renewable Energy — specifically Solar, Inverter, Backup Systems, Mini-Grids, and Agrosolar solutions.
            </p>
            <p className="text-gray-700 mb-6">
              With over 60% of Nigerians lacking reliable grid access, our vision is to be an Integrated Renewable Energy company and Independent Power Producer — just like Rubitec — serving rural and urban communities.
            </p>
            <a
              href="/contact"
              className="inline-block bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg font-medium"
            >
              Partner With Us
            </a>
          </div>
          <div className="bg-gradient-to-br from-amber-50 to-slate-100 rounded-2xl h-64 flex items-center justify-center border">
            <span className="text-slate-800 font-medium text-center px-6">
              Agrosolar • Mini-Grids • C&I Projects
            </span>
          </div>
        </div>
      </section>

      {/* Why Choose Flemtec */}
      <section className="py-16 bg-gradient-to-r from-slate-900 to-slate-800 text-white px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Why Choose Flemtec Solar?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {whyChooseItems.map((item, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl hover:bg-white/20 transition border border-white/20"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm opacity-90">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-slate-900 mb-8">Trusted By Industry Leaders</h3>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
            {clients.map((client, i) => (
              <div
                key={i}
                className="w-20 h-20 md:w-24 md:h-24 rounded-xl bg-slate-100 flex items-center justify-center border-2 border-slate-200"
              >
                <span className="text-2xl font-bold text-slate-800">{client.initial}</span>
              </div>
            ))}
          </div>
          <p className="text-gray-600 mt-6">
            Including MTN, Shell, Chrones, and other leading organizations.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 text-center bg-gradient-to-r from-amber-400 to-amber-500 text-slate-900">
        <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Electrify Your Community?</h3>
        <p className="max-w-xl mx-auto mb-6 opacity-90">
          Get a free site survey, system design, and quote — no obligation.
        </p>
        <a
          href="/contact"
          className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-8 rounded-full text-lg inline-block shadow-lg"
        >
          Contact Us Today
        </a>
      </section>

      <footer className="bg-slate-900 text-white py-6 text-center text-sm">
        © {new Date().getFullYear()} Flemtec Solar. Integrated Renewable Energy for Nigeria.
      </footer>

      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
 