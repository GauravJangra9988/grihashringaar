import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root')!;
const app = (
	<StrictMode>
		<App />
	</StrictMode>
);

// In production the HTML is pre-rendered at build time, so hydrate it; in dev, render from scratch.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
