import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createServer as createViteServer} from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  const bootTime = Date.now();

  app.use(express.json());

  app.get('/api/health', async (req, res) => {
    const start = performance.now();
    const simulateError = req.query.simulate === 'error';
    const delayParam = Number(req.query.delay);
    const delayMs = Number.isFinite(delayParam) && delayParam > 0 && delayParam <= 3000 ? delayParam : 180;

    await new Promise((resolve) => setTimeout(resolve, delayMs));

    if (simulateError) {
      res.status(503).json({
        status: 'error',
        code: 'SERVICE_UNAVAILABLE',
        message: 'Simulated upstream API timeout while probing health endpoint.',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const durationMs = Math.max(1, Math.round(performance.now() - start));
    const uptimeSeconds = Math.floor((Date.now() - bootTime) / 1000);

    res.json({
      status: 'healthy',
      service: 'meridian-capstone-web',
      environment: isProduction ? 'production' : 'development',
      timestamp: new Date().toISOString(),
      uptimeSeconds,
      responseTimeMs: durationMs,
      routes: ['/', '/projects', '/analytics', '/workspace', '/settings', '/health'],
      checks: [
        {
          id: 'router',
          name: 'Client & Server Route Resolution',
          status: 'operational',
          latencyMs: 4,
          detail: 'All 6 application routes resolve with SPA history fallback.',
        },
        {
          id: 'api-gateway',
          name: 'Sample Health Endpoint',
          status: 'operational',
          latencyMs: durationMs,
          detail: 'JSON payload serialization and status codes verified.',
        },
        {
          id: 'design-system',
          name: 'Typography & Responsive Grid',
          status: 'operational',
          latencyMs: 1,
          detail: '375px mobile and 1280px desktop breakpoints active.',
        },
      ],
    });
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
