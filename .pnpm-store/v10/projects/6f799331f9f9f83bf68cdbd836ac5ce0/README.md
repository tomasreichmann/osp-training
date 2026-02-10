# Lokální spuštění (Vite + TypeScript + Tailwind)

## Požadavky
- Node.js 20+
- npm

## Spuštění
```powershell
cd app
npm install
npm run dev
```

## Build
```powershell
cd app
npm run build
```

## Deploy na Netlify
Repo je připravený přes `../netlify.toml`:
- `base = "app"`
- `command = "npm run build"`
- `publish = "dist"`
- Node verze: `20`

### Varianta A: Přes Git repo (doporučeno)
1. Pushněte projekt do GitHub/GitLab/Bitbucket.
2. V Netlify zvolte `Add new site` -> `Import an existing project`.
3. Vyberte repo a potvrďte deploy (Netlify načte `netlify.toml` automaticky).

### Varianta B: Přes Netlify CLI
```powershell
npm i -g netlify-cli
cd C:\Projects\osp-training
netlify login
netlify init
netlify deploy --build --prod
```

## Co je hotovo
- Vite + React + TypeScript + Tailwind projekt.
- Verbalní test lokálně.
- OSP skóre: `+1 / -0,33 / 0`.
- Přesčas bez penalizace, ale měřený zvlášť.
- Souhrn výsledků na konci.
- Tlačítko `Kopírovat souhrn` pro ruční vložení (např. WhatsApp).
- Poslední souhrn uložen do `localStorage` pod klíčem `osp-last-run`.
