# Proyecto Final - Demo (integración completa)

Este repositorio es una versión **completo y vistoso** del proyecto final solicitado. Incluye ejemplos prácticos de los temas del curso: HTML, CSS, Selectores, Pseudo-elementos, Flexbox, Grid, Animaciones, Formularios, Canvas, Bootstrap, Material UI, React (useState/useReducer/useRef), y Redux Toolkit.

## Qué se agregó
- Navbar con **Bootstrap** y un botón usando **Material UI**.
- Estado global con **Redux Toolkit** (slice en `src/features/counterSlice.js`, store en `src/store.js`) y demo en la UI.
- Scripts `build` y `deploy` (usa `gh-pages`) en `package.json` para publicar en GitHub Pages.
- README con instrucciones y checklist de contenidos para la entrega.

## Cómo probarlo localmente
1. Descargar el ZIP y descomprimir.  
2. Desde la carpeta del proyecto ejecutar:
```bash
npm install
npm run dev
```
3. Para construir la versión de producción:
```bash
npm run build
```
4. Para desplegar en GitHub Pages (configura el repo en GitHub antes):
```bash
npm run deploy
```

## Checklist de contenidos incluidos
- [x] HTML semántico (header, main, section, footer)  
- [x] CSS: selectores, ID, clases, pseudo-clases y pseudo-elementos  
- [x] Flexbox y Grid layout responsive  
- [x] Animaciones con `@keyframes`  
- [x] Formulario con validación (JS)  
- [x] Canvas (dibujito)  
- [x] React: Components, props, useState, useRef, useReducer, useEffect  
- [x] DOM: manipulación básica y rendering dinámico  
- [x] Bootstrap components (Navbar, Buttons, Cards)  
- [x] Material UI usage (Button)  
- [x] Redux Toolkit (slice + store + Provider)  
- [x] Scripts para build / deploy (gh-pages)

---
Si querés, puedo además:
- Generar la rama y el repo `git` listo para que sólo hagas `npm run deploy` (te paso el script y pasos).  
- Crear una demo adicional con Material UI más integrada (AppBar, Dialogs).  
- Optimizar la accesibilidad (aria-* y tab-index).

"# repo" 
