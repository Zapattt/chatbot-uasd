# Chatbot UASD – Estatuto Orgánico

Aplicación web inteligente para consultar el Estatuto Orgánico de la Universidad Autónoma de Santo Domingo (UASD).

## Tecnologías
- React 18 + Vite
- CSS Modules
- API de Anthropic (Claude)

## Instalación
```bash
npm install
```

## Configuración
1. Abre `src/services/claudeApi.js`
2. Reemplaza `'TU_API_KEY_AQUI'` con tu clave de API de Anthropic

## Ejecución
```bash
npm run dev
```
Abre http://localhost:3000 en tu navegador.

## Estructura
```
src/
├── components/   # Componentes reutilizables de la UI
├── data/         # Datos estáticos (preguntas sugeridas, prompt del sistema)
├── services/     # Lógica de conexión con la API de IA
├── App.jsx       # Componente raíz
└── index.css     # Estilos globales
```
