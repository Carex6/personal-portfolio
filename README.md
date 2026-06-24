# Personal Portfolio

UI/UX designer portfolio built with React and Vite.

## Tech Stack

- React
- Vite
- pnpm

## Local Development

Install Node.js 22 or newer, then install pnpm:

```bash
npm install -g pnpm
```

Install dependencies:

```bash
pnpm install
```

Start the dev server:

```bash
pnpm dev
```

Open the URL printed by Vite, usually:

```text
http://localhost:5173/
```

## Windows Notes

Do not copy `node_modules` from another computer. Clone or copy the project files, then run:

```bash
pnpm install
pnpm dev
```

Keep these files in sync:

- `src/`
- `index.html`
- `package.json`
- `pnpm-lock.yaml`
- `.npmrc`
- `.gitignore`

Generated folders such as `node_modules/`, `dist/`, and `.pnpm-store/` are intentionally ignored.

## GitHub Sync

Create an empty repository on GitHub first. Do not initialize it with a README, `.gitignore`, or license, because this project already has those files locally.

After GitHub shows the repository URL, connect and push this project:

```bash
git remote add origin https://github.com/YOUR_NAME/YOUR_REPO.git
git push -u origin main
```

On a Windows computer, clone the repository and start development:

```bash
git clone https://github.com/YOUR_NAME/YOUR_REPO.git
cd YOUR_REPO
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
```
