// Datos brutos por año, mes, región, horario y satisfacción
// Cada entrada representa un mes-región-horario combinado
export const atencionesBrutas = [
  // ===== 2024 =====
  // Ene
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Metropolitana", horario: "Mañana", total: 85,  satisfaccion: 8.1 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Metropolitana", horario: "Tarde",  total: 45,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Metropolitana", horario: "Noche",  total: 20,  satisfaccion: 7.5 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Valparaíso",    horario: "Mañana", total: 60,  satisfaccion: 8.3 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Valparaíso",    horario: "Tarde",  total: 35,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Valparaíso",    horario: "Noche",  total: 15,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Bío Bío",       horario: "Mañana", total: 55,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Bío Bío",       horario: "Tarde",  total: 30,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Bío Bío",       horario: "Noche",  total: 12,  satisfaccion: 7.4 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Antofagasta",   horario: "Mañana", total: 40,  satisfaccion: 8.5 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Antofagasta",   horario: "Tarde",  total: 18,  satisfaccion: 8.2 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Antofagasta",   horario: "Noche",  total: 8,   satisfaccion: 8.0 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Araucanía",     horario: "Mañana", total: 32,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Araucanía",     horario: "Tarde",  total: 14,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 1,  mes: "Ene", region: "Araucanía",     horario: "Noche",  total: 6,   satisfaccion: 7.5 },
  // Feb
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Metropolitana", horario: "Mañana", total: 75,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Metropolitana", horario: "Tarde",  total: 40,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Metropolitana", horario: "Noche",  total: 18,  satisfaccion: 7.5 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Valparaíso",    horario: "Mañana", total: 52,  satisfaccion: 8.1 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Valparaíso",    horario: "Tarde",  total: 30,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Valparaíso",    horario: "Noche",  total: 12,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Bío Bío",       horario: "Mañana", total: 48,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Bío Bío",       horario: "Tarde",  total: 25,  satisfaccion: 7.5 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Bío Bío",       horario: "Noche",  total: 10,  satisfaccion: 7.3 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Antofagasta",   horario: "Mañana", total: 35,  satisfaccion: 8.4 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Antofagasta",   horario: "Tarde",  total: 15,  satisfaccion: 8.1 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Antofagasta",   horario: "Noche",  total: 7,   satisfaccion: 7.9 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Araucanía",     horario: "Mañana", total: 28,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Araucanía",     horario: "Tarde",  total: 12,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 2,  mes: "Feb", region: "Araucanía",     horario: "Noche",  total: 5,   satisfaccion: 7.4 },
  // Mar
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Metropolitana", horario: "Mañana", total: 92,  satisfaccion: 8.2 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Metropolitana", horario: "Tarde",  total: 50,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Metropolitana", horario: "Noche",  total: 22,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Valparaíso",    horario: "Mañana", total: 65,  satisfaccion: 8.4 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Valparaíso",    horario: "Tarde",  total: 38,  satisfaccion: 8.1 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Valparaíso",    horario: "Noche",  total: 16,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Bío Bío",       horario: "Mañana", total: 58,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Bío Bío",       horario: "Tarde",  total: 32,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Bío Bío",       horario: "Noche",  total: 14,  satisfaccion: 7.5 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Antofagasta",   horario: "Mañana", total: 42,  satisfaccion: 8.6 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Antofagasta",   horario: "Tarde",  total: 20,  satisfaccion: 8.3 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Antofagasta",   horario: "Noche",  total: 9,   satisfaccion: 8.1 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Araucanía",     horario: "Mañana", total: 35,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Araucanía",     horario: "Tarde",  total: 16,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 3,  mes: "Mar", region: "Araucanía",     horario: "Noche",  total: 7,   satisfaccion: 7.6 },
  // Abr
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Metropolitana", horario: "Mañana", total: 80,  satisfaccion: 8.1 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Metropolitana", horario: "Tarde",  total: 42,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Metropolitana", horario: "Noche",  total: 19,  satisfaccion: 7.5 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Valparaíso",    horario: "Mañana", total: 55,  satisfaccion: 8.2 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Valparaíso",    horario: "Tarde",  total: 32,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Valparaíso",    horario: "Noche",  total: 13,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Bío Bío",       horario: "Mañana", total: 50,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Bío Bío",       horario: "Tarde",  total: 28,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Bío Bío",       horario: "Noche",  total: 11,  satisfaccion: 7.4 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Antofagasta",   horario: "Mañana", total: 36,  satisfaccion: 8.5 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Antofagasta",   horario: "Tarde",  total: 16,  satisfaccion: 8.2 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Antofagasta",   horario: "Noche",  total: 7,   satisfaccion: 8.0 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Araucanía",     horario: "Mañana", total: 30,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Araucanía",     horario: "Tarde",  total: 13,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 4,  mes: "Abr", region: "Araucanía",     horario: "Noche",  total: 5,   satisfaccion: 7.5 },
  // May
  { anio: 2024, numMes: 5,  mes: "May", region: "Metropolitana", horario: "Mañana", total: 83,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Metropolitana", horario: "Tarde",  total: 44,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Metropolitana", horario: "Noche",  total: 20,  satisfaccion: 7.5 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Valparaíso",    horario: "Mañana", total: 58,  satisfaccion: 8.2 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Valparaíso",    horario: "Tarde",  total: 34,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Valparaíso",    horario: "Noche",  total: 14,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Bío Bío",       horario: "Mañana", total: 52,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Bío Bío",       horario: "Tarde",  total: 29,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Bío Bío",       horario: "Noche",  total: 12,  satisfaccion: 7.4 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Antofagasta",   horario: "Mañana", total: 38,  satisfaccion: 8.5 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Antofagasta",   horario: "Tarde",  total: 17,  satisfaccion: 8.2 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Antofagasta",   horario: "Noche",  total: 8,   satisfaccion: 8.0 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Araucanía",     horario: "Mañana", total: 31,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Araucanía",     horario: "Tarde",  total: 14,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 5,  mes: "May", region: "Araucanía",     horario: "Noche",  total: 6,   satisfaccion: 7.5 },
  // Jun
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Metropolitana", horario: "Mañana", total: 95,  satisfaccion: 8.1 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Metropolitana", horario: "Tarde",  total: 52,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Metropolitana", horario: "Noche",  total: 24,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Valparaíso",    horario: "Mañana", total: 68,  satisfaccion: 8.3 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Valparaíso",    horario: "Tarde",  total: 40,  satisfaccion: 8.1 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Valparaíso",    horario: "Noche",  total: 17,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Bío Bío",       horario: "Mañana", total: 60,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Bío Bío",       horario: "Tarde",  total: 33,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Bío Bío",       horario: "Noche",  total: 14,  satisfaccion: 7.5 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Antofagasta",   horario: "Mañana", total: 44,  satisfaccion: 8.6 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Antofagasta",   horario: "Tarde",  total: 20,  satisfaccion: 8.3 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Antofagasta",   horario: "Noche",  total: 9,   satisfaccion: 8.1 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Araucanía",     horario: "Mañana", total: 36,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Araucanía",     horario: "Tarde",  total: 16,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 6,  mes: "Jun", region: "Araucanía",     horario: "Noche",  total: 7,   satisfaccion: 7.6 },
  // Jul (MES PICO 2024)
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Metropolitana", horario: "Mañana", total: 108, satisfaccion: 8.3 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Metropolitana", horario: "Tarde",  total: 58,  satisfaccion: 8.1 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Metropolitana", horario: "Noche",  total: 26,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Valparaíso",    horario: "Mañana", total: 75,  satisfaccion: 8.5 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Valparaíso",    horario: "Tarde",  total: 44,  satisfaccion: 8.3 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Valparaíso",    horario: "Noche",  total: 19,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Bío Bío",       horario: "Mañana", total: 68,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Bío Bío",       horario: "Tarde",  total: 37,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Bío Bío",       horario: "Noche",  total: 16,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Antofagasta",   horario: "Mañana", total: 50,  satisfaccion: 8.7 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Antofagasta",   horario: "Tarde",  total: 23,  satisfaccion: 8.4 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Antofagasta",   horario: "Noche",  total: 10,  satisfaccion: 8.2 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Araucanía",     horario: "Mañana", total: 40,  satisfaccion: 8.1 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Araucanía",     horario: "Tarde",  total: 18,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 7,  mes: "Jul", region: "Araucanía",     horario: "Noche",  total: 8,   satisfaccion: 7.7 },
  // Ago
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Metropolitana", horario: "Mañana", total: 100, satisfaccion: 8.2 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Metropolitana", horario: "Tarde",  total: 54,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Metropolitana", horario: "Noche",  total: 24,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Valparaíso",    horario: "Mañana", total: 70,  satisfaccion: 8.4 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Valparaíso",    horario: "Tarde",  total: 41,  satisfaccion: 8.2 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Valparaíso",    horario: "Noche",  total: 18,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Bío Bío",       horario: "Mañana", total: 63,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Bío Bío",       horario: "Tarde",  total: 35,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Bío Bío",       horario: "Noche",  total: 15,  satisfaccion: 7.5 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Antofagasta",   horario: "Mañana", total: 46,  satisfaccion: 8.6 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Antofagasta",   horario: "Tarde",  total: 21,  satisfaccion: 8.3 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Antofagasta",   horario: "Noche",  total: 9,   satisfaccion: 8.1 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Araucanía",     horario: "Mañana", total: 37,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Araucanía",     horario: "Tarde",  total: 17,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 8,  mes: "Ago", region: "Araucanía",     horario: "Noche",  total: 7,   satisfaccion: 7.6 },
  // Sep
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Metropolitana", horario: "Mañana", total: 90,  satisfaccion: 8.1 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Metropolitana", horario: "Tarde",  total: 48,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Metropolitana", horario: "Noche",  total: 21,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Valparaíso",    horario: "Mañana", total: 62,  satisfaccion: 8.3 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Valparaíso",    horario: "Tarde",  total: 37,  satisfaccion: 8.1 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Valparaíso",    horario: "Noche",  total: 15,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Bío Bío",       horario: "Mañana", total: 55,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Bío Bío",       horario: "Tarde",  total: 30,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Bío Bío",       horario: "Noche",  total: 13,  satisfaccion: 7.4 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Antofagasta",   horario: "Mañana", total: 40,  satisfaccion: 8.5 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Antofagasta",   horario: "Tarde",  total: 18,  satisfaccion: 8.2 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Antofagasta",   horario: "Noche",  total: 8,   satisfaccion: 8.0 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Araucanía",     horario: "Mañana", total: 33,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Araucanía",     horario: "Tarde",  total: 15,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 9,  mes: "Sep", region: "Araucanía",     horario: "Noche",  total: 6,   satisfaccion: 7.5 },
  // Oct
  { anio: 2024, numMes: 10, mes: "Oct", region: "Metropolitana", horario: "Mañana", total: 82,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Metropolitana", horario: "Tarde",  total: 43,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Metropolitana", horario: "Noche",  total: 19,  satisfaccion: 7.5 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Valparaíso",    horario: "Mañana", total: 57,  satisfaccion: 8.2 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Valparaíso",    horario: "Tarde",  total: 33,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Valparaíso",    horario: "Noche",  total: 14,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Bío Bío",       horario: "Mañana", total: 50,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Bío Bío",       horario: "Tarde",  total: 28,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Bío Bío",       horario: "Noche",  total: 11,  satisfaccion: 7.4 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Antofagasta",   horario: "Mañana", total: 37,  satisfaccion: 8.5 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Antofagasta",   horario: "Tarde",  total: 16,  satisfaccion: 8.2 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Antofagasta",   horario: "Noche",  total: 7,   satisfaccion: 8.0 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Araucanía",     horario: "Mañana", total: 30,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Araucanía",     horario: "Tarde",  total: 13,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 10, mes: "Oct", region: "Araucanía",     horario: "Noche",  total: 5,   satisfaccion: 7.5 },
  // Nov
  { anio: 2024, numMes: 11, mes: "Nov", region: "Metropolitana", horario: "Mañana", total: 76,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Metropolitana", horario: "Tarde",  total: 40,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Metropolitana", horario: "Noche",  total: 17,  satisfaccion: 7.4 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Valparaíso",    horario: "Mañana", total: 52,  satisfaccion: 8.1 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Valparaíso",    horario: "Tarde",  total: 30,  satisfaccion: 7.9 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Valparaíso",    horario: "Noche",  total: 13,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Bío Bío",       horario: "Mañana", total: 46,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Bío Bío",       horario: "Tarde",  total: 25,  satisfaccion: 7.5 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Bío Bío",       horario: "Noche",  total: 10,  satisfaccion: 7.3 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Antofagasta",   horario: "Mañana", total: 34,  satisfaccion: 8.4 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Antofagasta",   horario: "Tarde",  total: 15,  satisfaccion: 8.1 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Antofagasta",   horario: "Noche",  total: 6,   satisfaccion: 7.9 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Araucanía",     horario: "Mañana", total: 28,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Araucanía",     horario: "Tarde",  total: 12,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 11, mes: "Nov", region: "Araucanía",     horario: "Noche",  total: 5,   satisfaccion: 7.4 },
  // Dic
  { anio: 2024, numMes: 12, mes: "Dic", region: "Metropolitana", horario: "Mañana", total: 72,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Metropolitana", horario: "Tarde",  total: 38,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Metropolitana", horario: "Noche",  total: 16,  satisfaccion: 7.3 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Valparaíso",    horario: "Mañana", total: 50,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Valparaíso",    horario: "Tarde",  total: 28,  satisfaccion: 7.8 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Valparaíso",    horario: "Noche",  total: 12,  satisfaccion: 7.5 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Bío Bío",       horario: "Mañana", total: 44,  satisfaccion: 7.6 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Bío Bío",       horario: "Tarde",  total: 24,  satisfaccion: 7.4 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Bío Bío",       horario: "Noche",  total: 10,  satisfaccion: 7.2 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Antofagasta",   horario: "Mañana", total: 32,  satisfaccion: 8.3 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Antofagasta",   horario: "Tarde",  total: 14,  satisfaccion: 8.0 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Antofagasta",   horario: "Noche",  total: 6,   satisfaccion: 7.8 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Araucanía",     horario: "Mañana", total: 26,  satisfaccion: 7.7 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Araucanía",     horario: "Tarde",  total: 11,  satisfaccion: 7.5 },
  { anio: 2024, numMes: 12, mes: "Dic", region: "Araucanía",     horario: "Noche",  total: 4,   satisfaccion: 7.3 },

  // ===== 2025 =====
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Metropolitana", horario: "Mañana", total: 95,  satisfaccion: 8.3 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Metropolitana", horario: "Tarde",  total: 50,  satisfaccion: 8.1 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Metropolitana", horario: "Noche",  total: 22,  satisfaccion: 7.8 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Valparaíso",    horario: "Mañana", total: 66,  satisfaccion: 8.5 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Valparaíso",    horario: "Tarde",  total: 38,  satisfaccion: 8.3 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Valparaíso",    horario: "Noche",  total: 16,  satisfaccion: 8.0 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Bío Bío",       horario: "Mañana", total: 60,  satisfaccion: 8.0 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Bío Bío",       horario: "Tarde",  total: 33,  satisfaccion: 7.8 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Bío Bío",       horario: "Noche",  total: 14,  satisfaccion: 7.6 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Antofagasta",   horario: "Mañana", total: 44,  satisfaccion: 8.7 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Antofagasta",   horario: "Tarde",  total: 20,  satisfaccion: 8.4 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Antofagasta",   horario: "Noche",  total: 9,   satisfaccion: 8.2 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Araucanía",     horario: "Mañana", total: 36,  satisfaccion: 8.1 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Araucanía",     horario: "Tarde",  total: 16,  satisfaccion: 7.9 },
  { anio: 2025, numMes: 1,  mes: "Ene", region: "Araucanía",     horario: "Noche",  total: 7,   satisfaccion: 7.7 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Metropolitana", horario: "Mañana", total: 82,  satisfaccion: 8.2 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Metropolitana", horario: "Tarde",  total: 44,  satisfaccion: 8.0 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Metropolitana", horario: "Noche",  total: 20,  satisfaccion: 7.7 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Valparaíso",    horario: "Mañana", total: 57,  satisfaccion: 8.4 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Valparaíso",    horario: "Tarde",  total: 33,  satisfaccion: 8.2 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Valparaíso",    horario: "Noche",  total: 14,  satisfaccion: 7.9 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Bío Bío",       horario: "Mañana", total: 52,  satisfaccion: 7.9 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Bío Bío",       horario: "Tarde",  total: 28,  satisfaccion: 7.7 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Bío Bío",       horario: "Noche",  total: 12,  satisfaccion: 7.5 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Antofagasta",   horario: "Mañana", total: 38,  satisfaccion: 8.6 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Antofagasta",   horario: "Tarde",  total: 17,  satisfaccion: 8.3 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Antofagasta",   horario: "Noche",  total: 8,   satisfaccion: 8.1 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Araucanía",     horario: "Mañana", total: 31,  satisfaccion: 8.0 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Araucanía",     horario: "Tarde",  total: 14,  satisfaccion: 7.8 },
  { anio: 2025, numMes: 2,  mes: "Feb", region: "Araucanía",     horario: "Noche",  total: 6,   satisfaccion: 7.6 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Metropolitana", horario: "Mañana", total: 100, satisfaccion: 8.4 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Metropolitana", horario: "Tarde",  total: 55,  satisfaccion: 8.2 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Metropolitana", horario: "Noche",  total: 25,  satisfaccion: 7.9 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Valparaíso",    horario: "Mañana", total: 72,  satisfaccion: 8.6 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Valparaíso",    horario: "Tarde",  total: 42,  satisfaccion: 8.4 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Valparaíso",    horario: "Noche",  total: 18,  satisfaccion: 8.1 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Bío Bío",       horario: "Mañana", total: 64,  satisfaccion: 8.1 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Bío Bío",       horario: "Tarde",  total: 35,  satisfaccion: 7.9 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Bío Bío",       horario: "Noche",  total: 15,  satisfaccion: 7.7 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Antofagasta",   horario: "Mañana", total: 47,  satisfaccion: 8.8 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Antofagasta",   horario: "Tarde",  total: 22,  satisfaccion: 8.5 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Antofagasta",   horario: "Noche",  total: 10,  satisfaccion: 8.3 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Araucanía",     horario: "Mañana", total: 39,  satisfaccion: 8.2 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Araucanía",     horario: "Tarde",  total: 18,  satisfaccion: 8.0 },
  { anio: 2025, numMes: 3,  mes: "Mar", region: "Araucanía",     horario: "Noche",  total: 8,   satisfaccion: 7.8 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Metropolitana", horario: "Mañana", total: 88,  satisfaccion: 8.3 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Metropolitana", horario: "Tarde",  total: 46,  satisfaccion: 8.1 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Metropolitana", horario: "Noche",  total: 21,  satisfaccion: 7.8 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Valparaíso",    horario: "Mañana", total: 61,  satisfaccion: 8.5 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Valparaíso",    horario: "Tarde",  total: 35,  satisfaccion: 8.3 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Valparaíso",    horario: "Noche",  total: 15,  satisfaccion: 8.0 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Bío Bío",       horario: "Mañana", total: 55,  satisfaccion: 8.0 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Bío Bío",       horario: "Tarde",  total: 31,  satisfaccion: 7.8 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Bío Bío",       horario: "Noche",  total: 13,  satisfaccion: 7.6 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Antofagasta",   horario: "Mañana", total: 40,  satisfaccion: 8.7 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Antofagasta",   horario: "Tarde",  total: 18,  satisfaccion: 8.4 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Antofagasta",   horario: "Noche",  total: 8,   satisfaccion: 8.2 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Araucanía",     horario: "Mañana", total: 33,  satisfaccion: 8.1 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Araucanía",     horario: "Tarde",  total: 15,  satisfaccion: 7.9 },
  { anio: 2025, numMes: 4,  mes: "Abr", region: "Araucanía",     horario: "Noche",  total: 6,   satisfaccion: 7.7 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Metropolitana", horario: "Mañana", total: 91,  satisfaccion: 8.2 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Metropolitana", horario: "Tarde",  total: 48,  satisfaccion: 8.0 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Metropolitana", horario: "Noche",  total: 22,  satisfaccion: 7.7 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Valparaíso",    horario: "Mañana", total: 63,  satisfaccion: 8.4 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Valparaíso",    horario: "Tarde",  total: 37,  satisfaccion: 8.2 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Valparaíso",    horario: "Noche",  total: 16,  satisfaccion: 7.9 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Bío Bío",       horario: "Mañana", total: 57,  satisfaccion: 7.9 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Bío Bío",       horario: "Tarde",  total: 32,  satisfaccion: 7.7 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Bío Bío",       horario: "Noche",  total: 13,  satisfaccion: 7.5 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Antofagasta",   horario: "Mañana", total: 42,  satisfaccion: 8.6 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Antofagasta",   horario: "Tarde",  total: 19,  satisfaccion: 8.3 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Antofagasta",   horario: "Noche",  total: 9,   satisfaccion: 8.1 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Araucanía",     horario: "Mañana", total: 34,  satisfaccion: 8.0 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Araucanía",     horario: "Tarde",  total: 16,  satisfaccion: 7.8 },
  { anio: 2025, numMes: 5,  mes: "May", region: "Araucanía",     horario: "Noche",  total: 7,   satisfaccion: 7.6 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Metropolitana", horario: "Mañana", total: 105, satisfaccion: 8.4 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Metropolitana", horario: "Tarde",  total: 57,  satisfaccion: 8.2 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Metropolitana", horario: "Noche",  total: 26,  satisfaccion: 7.9 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Valparaíso",    horario: "Mañana", total: 75,  satisfaccion: 8.6 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Valparaíso",    horario: "Tarde",  total: 44,  satisfaccion: 8.4 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Valparaíso",    horario: "Noche",  total: 19,  satisfaccion: 8.1 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Bío Bío",       horario: "Mañana", total: 66,  satisfaccion: 8.1 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Bío Bío",       horario: "Tarde",  total: 37,  satisfaccion: 7.9 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Bío Bío",       horario: "Noche",  total: 16,  satisfaccion: 7.7 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Antofagasta",   horario: "Mañana", total: 49,  satisfaccion: 8.8 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Antofagasta",   horario: "Tarde",  total: 23,  satisfaccion: 8.5 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Antofagasta",   horario: "Noche",  total: 10,  satisfaccion: 8.3 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Araucanía",     horario: "Mañana", total: 40,  satisfaccion: 8.2 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Araucanía",     horario: "Tarde",  total: 18,  satisfaccion: 8.0 },
  { anio: 2025, numMes: 6,  mes: "Jun", region: "Araucanía",     horario: "Noche",  total: 8,   satisfaccion: 7.8 },
];

// Nombres completos de meses
const NOMBRES_MESES = {
  1: "Enero", 2: "Febrero", 3: "Marzo", 4: "Abril",
  5: "Mayo",  6: "Junio",   7: "Julio", 8: "Agosto",
  9: "Septiembre", 10: "Octubre", 11: "Noviembre", 12: "Diciembre",
};

// Función central de filtrado: devuelve todos los datos calculados según los filtros
export function calcularDatos(filtros) {
  const { anio, mes, region } = filtros;

  // Aplicar filtros
  let datos = atencionesBrutas.filter(d => d.anio === Number(anio));
  if (region !== 'todas') datos = datos.filter(d => d.region === region);
  if (mes !== 'todos')    datos = datos.filter(d => d.numMes === Number(mes));

  // Total atenciones
  const totalAtenciones = datos.reduce((s, d) => s + d.total, 0);

  // Satisfacción promedio ponderada
  const sumSat = datos.reduce((s, d) => s + d.satisfaccion * d.total, 0);
  const promedioSatisfaccion = totalAtenciones > 0
    ? parseFloat((sumSat / totalAtenciones).toFixed(1))
    : 0;

  // Atenciones por mes (agrupadas)
  const porMesMap = {};
  datos.forEach(d => {
    if (!porMesMap[d.numMes]) porMesMap[d.numMes] = { mes: d.mes, numMes: d.numMes, total: 0 };
    porMesMap[d.numMes].total += d.total;
  });
  const atencionesPorMes = Object.values(porMesMap).sort((a, b) => a.numMes - b.numMes);

  // Mes pico
  const mesPico = atencionesPorMes.length > 0
    ? atencionesPorMes.reduce((max, m) => m.total > max.total ? m : max, atencionesPorMes[0])
    : null;

  // Top 3 meses
  const topMeses = [...atencionesPorMes]
    .sort((a, b) => b.total - a.total)
    .slice(0, 3)
    .map(m => ({ mes: `${NOMBRES_MESES[m.numMes]} ${anio}`, total: m.total }));

  // Atenciones por horario
  const horarioMap = {};
  datos.forEach(d => {
    if (!horarioMap[d.horario]) horarioMap[d.horario] = 0;
    horarioMap[d.horario] += d.total;
  });
  const ordenHorario = ["Mañana", "Tarde", "Noche"];
  const atencionesPorHorario = ordenHorario
    .filter(h => horarioMap[h] !== undefined)
    .map(h => ({ horario: h, total: horarioMap[h] }));

  const horarioPico = atencionesPorHorario.length > 0
    ? atencionesPorHorario.reduce((max, h) => h.total > max.total ? h : max, atencionesPorHorario[0])
    : null;

  return {
    totalAtenciones,
    promedioSatisfaccion,
    mesPico: mesPico ? `${NOMBRES_MESES[mesPico.numMes]} ${anio}` : '—',
    atencionesMesPico: mesPico ? mesPico.total : 0,
    horarioMasOcupado: horarioPico ? horarioPico.horario : '—',
    atencionesHorarioMasOcupado: horarioPico ? horarioPico.total : 0,
    atencionesPorMes,
    atencionesPorHorario,
    topMeses,
  };
}
