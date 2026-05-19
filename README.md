# Ikigai · Herramienta de reflexión

Una herramienta web para ayudar a otros a definir su ikigai en 15 minutos. Análisis 100% local en el navegador — sin backend, sin captura de datos, sin APIs externas.

## Características

- **15 preguntas estructuradas** en 4 etapas (pasión, talento, misión, mercado)
- **Análisis heurístico** que detecta arquetipo, temas, patrones y tensiones
- **Resultado único**: una frase de ikigai personalizada + articulación completa
- **Persistencia local**: el progreso se guarda en localStorage para que puedan retomar
- **Privacidad total**: los datos nunca salen del navegador del usuario
- **Imprimible**: el resultado se puede guardar como PDF directo desde el navegador

## Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS
- Cero dependencias de backend

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Deploy a Vercel

### Opción 1: Vía CLI

```bash
npm install -g vercel
vercel
```

Sigue las instrucciones interactivas. Vercel detecta automáticamente que es Next.js y configura todo.

### Opción 2: Vía GitHub + Vercel Dashboard

1. Sube este código a un repo de GitHub (público o privado)
2. Entra a https://vercel.com/new
3. Importa el repo
4. Vercel detecta Next.js automáticamente — no necesita configuración
5. Click en "Deploy"

El primer deploy toma ~2 minutos. Cada push posterior se despliega automáticamente.

### Variables de entorno

Ninguna. La herramienta no usa API keys ni servicios externos.

## Personalización

### Cambiar las preguntas

Edita `lib/questions.ts`. Cada pregunta tiene `id`, `stage`, `dimension`, `question`, `hint`, `placeholder`.

### Cambiar el análisis

El motor está en `lib/analyzer.ts`. Los diccionarios de palabras clave por dimensión están al inicio del archivo — agregar/quitar términos cambia inmediatamente cómo se clasifican las respuestas.

### Cambiar los arquetipos

En `lib/analyzer.ts`, función `detectArchetype`. Hay 8 arquetipos disponibles (Arquitecto, Catalizador, Creador, Sabio, Sanador, Defensor, Explorador, Constructor) — puedes editar nombres, descripciones o agregar más.

### Cambiar tipografía y colores

`tailwind.config.js` define la paleta. Los colores se referencian como clases (`bg-accent`, `text-ink`, etc.) en los componentes.

## Estructura del proyecto

```
app/
  page.tsx              # Landing page
  cuestionario/         # Formulario por etapas
    page.tsx
  resultado/            # Pantalla con el ikigai
    page.tsx
  layout.tsx
  globals.css
lib/
  questions.ts          # Las 15 preguntas
  analyzer.ts           # Motor de análisis heurístico
```

## Notas sobre privacidad

- Las respuestas se guardan únicamente en `localStorage` del navegador del usuario
- No hay endpoint que reciba datos
- No hay cookies de tracking
- No hay analytics por defecto

Si quieres agregar analytics anónimos en algún momento (Vercel Analytics, Plausible, etc.), edita `app/layout.tsx`.

## Licencia

Uso libre.
