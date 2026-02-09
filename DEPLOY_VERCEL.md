# Deploy to Vercel

These steps deploy the repo to Vercel under the project name `jsphtadesse-8293`.

1) Install Vercel CLI (if not installed):

```bash
npm install -g vercel
# or via npx when you don't want a global install
# npx vercel login
```

2) Login interactively (use your email `jsphtadesse@gmail.com`):

```bash
npx vercel login
# follow the prompts to authenticate with the provided email
```

3) Deploy (interactive):

```bash
npx vercel --prod --name jsphtadesse-8293
```

4) OR deploy non-interactively using a token (preferred for CI):

```bash
# set your token in the environment first
export VERCEL_TOKEN="<your_token_here>"
# then run:
npx vercel --token $VERCEL_TOKEN --prod --confirm --name jsphtadesse-8293
```

5) Or use the npm script added to `package.json`:

```bash
npm run vercel-deploy
# or pnpm run vercel-deploy
```

Notes:
- If the project is linked to a Git repository, you can also deploy via Vercel's Git integration from the Vercel dashboard.
- If you want me to trigger the CLI deploy now, provide a Vercel token (as an environment variable) or confirm you want to proceed interactively from this terminal; otherwise run the commands above locally.
