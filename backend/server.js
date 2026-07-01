const express = require('express');
const cors    = require('cors');
const mysql   = require('mysql2/promise');

const app  = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// ── Conexión a XAMPP MySQL ────────────────────────────────────────────────────
const pool = mysql.createPool({
  host:     'localhost',
  port:     3306,
  user:     'root',
  password: '',           // XAMPP no tiene contraseña por defecto
  database: 'rsin_dw',
  waitForConnections: true,
  connectionLimit: 10,
});

const MESES = {
  1:'Ene',2:'Feb',3:'Mar',4:'Abr',5:'May',6:'Jun',
  7:'Jul',8:'Ago',9:'Sep',10:'Oct',11:'Nov',12:'Dic',
};
const MESES_FULL = {
  1:'Enero',2:'Febrero',3:'Marzo',4:'Abril',5:'Mayo',6:'Junio',
  7:'Julio',8:'Agosto',9:'Septiembre',10:'Octubre',11:'Noviembre',12:'Diciembre',
};

// ── Utilidad ──────────────────────────────────────────────────────────────────
async function query(sql, params = []) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

// ── PING ──────────────────────────────────────────────────────────────────────
app.get('/api/ping', async (req, res) => {
  try {
    await query('SELECT 1');
    res.json({ ok: true, mensaje: 'Conectado a rsin_dw en XAMPP' });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
// DASHBOARD 1 — ATENCIONES
// ═══════════════════════════════════════════════════════════════════════════════

// GET /api/atenciones?anio=2024&mes=todos&region=todas
app.get('/api/atenciones', async (req, res) => {
  try {
    const { anio = '2024', mes = 'todos', region = 'todas' } = req.query;

    // Condiciones dinámicas
    const filtros     = ['t.anio = ?'];
    const paramsMes   = [anio];
    const paramsHor   = [anio];
    const paramsTotal = [anio];

    if (mes !== 'todos') {
      filtros.push('t.mes = ?');
      paramsMes.push(mes);
      paramsHor.push(mes);
      paramsTotal.push(mes);
    }
    if (region !== 'todas') {
      filtros.push('hosp.region = ?');
      paramsMes.push(region);
      paramsHor.push(region);
      paramsTotal.push(region);
    }

    const where = filtros.join(' AND ');
    const join  = `
      JOIN dim_tiempo    t    ON h.id_fecha    = t.id_fecha
      JOIN dim_hospital  hosp ON h.id_hospital = hosp.id_hospital
    `;

    // Atenciones por mes
    const rowsMes = await query(
      `SELECT t.mes as numMes, COUNT(*) as total, AVG(h.satisfaccion) as satisfaccion
       FROM hecho_atenciones h ${join}
       WHERE ${where}
       GROUP BY t.mes
       ORDER BY t.mes`,
      paramsMes
    );

    const atencionesPorMes = rowsMes.map(r => ({
      numMes: r.numMes,
      mes:    MESES[r.numMes] ?? `M${r.numMes}`,
      total:  Number(r.total),
    }));

    // Top 3 meses
    const topMeses = [...atencionesPorMes]
      .sort((a, b) => b.total - a.total)
      .slice(0, 3)
      .map(m => ({ mes: `${MESES_FULL[m.numMes]} ${anio}`, total: m.total }));

    // Mes pico
    const mesPicoObj = atencionesPorMes.length
      ? atencionesPorMes.reduce((a, b) => b.total > a.total ? b : a)
      : null;

    // Atenciones por horario
    const rowsHor = await query(
      `SELECT h.rango_horario as horario, COUNT(*) as total
       FROM hecho_atenciones h ${join}
       WHERE ${where}
       GROUP BY h.rango_horario`,
      paramsHor
    );
    const orden = ['Mañana', 'Tarde', 'Noche'];
    const mapaHor = Object.fromEntries(rowsHor.map(r => [r.horario, Number(r.total)]));
    const atencionesPorHorario = orden
      .filter(h => mapaHor[h] !== undefined)
      .map(h => ({ horario: h, total: mapaHor[h] }));

    const horarioPico = atencionesPorHorario.length
      ? atencionesPorHorario.reduce((a, b) => b.total > a.total ? b : a)
      : null;

    // Total y satisfacción
    const [{ total: totalAtenciones, promSat }] = await query(
      `SELECT COUNT(*) as total, AVG(h.satisfaccion) as promSat
       FROM hecho_atenciones h ${join}
       WHERE ${where}`,
      paramsTotal
    );

    res.json({
      totalAtenciones:            Number(totalAtenciones),
      promedioSatisfaccion:       promSat ? parseFloat(Number(promSat).toFixed(1)) : 0,
      mesPico:                    mesPicoObj ? `${MESES_FULL[mesPicoObj.numMes]} ${anio}` : '—',
      atencionesMesPico:          mesPicoObj ? mesPicoObj.total : 0,
      horarioMasOcupado:          horarioPico ? horarioPico.horario : '—',
      atencionesHorarioMasOcupado: horarioPico ? horarioPico.total : 0,
      atencionesPorMes,
      atencionesPorHorario,
      topMeses,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
// DASHBOARD 2 — EFICIENCIA HOSPITALARIA
// ═══════════════════════════════════════════════════════════════════════════════

app.get('/api/hospitales', async (req, res) => {
  try {
    const rows = await query(`
      SELECT
        hosp.nombre,
        hosp.nombre           AS nombreCorto,
        hosp.tipo,
        hosp.region,
        ROUND(AVG(h.duracion_minutos), 1) AS tiempoPromedio,
        ROUND(AVG(h.satisfaccion),     1) AS satisfaccion,
        COUNT(*)                           AS totalAtenciones
      FROM hecho_atenciones h
      JOIN dim_hospital hosp ON h.id_hospital = hosp.id_hospital
      GROUP BY hosp.id_hospital, hosp.nombre, hosp.tipo, hosp.region
      ORDER BY hosp.nombre
    `);

    const hospitales = rows.map(r => ({
      nombre:          r.nombre,
      nombreCorto:     r.nombre.replace(/^(Hospital|Clínica)\s+/i, '').substring(0, 14),
      tipo:            r.tipo,
      region:          r.region,
      tiempoPromedio:  Number(r.tiempoPromedio),
      satisfaccion:    Number(r.satisfaccion),
      totalAtenciones: Number(r.totalAtenciones),
    }));

    res.json(hospitales);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
// DASHBOARD 3 — PERFIL DE PACIENTES
// ═══════════════════════════════════════════════════════════════════════════════

app.get('/api/pacientes', async (req, res) => {
  try {
    // Distribución por edad
    const rowsEdad = await query(`
      SELECT
        CASE
          WHEN p.edad < 18 THEN '0-17'
          WHEN p.edad < 30 THEN '18-29'
          WHEN p.edad < 45 THEN '30-44'
          WHEN p.edad < 60 THEN '45-59'
          WHEN p.edad < 75 THEN '60-74'
          ELSE '75+'
        END AS rango,
        COUNT(DISTINCT p.id_paciente) AS total
      FROM dim_paciente p
      GROUP BY rango
      ORDER BY MIN(p.edad)
    `);

    const etiquetas = {
      '0-17':'Niños','18-29':'Jóvenes','30-44':'Adultos',
      '45-59':'Adultos mayores','60-74':'Tercera edad','75+':'Cuarta edad',
    };
    const distribucionEdad = rowsEdad.map(r => ({
      rango:    r.rango,
      etiqueta: etiquetas[r.rango] ?? r.rango,
      total:    Number(r.total),
    }));

    // Distribución por género
    const rowsGenero = await query(`
      SELECT genero, COUNT(DISTINCT id_paciente) AS total
      FROM dim_paciente
      GROUP BY genero
      ORDER BY total DESC
    `);
    const distribucionGenero = rowsGenero.map(r => ({
      genero: r.genero,
      total:  Number(r.total),
    }));

    // Previsiones
    const rowsPrev = await query(`
      SELECT prevision, COUNT(DISTINCT id_paciente) AS total
      FROM dim_paciente
      GROUP BY prevision
      ORDER BY total DESC
    `);
    const previsionesUsadas = rowsPrev.map(r => ({
      prevision: r.prevision,
      total:     Number(r.total),
    }));

    // Especialidades por género
    const rowsEsp = await query(`
      SELECT
        m.especialidad,
        p.genero,
        COUNT(*) AS total
      FROM hecho_atenciones h
      JOIN dim_medico   m ON h.id_medico   = m.id_medico
      JOIN dim_paciente p ON h.id_paciente = p.id_paciente
      WHERE p.genero IN ('Femenino', 'Masculino')
      GROUP BY m.especialidad, p.genero
      ORDER BY m.especialidad
    `);

    // Pivot especialidad → { femenino, masculino }
    const espMap = {};
    rowsEsp.forEach(r => {
      if (!espMap[r.especialidad]) espMap[r.especialidad] = { femenino: 0, masculino: 0 };
      if (r.genero === 'Femenino')  espMap[r.especialidad].femenino  += Number(r.total);
      if (r.genero === 'Masculino') espMap[r.especialidad].masculino += Number(r.total);
    });
    const especialidadPorGenero = Object.entries(espMap)
      .map(([especialidad, v]) => ({ especialidad, ...v }))
      .sort((a, b) => (b.femenino + b.masculino) - (a.femenino + a.masculino))
      .slice(0, 8);

    res.json({ distribucionEdad, distribucionGenero, previsionesUsadas, especialidadPorGenero });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅  API RSIN corriendo en http://localhost:${PORT}`);
  console.log(`    Base de datos: rsin_dw @ localhost:3306`);
});
