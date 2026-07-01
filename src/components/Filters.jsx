import { useState } from 'react';

export default function Filters({ onFilterChange }) {
  const [filters, setFilters] = useState({ anio: '2024', mes: 'todos', region: 'todas' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...filters, [name]: value };
    setFilters(next);
    if (onFilterChange) onFilterChange(next);
  };

  return (
    <div className="neon-card rounded-2xl p-4 flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-400">📅 Año:</span>
        <select name="anio" value={filters.anio} onChange={handleChange} className="filter-select text-sm">
          <option value="2024">2024</option>
          <option value="2025">2025</option>
        </select>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-400">📆 Mes:</span>
        <select name="mes" value={filters.mes} onChange={handleChange} className="filter-select text-sm">
          <option value="todos">Todos</option>
          <option value="1">Enero</option>
          <option value="2">Febrero</option>
          <option value="3">Marzo</option>
          <option value="4">Abril</option>
          <option value="5">Mayo</option>
          <option value="6">Junio</option>
          <option value="7">Julio</option>
          <option value="8">Agosto</option>
          <option value="9">Septiembre</option>
          <option value="10">Octubre</option>
          <option value="11">Noviembre</option>
          <option value="12">Diciembre</option>
        </select>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-400">📍 Región:</span>
        <select name="region" value={filters.region} onChange={handleChange} className="filter-select text-sm">
          <option value="todas">Todas</option>
          <option value="Metropolitana">Metropolitana</option>
          <option value="Valparaíso">Valparaíso</option>
          <option value="Bío Bío">Bío Bío</option>
          <option value="Antofagasta">Antofagasta</option>
          <option value="Araucanía">Araucanía</option>
        </select>
      </div>
      <div className="flex-1" />
      <div className="text-xs text-gray-500">
        🟢 Datos actualizados al {new Date().toLocaleDateString('es-CL')}
      </div>
    </div>
  );
}
