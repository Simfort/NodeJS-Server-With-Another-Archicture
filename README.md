# Node.js Server: Architectural Variants

Demo of 3 architectures in separate branches: layered, modular, microkernel. Same API across branches for easy comparison.

## 🌳 Branches

- `layered` — layered (routing,controller,service)
- `modular` — domain modules (auth, post)
- `microkernel` — core + plugins (dynamic loading)

## 🚀 Quick Start

```bash
git clone https://github.com/Simfort/NodeJS-Server-With-Another-Archicture.git .
npm install
npm run start
```

Switch architectures:

```bash
git switch microkernel
npm run start
```

## 🌐 API

### /auth

- `GET /`
- `POST /signup`
- `POST /login`
- `POST /logout`
- `DELETE /`

### /post

- `POST /`
- `GET /:id`
- `DELETE /:id`

## 🧪 Tests

```bash
npm run test
```

## 📦 Tech Stack

Express , SQLite , ESLint , TypeScript , Vitest

## 🤝 Contribute

Fork → branch from target architecture → add tests → PR.

## 📝 License

MIT
