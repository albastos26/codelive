import React from "react";
import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer({ scrollTo }) {
  return (
    <footer className="bg-[#0d0d1f] py-20 px-6 md:px-10 text-white">
      <div className="max-w-[1080px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="font-black text-2xl tracking-tight bg-gradient-to-r from-[#5da0ff] to-[#a594f9] bg-clip-text text-transparent mb-4">
              Code Live
            </div>
            <p className="font-space-mono text-[0.66rem] text-white/40 leading-relaxed tracking-wider mb-8">
              Building the future,
              <br />
              one digital system at a time.
              <br />
              Kigali, Rwanda 🇷🇼
            </p>
            <div className="flex gap-3">
              {[<Github />, <Linkedin />, <Twitter />].map((icon, i) => (
                <div
                  key={i}
                  className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white/50 cursor-pointer hover:bg-white/10 hover:text-white transition-all"
                >
                  {React.cloneElement(icon, { size: 18 })}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h5 className="font-bold text-sm text-white/80 mb-6 uppercase tracking-widest">
              Navigation
            </h5>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Products", "Contact"].map(
                (link, i) => (
                  <li key={i}>
                    <button
                      onClick={() => scrollTo(link.toLowerCase())}
                      className="font-space-mono text-[0.62rem] text-white/40 hover:text-white transition-colors uppercase tracking-wider"
                    >
                      {link}
                    </button>
                  </li>
                ),
              )}
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-sm text-white/80 mb-6 uppercase tracking-widest">
              Services
            </h5>
            <ul className="space-y-3">
              {[
                "Custom Systems",
                "Web Apps",
                "Mobile Apps",
                "Integrations",
                "Cloud Solutions",
                "Maintenance",
              ].map((svc, i) => (
                <li
                  key={i}
                  className="font-space-mono text-[0.62rem] text-white/40 uppercase tracking-wider"
                >
                  {svc}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-sm text-white/80 mb-6 uppercase tracking-widest">
              Products
            </h5>
            <ul className="space-y-3">
              {[
                "Hospital Management",
                "NGO Management",
                "Business Suite",
                "CRM Systems",
              ].map((prod, i) => (
                <li
                  key={i}
                  className="font-space-mono text-[0.62rem] text-white/40 uppercase tracking-wider"
                >
                  {prod}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-space-mono text-[0.61rem] text-white/20 uppercase tracking-widest">
            © 2026 Code Live. All Rights Reserved.
          </div>
          <div className="font-space-mono text-[0.59rem] text-white/20 uppercase tracking-widest">
            Made in Rwanda 🇷🇼
          </div>
        </div>
      </div>
    </footer>
  );
}
