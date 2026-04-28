export function GlobalStyles() {
  return (
    <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');
      
      .font-montserrat { font-family: 'Montserrat', sans-serif; }
      .font-space-mono { font-family: 'Space Mono', monospace; }

      ::-webkit-scrollbar { width: 8px; }
      ::-webkit-scrollbar-track { background: #f4f6ff; }
      ::-webkit-scrollbar-thumb { background: #0055e526; border-radius: 99px; }
      ::-webkit-scrollbar-thumb:hover { background: #0055e54d; }

      .mask-radial {
        mask-image: radial-gradient(ellipse 90% 90% at 50% 50%, black 20%, transparent 100%);
        -webkit-mask-image: radial-gradient(ellipse 90% 90% at 50% 50%, black 20%, transparent 100%);
      }
    `}</style>
  );
}
