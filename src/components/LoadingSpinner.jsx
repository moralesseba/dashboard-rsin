export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div
        className="w-12 h-12 rounded-full border-4 border-white/10 border-t-blue-400"
        style={{ animation: 'spin 0.9s linear infinite' }}
      />
      <p className="text-gray-500 text-sm">Cargando datos desde rsin_dw…</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export function ErrorBanner({ message }) {
  return (
    <div className="neon-card rounded-2xl p-6 border border-pink-500/30 bg-pink-500/5 text-center my-8">
      <p className="text-pink-400 font-semibold text-lg mb-1">⚠️ No se pudo conectar a la base de datos</p>
      <p className="text-gray-400 text-sm mb-3">{message}</p>
      <p className="text-gray-500 text-xs">
        Asegúrate de que <strong className="text-gray-300">XAMPP esté corriendo</strong> y el
        servidor API esté activo en el puerto 3001.
      </p>
      <code className="block mt-3 text-xs text-blue-300 bg-white/5 px-4 py-2 rounded-lg">
        cd backend &amp;&amp; node server.js
      </code>
    </div>
  );
}
