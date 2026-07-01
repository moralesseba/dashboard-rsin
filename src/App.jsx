import { useState } from 'react';

// Layout
import MetallicBackground from './components/MetallicBackground';
import NavTabs            from './components/NavTabs';
import Filters            from './components/Filters';
import KPICard            from './components/KPICard';
import { LoadingSpinner, ErrorBanner } from './components/LoadingSpinner';

// Dashboard 1 — Atenciones
import TrendChart  from './components/TrendChart';
import HorarioChart from './components/HorarioChart';
import TopMeses    from './components/TopMeses';

// Dashboard 2 — Eficiencia Hospitalaria
import HospitalTiempoChart       from './components/HospitalTiempoChart';
import HospitalSatisfaccionChart from './components/HospitalSatisfaccionChart';
import TiempoSatisfaccionScatter from './components/TiempoSatisfaccionScatter';

// Dashboard 3 — Perfil de Pacientes
import AgeHistogram           from './components/AgeHistogram';
import GenderChart            from './components/GenderChart';
import PrevisionChart         from './components/PrevisionChart';
import EspecialidadGeneroChart from './components/EspecialidadGeneroChart';

// Hook API
import { useApi } from './hooks/useApi';

// ── Helper compartido ─────────────────────────────────────────────────────────
function InsightCard({ icon, color, title, body }) {
  const colors = {
    blue: 'text-blue-400', purple: 'text-purple-400',
    green: 'text-green-400', pink: 'text-pink-400', gold: 'text-yellow-400',
  };
  return (
    <li className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
      <span className={`${colors[color]} text-lg`}>{icon}</span>
      <div>
        <p className="text-white font-medium text-sm">{title}</p>
        <p className="text-gray-400 text-xs mt-0.5">{body}</p>
      </div>
    </li>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// DASHBOARD 1 — ATENCIONES  (datos desde /api/atenciones)
// ═════════════════════════════════════════════════════════════════════════════
function DashboardAtenciones({ filtros, onFiltroChange }) {
  const { data, loading, error } = useApi('atenciones', {
    anio:   filtros.anio,
    mes:    filtros.mes,
    region: filtros.region,
  });

  return (
    <>
      <Filters onFilterChange={onFiltroChange} />

      {loading && <LoadingSpinner />}
      {error   && <ErrorBanner message={error} />}

      {data && (
        <>
          {/* KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <KPICard icon="📅" label="Total Atenciones"
              value={data.totalAtenciones.toLocaleString('es-CL')}
              subtext={filtros.mes !== 'todos' ? `Mes selecto · ${filtros.anio}` : `Año ${filtros.anio}`}
              color="blue" />
            <KPICard icon="🔥" label="Mes Pico"
              value={data.mesPico}
              subtext={`${data.atencionesMesPico.toLocaleString('es-CL')} atenciones`}
              color="gold" />
            <KPICard icon="⏰" label="Horario Más Ocupado"
              value={data.horarioMasOcupado}
              subtext={`${data.atencionesHorarioMasOcupado.toLocaleString('es-CL')} atenciones`}
              color="purple" />
            <KPICard icon="⭐" label="Satisfacción Promedio"
              value={data.promedioSatisfaccion}
              subtext="Escala 1-10"
              color="green" />
          </div>

          {/* Fila 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            <div className="lg:col-span-2">
              <TrendChart data={data.atencionesPorMes} anio={filtros.anio} />
            </div>
            <TopMeses data={data.topMeses} />
          </div>

          {/* Fila 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <HorarioChart data={data.atencionesPorHorario} />
            <div className="neon-card rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                💡 Insights de Negocio
              </h3>
              <ul className="space-y-3">
                <InsightCard icon="📌" color="blue"
                  title={`Mes con mayor demanda: ${data.mesPico}`}
                  body={`${data.atencionesMesPico.toLocaleString('es-CL')} atenciones. Posible causa: estacionalidad invernal.`} />
                <InsightCard icon="📌" color="purple"
                  title={`${data.horarioMasOcupado} es el horario clave`}
                  body={`${data.atencionesHorarioMasOcupado.toLocaleString('es-CL')} atenciones en ese turno. Reforzar dotación en esa franja.`} />
                <InsightCard icon="📌" color="green"
                  title={`Satisfacción: ${data.promedioSatisfaccion} / 10`}
                  body={data.promedioSatisfaccion >= 8.5
                    ? 'Excelente nivel. Mantener estándares actuales.'
                    : data.promedioSatisfaccion >= 8.0
                      ? 'Muy bueno. Pequeñas mejoras pueden alcanzar excelencia.'
                      : 'Aceptable. Revisar procesos de atención al paciente.'} />
              </ul>
            </div>
          </div>
        </>
      )}
    </>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// DASHBOARD 2 — EFICIENCIA HOSPITALARIA  (datos desde /api/hospitales)
// ═════════════════════════════════════════════════════════════════════════════
function DashboardHospitales() {
  const { data: hospitales, loading, error } = useApi('hospitales');

  if (loading) return <LoadingSpinner />;
  if (error)   return <ErrorBanner message={error} />;
  if (!hospitales?.length) return null;

  const mejorHosp      = hospitales.reduce((a, b) => b.satisfaccion   > a.satisfaccion   ? b : a);
  const eficienteHosp  = hospitales.reduce((a, b) => b.tiempoPromedio < a.tiempoPromedio ? b : a);
  const criticoHosp    = hospitales.reduce((a, b) => b.tiempoPromedio > a.tiempoPromedio ? b : a);
  const promedioTiempo = Math.round(hospitales.reduce((s, h) => s + h.tiempoPromedio, 0) / hospitales.length);
  const promedioSat    = parseFloat(
    (hospitales.reduce((s, h) => s + h.satisfaccion, 0) / hospitales.length).toFixed(1)
  );

  return (
    <>
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
        <KPICard icon="🏥" label="Hospitales Analizados"
          value={hospitales.length}
          subtext="Centros de salud" color="blue" />
        <KPICard icon="⏱️" label="Tiempo Promedio"
          value={`${promedioTiempo} min`}
          subtext="Atención general" color="purple" />
        <KPICard icon="⭐" label="Satisfacción Promedio"
          value={promedioSat}
          subtext="Escala 1-10" color="green" />
        <KPICard icon="🏆" label="Mejor Satisfacción"
          value={mejorHosp.nombreCorto}
          subtext={`${mejorHosp.satisfaccion} / 10`} color="gold" />
      </div>

      {/* Gráficos fila 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <HospitalTiempoChart data={hospitales} />
        <HospitalSatisfaccionChart data={hospitales} />
      </div>

      {/* Scatter + insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2">
          <TiempoSatisfaccionScatter data={hospitales} />
        </div>
        <div className="neon-card rounded-2xl p-6 flex flex-col justify-center">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
            💡 Insights de Eficiencia
          </h3>
          <ul className="space-y-3">
            <InsightCard icon="✅" color="green"
              title={`${eficienteHosp.nombre} — más rápido`}
              body={`Tiempo promedio: ${eficienteHosp.tiempoPromedio} min. Modelo a replicar en otros centros.`} />
            <InsightCard icon="⚠️" color="pink"
              title={`${criticoHosp.nombre} — más lento`}
              body={`Tiempo promedio: ${criticoHosp.tiempoPromedio} min. Revisar flujos de triaje y agendamiento.`} />
            <InsightCard icon="📊" color="blue"
              title="Correlación tiempo-satisfacción"
              body="Menor tiempo de espera se correlaciona directamente con mayor satisfacción del paciente." />
          </ul>
        </div>
      </div>
    </>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// DASHBOARD 3 — PERFIL DE PACIENTES  (datos desde /api/pacientes)
// ═════════════════════════════════════════════════════════════════════════════
function DashboardPacientes() {
  const { data, loading, error } = useApi('pacientes');

  if (loading) return <LoadingSpinner />;
  if (error)   return <ErrorBanner message={error} />;
  if (!data)   return null;

  const { distribucionEdad, distribucionGenero, previsionesUsadas, especialidadPorGenero } = data;

  const totalPacientes = distribucionGenero.reduce((s, d) => s + d.total, 0);
  const grupoMayor     = distribucionEdad.reduce((a, b) => b.total > a.total ? b : a);
  const previsionTop   = previsionesUsadas[0];

  return (
    <>
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
        <KPICard icon="👥" label="Total Pacientes"
          value={totalPacientes.toLocaleString('es-CL')}
          subtext="Pacientes únicos registrados" color="blue" />
        <KPICard icon="🎂" label="Grupo Etario Mayor"
          value={grupoMayor.etiqueta}
          subtext={`${grupoMayor.total.toLocaleString('es-CL')} pacientes · ${grupoMayor.rango} años`}
          color="purple" />
        <KPICard icon="🏷️" label="Previsión Top"
          value={previsionTop.prevision}
          subtext={`${previsionTop.total.toLocaleString('es-CL')} pacientes`}
          color="gold" />
        <KPICard icon="📊" label="Grupos Analizados"
          value={distribucionEdad.length}
          subtext="Rangos etarios" color="green" />
      </div>

      {/* Fila 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2">
          <AgeHistogram data={distribucionEdad} />
        </div>
        <GenderChart data={distribucionGenero} />
      </div>

      {/* Fila 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-1">
          <PrevisionChart data={previsionesUsadas} />
        </div>
        <div className="lg:col-span-2">
          <EspecialidadGeneroChart data={especialidadPorGenero} />
        </div>
      </div>

      {/* Insights */}
      <div className="neon-card rounded-2xl p-6 mt-6">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          💡 Insights de Perfil de Pacientes
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <InsightCard icon="👴" color="purple"
            title={`Grupo dominante: ${grupoMayor.etiqueta} (${grupoMayor.rango})`}
            body={`${grupoMayor.total.toLocaleString('es-CL')} pacientes. Priorizar campañas preventivas y enfermedades crónicas.`} />
          <InsightCard icon="🏷️" color="gold"
            title={`${previsionTop.prevision} lidera las previsiones`}
            body={`${((previsionTop.total / totalPacientes) * 100).toFixed(0)}% de los pacientes. Los hospitales públicos deben estar preparados para esta demanda.`} />
          <InsightCard icon="⚕️" color="pink"
            title="Diferencia de género por especialidad"
            body="Las especialidades varían significativamente por género. Contratar especialistas según la demanda real de cada centro." />
        </div>
      </div>
    </>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
// APP PRINCIPAL
// ═════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [tab,    setTab]    = useState('atenciones');
  const [filtros, setFiltros] = useState({ anio: '2024', mes: 'todos', region: 'todas' });

  return (
    <MetallicBackground>
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Header */}
        <header className="mb-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold gradient-title tracking-tight">
            RSIN Dashboard Analítico
          </h1>
          <p className="text-gray-400 mt-2 text-sm md:text-base">
            Red de Salud Integrada Nacional • Datos reales desde <code className="text-blue-400">rsin_dw</code>
          </p>
          <div className="flex justify-center gap-3 mt-3 flex-wrap">
            {['🟢 15 Hospitales', '🏥 40 Clínicas', '📊 Modelo Estrella', '🗄️ XAMPP MySQL'].map(t => (
              <span key={t} className="text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full border border-white/5">{t}</span>
            ))}
          </div>
        </header>

        {/* Navegación */}
        <NavTabs activo={tab} onChange={setTab} />

        {/* Dashboards */}
        {tab === 'atenciones' && (
          <DashboardAtenciones filtros={filtros} onFiltroChange={setFiltros} />
        )}
        {tab === 'hospitales' && <DashboardHospitales />}
        {tab === 'pacientes'  && <DashboardPacientes />}

        {/* Footer */}
        <footer className="mt-10 text-center text-xs text-gray-500 border-t border-white/5 pt-4">
          <p>Dashboard desarrollado para la Evaluación Sumativa • Arquitectura y Almacenamiento de Datos</p>
          <p className="mt-1">ETL con Pentaho • Modelo Estrella • React + Express + MySQL (XAMPP)</p>
        </footer>

      </div>
    </MetallicBackground>
  );
}
