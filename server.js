// Minimal Node server for production: serves the built React app from dist/.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, 'dist');
const port = Number(process.env.PORT ?? 3000);

const app = express();
app.disable('x-powered-by');
app.use('/assets', express.static(path.join(dist, 'assets'), { immutable: true, maxAge: '1y' }));
app.use(express.static(dist, { maxAge: '1h' }));
// One-page site: unknown URLs get a real 404 (not a copy of the home page), so search engines don't index duplicates.
app.use((_req, res) => res.status(404).sendFile(path.join(dist, 'index.html')));

app.listen(port, () => console.log(`Grihashringaar running on http://localhost:${port}`));
