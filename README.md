<div align="center">

# ✦ Preact Signals Terminal

**High-Frequency Trading Terminal built with Preact Signals to showcase extreme granular reactivity without Virtual DOM diffing overhead.**

![Preact](https://img.shields.io/badge/Preact-10.29-673ab8?style=for-the-badge&logo=preact&logoColor=ffffff)
![Preact Signals](https://img.shields.io/badge/@preact/signals-2.9-f3652b?style=for-the-badge&logo=preact&logoColor=ffffff)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6?style=for-the-badge&logo=typescript&logoColor=ffffff)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=ffffff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=ffffff)
![Vercel](https://img.shields.io/badge/Vercel-ready-000000?style=for-the-badge&logo=vercel&logoColor=ffffff)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

</div>

---

## ✨ Highlights

- High-frequency trading order book simulation optimized for rendering speed.
- Seamless infinite-scrolling ticker tape showcasing continuous signal updates.
- 100% fine-grained reactivity using `@preact/signals`—bypassing Virtual DOM diffing entirely for data rows.
- Dynamic control panel to stress-test rendering (configurable tick rate, batch size).
- FPS counter hooked into browser rendering loops to visualize performance.
- Tailwind CSS 3 for a sleek, dark-mode terminal aesthetic.

## 🧱 Project Structure

The app is built as a set of standalone components focused on absolute rendering performance:

```text
src/
|-- main.tsx
|-- app.tsx
|-- store.ts
|-- index.css
`-- components/
    |-- Controls.tsx
    |-- FPSCounter.tsx
    |-- OrderBook.tsx
    `-- TickerTape.tsx
```

`store.ts` orchestrates the mock matching engine and all reactive state directly via Signals. The UI components directly consume these signals.

## 🛠️ Tech Stack

- Preact 10 with Vite 8
- `@preact/signals` for all state
- TypeScript 6.0
- Tailwind CSS 3

## 🔌 Architecture

The core philosophy of this project is demonstrating the power of Preact Signals:

- **Bypassing VDOM Diffing:** Prices and amounts in the Order Book are updated at 60 FPS without ever triggering a top-level component re-render.
- **Batched Engine Updates:** The mock matching engine updates thousands of items per tick while maintaining 60 FPS.
- **Granular Subscriptions:** Each cell in the UI subscribes strictly to the signal of its specific data point.

## 🚀 Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## 🧪 Build & Checks

```bash
npm run build
npm run preview
```

## 🌐 Vercel Deployment

The repository includes `vercel.json` for Vite static deployment:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

## 📄 License

MIT License. See [LICENSE](./LICENSE).
