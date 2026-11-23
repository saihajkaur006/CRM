import { Router } from 'express';
import { renderApp, renderHome } from '../controllers/page.controller.js';

// HTML pages rendered with EJS (the JSON API lives under /api)
const router = Router();

router.get('/', renderHome);
router.get('/app', renderApp);

export default router;
