# AGENTS.md

Tiny static counter page: vanilla HTML/CSS/JS, no framework, no build step. UI text is Spanish; keep it that way.

## Run

- `npm run dev` — serves `public/` via `live-server` on http://localhost:3000
- Entrypoint: `public/index.html` → `public/main.js` (logic) + `public/main.css` (styles)

There is no lint, typecheck, or real test suite. `npm test` is a stub that always exits 1.

## Gotchas

- Buttons use inline `onclick` to global functions (`aumentar`, `reducir`, `reiniciar`), so renaming a handler means editing both `index.html` and `main.js`.
- State is the in-memory `cuenta` variable only — no persistence; reload resets to 0. `reducir()` clamps at 0 (its no-op branch does not re-render).
- Only `README.md` is git-tracked; `package.json`, `package-lock.json`, `public/`, and `node_modules/` are untracked, and there is no `.gitignore`. Do not commit `node_modules/`.
