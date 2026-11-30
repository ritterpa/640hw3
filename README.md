# HW3: One Todo App, Three Ways

The same Todo app built in JavaScript, TypeScript, and React + TypeScript.
Each app supports: add a todo (F1), display the list (F2), mark complete/incomplete (F3),
delete one todo (F4), and **Clear Completed** (F5). Todos are kept in memory only.

---

## 1. JavaScript Todo

- **Folder:** `javascript-todo/`
- **Prerequisites:** any modern web browser (Chrome, Edge, Firefox, Safari).
- **Install / build:** none. This app has no install or build step.
- **Run:** open `javascript-todo/index.html` in a browser (double-click the file, or drag it into a browser window).

![JavaScript Todo screenshot](javascript-todo/screenshot.png)

---

## 2. TypeScript Todo

- **Folder:** `typescript-todo/`
- **Prerequisites:** Node.js 18 or newer (developed with Node.js 26.13.1, npm 11.20.0) and any modern web browser.
- **Install:**
  ```sh
  cd typescript-todo
  npm install
  ```
- **Build:** compiles `src/app.ts` to `dist/app.js` with `strict` type checking (see `tsconfig.json`).
  ```sh
  npm run build
  ```
- **Run:** open `typescript-todo/index.html` in a browser (double-click the file, or drag it into a browser window). No server is needed.

![TypeScript Todo screenshot](typescript-todo/screenshot.png)

---

## 3. React + TypeScript Todo

- **Folder:** `react-todo/`
- **Prerequisites:** Node.js 20.19+ or 22.12+ (required by Vite 8; developed with Node.js 26.13.1, npm 11.20.0) and any modern web browser.
- **Install:**
  ```sh
  cd react-todo
  npm install
  ```
- **Run (development server):**
  ```sh
  npm run dev
  ```
  Then open the local URL it prints (usually http://localhost:5173). Unlike the other two apps, this one must be served; opening `index.html` directly will not work.
- **Build (optional):** `npm run build` type-checks with `tsc` (`strict`) and writes a production build to `dist/`; `npm run preview` serves that build.
- **Lint (optional):** `npm run lint`

![React Todo screenshot](react-todo/screenshot.png)

---

## Sources and AI Assistance

- Course lesson: [High-Level Programming with JavaScript, TypeScript, and React (Todo App)](https://github.com/nkuase/csc640/blob/main/pdf/2%20High%20level%20languages%20-%20Todo%20app/todo-app.pdf)
- Course examples: [JavaScript, TypeScript, and React Todo apps](https://github.com/nkuase/csc640/tree/main/code/2%20High%20level%20languages%20-%20Todo%20app)
- [MDN Web Docs](https://developer.mozilla.org/) — DOM APIs (`createElement`, `replaceChildren`, `dataset`, event delegation).
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) and [tsconfig reference](https://www.typescriptlang.org/tsconfig/) — interfaces, `readonly`, generics, `strict` mode.
- [React documentation](https://react.dev/) and [Vite guide](https://vite.dev/guide/) — components, props, `useState`, `useRef`, StrictMode; project scaffolded with `npm create vite@latest -- --template react-ts`.
- AI assistance: Claude Code (Anthropic) was used to help write the app code and this README. I reviewed and can explain every line.
