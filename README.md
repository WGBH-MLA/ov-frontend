# Open Vault Frontend

A [React Router](https://reactrouter.com) (framework mode) app built with Vite.

## Configuration

Copy `.env.example` to `.env` and adjust as needed.

## Development

```sh
npm install
npm run dev
```

The dev server runs on <http://localhost:3000>.

## Production

```sh
npm run build
npm start
```

A multi-stage `Dockerfile` is provided; the `production` target serves the built app.
