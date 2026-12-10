// Outboard motor with a gentle idle shake and bubbles trailing off the propeller.
export default function AnimatedMotor({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className="relative w-full">
      <style>{`
        .motor-idle { transform-origin: 75% 45%; animation: motor-idle 0.16s linear infinite; }
        @keyframes motor-idle {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(0.15px, -0.25px) rotate(0.04deg); }
          75% { transform: translate(-0.15px, 0.25px) rotate(-0.04deg); }
        }
        .motor-bubbles circle { opacity: 0; animation: motor-bubble 2.4s ease-out infinite; }
        @keyframes motor-bubble {
          0% { transform: translate(0, 0); opacity: 0; }
          15% { opacity: 0.9; }
          100% { transform: translate(-90px, -40px); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .motor-idle { animation: none; }
          .motor-bubbles { display: none; }
        }
      `}</style>
      <div className={`motor-idle ${className}`}>
        <img src={src} alt={alt} className="block w-full h-auto" style={{ clipPath: "inset(3px 0)" }} />
      </div>
      <svg
        viewBox="0 0 339 608"
        className="motor-bubbles absolute inset-0 h-full w-full pointer-events-none"
        overflow="visible"
        fill="none"
        stroke="#bfdbfe"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="66" cy="520" r="6.8" style={{ animationDelay: "-0s" }} />
        <circle cx="72" cy="500" r="4.1" style={{ animationDelay: "-0.35s" }} />
        <circle cx="60" cy="545" r="5.4" style={{ animationDelay: "-0.7s" }} />
        <circle cx="80" cy="530" r="3.4" style={{ animationDelay: "-1.0s" }} />
        <circle cx="68" cy="485" r="4.7" style={{ animationDelay: "-1.35s" }} />
        <circle cx="76" cy="552" r="4.1" style={{ animationDelay: "-1.7s" }} />
        <circle cx="62" cy="508" r="2.7" style={{ animationDelay: "-2.05s" }} />
      </svg>
    </div>
  );
}
