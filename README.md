# 🏥 RSIN Dashboard Analítico

Dashboard interactivo para análisis de atenciones médicas de la **Red de Salud Integrada Nacional (RSIN)**, desarrollado con React + Express + MySQL.

![Dashboard Preview](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![Express](https://img.shields.io/badge/Express-4-000000?logo=express) ![MySQL](https://img.shields.io/badge/MySQL-XAMPP-F29111?logo=mysql) ![Tailwind](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss)

---

## 📊 Dashboards incluidos

| Tab | Contenido |
|-----|-----------|
| 📊 **Atenciones** | KPIs, evolución mensual, horarios, top 3 meses — con filtros por año/mes/región |
| 🏥 **Eficiencia** | Tiempo promedio por hospital, satisfacción, correlación tiempo vs satisfacción |
| 👥 **Pacientes** | Distribución etaria, género, previsiones, especialidades por género |

---

## 🚀 Instalación

### Requisitos
- Node.js ≥ 18
- XAMPP con MySQL corriendo
- Base de datos `rsin_dw` cargada

### 1. Clonar el repositorio
```bash
git clone https://github.com/TU_USUARIO/dashboard-rsin.git
cd dashboard-rsin
```

### 2. Instalar dependencias del frontend
```bash
npm install
```

### 3. Instalar dependencias del backend
```bash
cd backend
npm install
cd ..
```

### 4. Configurar conexión a la BD

Edita `backend/server.js` y ajusta las credenciales si es necesario:
```js
const pool = mysql.createPool({
  host:     'localhost',
  port:     3306,
  user:     'root',
  password: '',        // tu contraseña de MySQL
  database: 'rsin_dw',
});
```

---

## ▶️ Ejecución

Abre **dos terminales**:

**Terminal 1 — API backend (puerto 3001):**
```bash
cd backend
node server.js
```

**Terminal 2 — Frontend React (puerto 5173):**
```bash
npm run dev
```

Luego abre: **http://localhost:5173**

---

## 🗄️ Modelo de datos (Estrella)

```
dim_paciente ──┐
dim_tiempo   ──┤
dim_hospital ──┼── hecho_atenciones
dim_medico   ──┤
dim_diagnostico┘
```

---

## 🛠️ Tecnologías

- **Frontend:** React 18, Vite, Tailwind CSS, Chart.js, react-chartjs-2
- **Backend:** Node.js, Express, mysql2
- **Base de datos:** MySQL (XAMPP), esquema Data Warehouse estrella
- **ETL:** Pentaho Data Integration (PDI)

---

## 📁 Estructura del proyecto

```
dashboard-rsin/
├── backend/
│   ├── server.js        # API Express con endpoints MySQL
│   └── package.json
├── src/
│   ├── components/      # Gráficos y UI (Chart.js)
│   ├── data/            # Datos y lógica de cálculo
│   ├── hooks/           # useApi — fetch a la API
│   └── App.jsx          # App principal con 3 dashboards
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 📚 Contexto académico

Proyecto desarrollado para la asignatura **Arquitectura y Almacenamiento de Datos** — INACAP, Primer Semestre 2026.
