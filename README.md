# 🌤️ React Weather TS

**React Weather TS** es una aplicación web para consultar el clima en distintas ciudades en tiempo real.  
Construida con **React + TypeScript + Tailwind CSS**, consume la API gratuita de [Open-Meteo](https://open-meteo.com/) para mostrar:

- 🌡️ Estado actual (temperatura, viento, condición)  
- ⏱️ Pronóstico de las próximas 24 horas  
- 📅 Pronóstico de los próximos 7 días  
- 🔎 Buscador de ciudades con autocompletado

---

## 🚀 Demo
👉 *(cuando lo subas a Vercel/Netlify, pon aquí el link)*  
[https://react-weather-ts.vercel.app](https://react-weather-ts.vercel.app)

---

## 🖼️ Capturas

### Pantalla principal
![React Weather TS Screenshot](./screenshot.png)  
*(Agrega un screenshot de tu app funcionando)*

---

## 🛠️ Tecnologías utilizadas
- [React](https://reactjs.org/) + [TypeScript](https://www.typescriptlang.org/)  
- [Vite](https://vitejs.dev/) como bundler  
- [Tailwind CSS](https://tailwindcss.com/) para estilos  
- [Open-Meteo API](https://open-meteo.com/) para datos del clima  

---

## 📂 Estructura del proyecto

src/
App.tsx
index.css
main.tsx
types.ts
lib/
fetcher.ts
hooks/
useDebounce.ts
services/
geocoding.ts
weather.ts
components/
SearchBox.tsx
CityOption.tsx
WeatherCard.tsx
HourlyStrip.tsx
DailyTable.tsx

yaml
Copiar código

---

## ⚡ Instalación y ejecución

1. Clona este repositorio:
   ```bash
   git clone https://github.com/tu-usuario/react-weather-ts.git
   cd react-weather-ts
Instala dependencias:

bash
Copiar código
npm install
Ejecuta en modo desarrollo:

bash
Copiar código
npm run dev
Abre en tu navegador:

arduino
Copiar código
http://localhost:5173
Para compilar en producción:

bash
Copiar código
npm run build
npm run preview
✨ Features futuras
⭐ Guardar ciudades favoritas (con localStorage)

🌓 Modo claro/oscuro con toggle persistente

🌎 Traducción a inglés/español

📊 Gráficas más detalladas de viento, humedad y presión

👨‍💻 Autor
Gabriel Esteban Zelaya Méndez
📍 Santiago, Chile




# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
