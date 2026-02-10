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
- Lokální verbální test.
- OSP skóre: `+1 / -0,33 / 0`.
- Přesčas bez penalizace, ale měřený zvlášť.
- Formulář `Začít test` obsahuje `Počet modulů` (výchozí 5).
- Nový test vybírá moduly prioritně podle nejnižšího počtu pokusů, pak podle nejnižšího průměrného skóre (při shodě náhodně).
- Souhrn výsledků na konci.
- Tlačítko `Kopírovat souhrn` pro ruční vložení (např. WhatsApp).
- Poslední souhrn je uložen do `localStorage` pod klíčem `osp-last-run`.
- Statistiky modulů jsou uloženy v `localStorage` pod klíčem `osp-module-stats-v1`:
  - počet dokončení modulu (`tries`)
  - celkové a jednotlivé skóre (`totalScore`, `scores[]`)
  - čas posledního dokončení (`lastCompletedAt`)
