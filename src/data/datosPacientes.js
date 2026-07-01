// ── PERFIL DE PACIENTES ──────────────────────────────────────────────────────

export const distribucionEdad = [
  { rango: "0-17",  etiqueta: "Niños",         total: 420 },
  { rango: "18-29", etiqueta: "Jóvenes",        total: 680 },
  { rango: "30-44", etiqueta: "Adultos",         total: 1250 },
  { rango: "45-59", etiqueta: "Adultos mayores", total: 1480 },
  { rango: "60-74", etiqueta: "Tercera edad",    total: 820 },
  { rango: "75+",   etiqueta: "Cuarta edad",     total: 350 },
];

export const distribucionGenero = [
  { genero: "Femenino",   total: 2850 },
  { genero: "Masculino",  total: 2020 },
  { genero: "Otro",       total: 130  },
];

export const previsionesUsadas = [
  { prevision: "FONASA",   total: 2800 },
  { prevision: "ISAPRE",   total: 1200 },
  { prevision: "Particular", total: 580 },
  { prevision: "PRAIS",    total: 250 },
  { prevision: "CAPREDENA", total: 170 },
];

// Especialidades por género (datos apilados)
export const especialidadPorGenero = [
  { especialidad: "Medicina General", femenino: 520, masculino: 380 },
  { especialidad: "Pediatría",        femenino: 310, masculino: 280 },
  { especialidad: "Traumatología",    femenino: 200, masculino: 420 },
  { especialidad: "Ginecología",      femenino: 580, masculino: 0   },
  { especialidad: "Cardiología",      femenino: 290, masculino: 350 },
  { especialidad: "Psiquiatría",      femenino: 340, masculino: 210 },
  { especialidad: "Neurología",       femenino: 180, masculino: 160 },
  { especialidad: "Oncología",        femenino: 220, masculino: 180 },
];
