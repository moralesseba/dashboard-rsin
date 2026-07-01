export default function MetallicBackground({ children }) {
  return (
    <div
      className="relative overflow-hidden min-h-screen"
      style={{
        background: `linear-gradient(135deg, #0a0a1a 0%, #0d0d2b 15%, #12103a 30%, #0d0d2b 45%, #1a1040 60%, #0d0d2b 75%, #0a0a1a 100%)`,
      }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(94,196,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(94,196,255,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Partículas decorativas */}
      <div className="absolute top-20 left-20 w-24 h-24 bg-purple-500/5 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-32 right-20 w-32 h-32 bg-blue-400/5 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/3 right-1/4 w-20 h-20 bg-pink-400/5 rounded-full blur-2xl pointer-events-none animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-purple-600/3 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '1.5s' }} />

      {/* Líneas de brillo decorativas */}
      <div className="absolute top-0 left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-blue-400/20 to-transparent" />
      <div className="absolute bottom-0 left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-purple-400/20 to-transparent" />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
