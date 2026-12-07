

## Legge til bilder:

1. Eksporter bildet fra Photoshop, Illustrator eller mobilen, som vanlig. Du trenger ikke tenke på størrelse eller format.

2. Legg bildet i riktig mappe i prosjektet. Dra det inn i Finder eller VS Code, for eksempel i

portfolio/public/images/prosjekter/til-overs/
Gi fila et enkelt navn uten æ, ø, å eller mellomrom, for eksempel plakat1.jpg.

3. Kjør scriptet. Åpne terminalen i VS Code (**Ctrl + **), sjekk at du står i portfolio`-mappa, og skriv:

bash

npm run optimize-images

Den skriver ut hvilke bilder som ble gjort mindre, for eksempel:

prosjekter/til-overs/plakat1.jpg: 8200 KB -> 310 KB
Bilder som allerede er små nok, blir ikke rørt.

4. Skriv inn stien i koden i src/data/portfolioData.ts, for eksempel '/images/prosjekter/til-overs/plakat1.jpg'.
Var bildet en PNG, har scriptet gjort det om til WebP. Da må stien slutte på .webp, ikke .png. Scriptet sier fra i utskriften, for eksempel plakat1.png -> plakat1.webp.

5. Sjekk at det ser riktig ut med npm run dev



# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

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

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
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
