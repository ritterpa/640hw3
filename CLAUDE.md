# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Homework (CSC 640, HW3): the **same Todo app built three times** — plain JavaScript, TypeScript, and React + TypeScript. `HW3.md` is the assignment and `HW3_rubric.md` is the self-graded rubric (no partial credit per row; the grader runs each app **only by following `README.md`**). Read both before changing behavior or structure.

| Folder | Status | Stack |
|---|---|---|
| `javascript-todo/` | done | static HTML/CSS/JS, no build |
| `typescript-todo/` | done | `tsc` only, no bundler |
| `react-todo/` | done | React 19 + TypeScript via Vite 8 (needs Node 20.19+/22.12+) |

## Commands

```sh
# JavaScript: no install/build — open javascript-todo/index.html in a browser

# TypeScript
cd typescript-todo
npm install
npm run build     # tsc: src/app.ts -> dist/app.js (strict)
npm run watch     # tsc --watch
# then open typescript-todo/index.html in a browser

# React + TypeScript
cd react-todo
npm install
npm run dev       # Vite dev server, usually http://localhost:5173 (cannot be opened via file://)
npm run build     # tsc -b (strict) + vite build -> dist/
npm run lint      # oxlint (config in .oxlintrc.json)
```

There is no test suite (the user chose not to add tests), and only the React app has a linter. To sanity-check the TS logic without a browser, the pure functions sit above the `// ---- DOM` comment in the compiled `dist/app.js` and can be evaluated in Node on their own.

## Required behavior (identical in all three apps)

F1 add from an input, F2 display list, F3 toggle complete, F4 delete one, F5 **Clear Completed** (removes only completed todos). Each todo has `id`, `text`, `completed`; reject empty/whitespace-only input; keep todos in memory in an array (no persistence).

## Architecture and cross-app conventions

- All apps share one stylesheet and its class names: `todo-app`, `todo-form`, `todo-list`, `todo-item`, `completed`, `toggle-checkbox`, `todo-text`, `delete-button`, `empty-message`, `todo-footer`, `visually-hidden`. `typescript-todo/styles.css` and `react-todo/src/index.css` are copies of `javascript-todo/styles.css`, and `typescript-todo/index.html` is a copy of the JS markup (the JS/TS code looks elements up by id: `#todo-form`, `#todo-input`, `#todo-list`, `#empty-message`, `#todo-count`, `#clear-completed`) — keep the copies in sync.
- Rendering in the JS/TS apps is "rebuild the whole list" (`render()` uses `replaceChildren`), with **event delegation**: one `change` and one `click` listener on the `<ul>`, items identified via `data-id` and `closest(".todo-item")`.
- JS app mutates a module-level `todos` array. The TS app instead uses **pure functions** (`addTodo`, `toggleTodo`, `deleteTodo`, `clearCompleted`) that take `readonly Todo[]` and return a new array; the DOM layer reassigns `todos = fn(todos, …)`. `Todo` is an interface with all-`readonly` fields. These functions are intended to carry over to the React app, where rubric row 4-3 requires immutable `useState` updates.
- The TS app must compile to a **plain script, not an ES module**: `src/app.ts` has no `import`/`export`, because `index.html` is opened via `file://` where module scripts are blocked. Adding an import/export would break the "double-click to run" README instructions.
- TS rubric constraints: `strict` on, no `any`, typed params/returns, DOM elements typed and null-checked (done via the generic `getElement(id, ElementCtor)` helper using `instanceof`), typed event handlers.
- React app: `src/todos.ts` is a copy of the TS app's `Todo` type and pure functions (now exported; each app folder must stay standalone for the zip, so there is no shared package). `App.tsx` owns `useState<readonly Todo[]>` and a `useRef` id counter and passes callbacks down to `TodoForm` (local input state, rejects blank text), `TodoList` (empty message, keys by `todo.id`), `TodoItem`, and `TodoFooter` (count + Clear Completed). All updates use functional `setTodos(prev => fn(prev, …))`. The id is taken from the ref **outside** the updater because StrictMode double-invokes updaters in development — don't move side effects into updaters.

## README and submission rules

- When adding or changing an app, update `README.md`: folder, prerequisites, install/build/run commands (or "none"), one screenshot stored in that app's folder and linked by relative path, and cite sources/AI assistance in the Sources section.
- Screenshots are taken by the user; don't fabricate them.
- Submission zip must **not** contain `node_modules/` or `dist/` (50% penalty). `.gitignore` excludes them from git, but that does not affect the zip.
- Fill the rubric's "Earned" column only for rows verified to be met; Assignment 1 (written answers) is the user's own work.
