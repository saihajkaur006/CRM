import config from '../config/index.js';
import { isDbConnected } from '../config/db.js';
import { cacheBackend } from '../services/cache.service.js';

/** Used by Render's health check: 503 when the database is down, so the instance is restarted. */
export function getHealth(_req, res) {
  const database = isDbConnected() ? 'connected' : 'disconnected';

  res.status(database === 'connected' ? 200 : 503).json({
    success: database === 'connected',
    data: {
      status: database === 'connected' ? 'ok' : 'degraded',
      environment: config.env,
      database,
      cache: cacheBackend(),
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    },
  });
}
