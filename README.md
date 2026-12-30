# porink0424-portfolio

[Daichi Kato’s portfolio](https://porink0424.github.io/) is available in [English](https://porink0424.github.io/) and [Japanese](https://porink0424.github.io/?lang=jp).

## Tech stack

- Next.js 15 (App Router and static export), React and TypeScript
- Tailwind CSS for styling
- Jotai for client-side state
- ESLint with Next.js and Airbnb rules, plus Prettier

## Local development

Use Node.js 24.x and Yarn Classic 1.22.x.

```sh
yarn install --frozen-lockfile
yarn dev
```

Open [localhost:3000](http://localhost:3000/). Edit the English and Japanese content in [app/_contents](app/_contents) and shared links in [app/_constants/link.ts](app/_constants/link.ts).

## Build and deployment

```sh
yarn lint
yarn build
```

The production build writes static files to `out/`. On each push to `main`, [GitHub Actions](.github/workflows/gh-pages.yml) builds the site and pushes the output to the `gh-pages` branch for GitHub Pages to publish.

## TODO

- cssの整理
  - importantをなくすなど
- font変更？
- まじめにSSRを考える
  - "use client"をできるだけなくすなど
- SSRとしてのi18n対応
- colorの設定方法を見直す
