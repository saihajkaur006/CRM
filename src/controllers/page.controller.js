import * as homeContent from '../content/home.js';

/**
 * GET / - the public home page.
 * Server-side rendered (SSR): EJS builds the full HTML here, so the browser and
 * search engines get a complete page without waiting for any JavaScript.
 * The signed-in app (/app) is the React client, rendered in the browser (CSR).
 */
export function renderHome(_req, res) {
  res.render('home', { ...homeContent });
}
