# 🐶 G-Pets Frontend

Frontend de la aplicación **G-Pets**, desarrollado con **Next.js**.

Este proyecto está preparado para ejecutarse en desarrollo y producción usando **Docker**.

---

## 🚀 Tecnologías

- Next.js
- React
- Node.js 20
- Docker
- Docker Compose

---

## 📦 Requisitos

- Node.js 18+ (si se ejecuta sin Docker)
- Docker y Docker Compose (recomendado)

---

# 🖥️ Desarrollo Local (sin Docker)

Instalar dependencias:

```bash
npm install
npm run dev
```
## Docker 
* correr el frontend usando docker compose
```bash
docker compose up --build
```
* corre docker manualmente
```bash
docker build -t gpets-frontend .
```
```bash
docker run -p 3001:3001 gpets-frontend
```
## La aplicación estará disponible en:
```bash
http://localhost:3001
```