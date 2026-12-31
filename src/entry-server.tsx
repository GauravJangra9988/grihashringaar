// Used only at build time to pre-render the page to static HTML (see scripts/prerender.mjs),
// so search engines and link previews see the full content without running JavaScript.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
export { siteUrl } from './constants/brand';

export function render() {
	return renderToString(
		<StrictMode>
			<App />
		</StrictMode>,
	);
}
