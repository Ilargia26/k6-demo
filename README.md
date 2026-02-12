# 🚀 Performance Testing – Login API (K6)

## 📌 Descripción

Este proyecto implementa una **prueba de carga automatizada con K6** sobre el servicio:
POST https://fakestoreapi.com/auth/login

### 🎯 Objetivo

Validar el comportamiento del servicio bajo carga asegurando que cumpla:

- ✅ ≥ 20 Transacciones por Segundo (TPS)
- ✅ p95 < 1.5 segundos
- ✅ Tasa de error < 3%

---

## 🛠 Stack Tecnológico

- **K6** (v0.49.0 o superior)
- **Node.js** (v18 o superior)
- **k6-html-reporter**
- macOS / Linux / Windows

---

## 📂 Estructura del Proyecto

performance-k6/
│
├── data/
│ └── users.csv
│
├── scripts/
│ └── login_test.js
│
├── reports/
│ ├── summary.json
│ └── summary.html
│
├── README.md
└── conclusiones.txt


---

## 📄 Datos de Entrada (CSV)

Ubicación:

data/users.csv


Contenido users.csv:

donero,ewedon
kevinryan,kev02937@
johnd,m38rmF$
derek,jklg*56
mor_2314,83r5^

Contenido users2.csv:

mor_2314,83r5^
mor_2314,83r5^
mor_2314,83r5^
mor_2314,83r5^


El script selecciona usuarios de forma aleatoria en cada iteración utilizando `SharedArray`.

---

## ⚙️ Configuración del Escenario

- 👥 20 Virtual Users (VUs)
- ⏱ Duración: 1 minuto
- 🎯 Objetivo: alcanzar al menos 20 TPS
- 📊 Validaciones automáticas con thresholds

### Thresholds configurados

```javascript
thresholds: {
  http_req_duration: ['p(95)<1500'],
  http_req_failed: ['rate<0.03'],
}
🚀 Instalación
1️⃣ Instalar K6 (macOS)
brew install k6
Verificar instalación:

k6 version
2️⃣ Instalar HTML Reporter
npm install -g k6-html-reporter

Verificar instalación:
k6-html-reporter --help

▶️ Ejecutar la Prueba
Desde la raíz del proyecto:

k6 run --summary-export=reports/summary.json scripts/login_test.js
Esto generará el archivo:
reports/summary.json

📊 Generar Reporte HTML
k6-html-reporter reports/summary.json

Se generará el archivo:
summary.html
Abrir en navegador para visualizar:

