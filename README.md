# Cucuru Bridge Dashboard

Dashboard Next.js 14 + Tailwind para monitorear el bridge de Cucuru en Railway.

## Setup

1. **Variables de entorno en Vercel** (Project → Settings → Environment Variables):

```
BRIDGE_BASE=https://cucuru-bridge-production.up.railway.app
WEBHOOK_HEADER_NAME=X-Mi-Token
WEBHOOK_HEADER_VALUE=abcdef123456
```

2. **Deploy en Vercel**:
   - Import Project desde GitHub
   - Configurar las variables de entorno
   - Deploy

## Features

- ✅ Health check del bridge
- ✅ Gestión de webhooks (registrar, consultar, eliminar)
- ✅ Consultas de collections y settlements
- ✅ Feed en tiempo real de eventos webhook (últimos 50)

## Desarrollo local

```bash
npm install
npm run dev
```

Asegurate de tener configuradas las variables de entorno en `.env.local`.
