import { Layers, Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export function Navigation({ activeNav, scrollTo }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed top-[18px] left-1/2 -translate-x-1/2 z-[1000] w-[calc(100%-40px)] max-w-[1080px]">
      <div className="bg-white/85 dark:bg-[#0d0d1f]/90 backdrop-blur-xl border border-[#0055e51f] dark:border-white/10 rounded-full px-6 py-2.5 flex items-center justify-between gap-3 shadow-[0_2px_24px_rgba(0,85,229,0.1)]">
        <span
          className="font-black text-xl tracking-tight bg-gradient-to-br from-[#0055e5] to-[#5b4ac9] bg-clip-text text-transparent cursor-pointer whitespace-nowrap"
          onClick={() => scrollTo("home")}
        >
          Code Live
        </span>
        <ul className="hidden md:flex items-center gap-1 list-none">
          {["home", "about", "services", "products", "contact"].map((item) => (
            <li key={item}>
              <button
                onClick={() => scrollTo(item)}
                className={`font-semibold text-[0.76rem] px-4 py-1.5 rounded-full transition-all ${
                  activeNav === item
                    ? "text-[#0055e5] bg-[#0055e512]"
                    : "text-[#3a3a5c] dark:text-white/70 hover:bg-[#0055e512] hover:text-[#0055e5]"
                }`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            </li>
          ))}
        </ul>
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-[#f4f6ff] dark:bg-white/10 border border-[#0055e526] dark:border-white/10 text-[#0055e5] dark:text-white hover:bg-[#eff1ff] dark:hover:bg-white/20 transition-all"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="group relative font-space-mono text-[0.67rem] font-bold text-[#0055e5] dark:text-white px-5 py-2 rounded-full overflow-hidden transition-colors"
          >
            <div className="absolute inset-0 bg-white dark:bg-white/10 border border-[#0055e533] dark:border-white/20 rounded-full group-hover:bg-[#f0f3ff] dark:group-hover:bg-white/20 transition-colors" />
            <span className="relative z-10 uppercase tracking-wider">
              Get a Quote
            </span>
          </button>
        </div>
        <button className="md:hidden text-[#0055e5]">
          <Layers size={20} />
        </button>
      </div>
    </nav>
  );
}