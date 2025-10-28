/** @type {import('@webcontainer/api').FileSystemTree} */
export const boilerplate = {
  // Top-level files
  'index.html': {
    file: {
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
      `,
    },
  },

  'package.json': {
    file: {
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
      `,
    },
  },

  'vite.config.js': {
    file: {
      contents: `
        import { defineConfig } from 'vite';
        import react from '@vitejs/plugin-react';
        import tailwindcss from '@tailwindcss/vite';
        export default defineConfig({
          plugins: [react(),tailwindcss()]
        });
      `,
    },
  },

  'eslint.config.js': {
    file: {
      contents: `import js from '@eslint/js'
                  import globals from 'globals'
                  import reactHooks from 'eslint-plugin-react-hooks'
                  import reactRefresh from 'eslint-plugin-react-refresh'
                  import { defineConfig, globalIgnores } from 'eslint/config'

                  export default defineConfig([
                    globalIgnores(['dist']),
                    {
                      files: ['**/*.{js,jsx}'],
                      extends: [
                        js.configs.recommended,
                        reactHooks.configs['recommended-latest'],
                        reactRefresh.configs.vite,
                      ],
                      languageOptions: {
                        ecmaVersion: 2020,
                        globals: globals.browser,
                        parserOptions: {
                          ecmaVersion: 'latest',
                          ecmaFeatures: { jsx: true },
                          sourceType: 'module',
                        },
                      },
                      rules: {
                        'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
                      },
                    },
                  ])
                          `,
    },
  },
  // Source folder
  src: {
    directory: {
      'main.jsx': {
        file: {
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
          `,
        },
      },
      'App.jsx': {
        file: {
          contents: `
            export default function App() {
              return <h1 className="text-2xl font-bold">Hello Vite + React + Tailwind!</h1>;
            }
          `,
        },
      },
      'index.css': {
        file: {
          contents: `
            @import "tailwindcss"
          `,
        },
      },
    },
  },
};
