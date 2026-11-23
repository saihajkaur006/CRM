import * as homeContent from '../content/home.js';

/**
 * GET / - the public home page.
 * Server-side rendered (SSR): EJS builds the full HTML here, so the browser and
 * search engines get a complete page without waiting for any JavaScript.
 */
export function renderHome(_req, res) {
  res.render('home', { ...homeContent });
}

/**
 * GET /app - the signed-in app.
 * Client-side rendered (CSR): the server sends an empty shell and
 * public/js/main.js builds every screen in the browser.
 */
export function renderApp(_req, res) {
  res.render('app');
}
