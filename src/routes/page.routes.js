import { Router } from 'express';
import { renderHome } from '../controllers/page.controller.js';

// The server-rendered home page (the React app is served at /app, the JSON API under /api)
const router = Router();

router.get('/', renderHome);

export default router;
