export const NewBoilerPlate = {
  files: [
    {
      path: "index.html",
      contents: `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>React + Vite + Tailwind</title>
    <link rel="stylesheet" href="/src/index.css">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
      `.trim(),
    },
    {
      path: "package.json",
      contents: `
{
  "name": "react-vite-tailwind-app",
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "@vitejs/plugin-react": "^3.0.0",
    "tailwindcss": "^4.0.0",
    "autoprefixer": "^11.0.0",
    "postcss": "^8.0.0"
  }
}
      `.trim(),
    },
    {
      path: "src/main.jsx",
      contents: `
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
      `.trim(),
    },
    {
      path: "src/App.jsx",
      contents: `
export default function App() {
  return <h1 className="text-2xl font-bold">Hello Vite + React + Tailwind!</h1>;
}
      `.trim(),
    },
    {
      path: "src/index.css",
      contents: `
@import "tailwindcss"
      `.trim(),
    },
  ],
};
