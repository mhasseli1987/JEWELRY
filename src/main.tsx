import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import './index.css';

// Load web fonts after the window load event: a slow or unreachable Google
// Fonts request must never block first paint, the script or the load event.
// Text uses the system fallback stacks in index.css until (or unless) the
// stylesheet arrives.
function loadFonts() {
  const fonts = document.createElement('link');
  fonts.rel = 'stylesheet';
  fonts.href =
    'https://fonts.googleapis.com/css2?family=Albert+Sans:wght@300;400;500;600&family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..700&family=Martian+Mono:wght@300;400&display=swap';
  document.head.appendChild(fonts);
}
if (document.readyState === 'complete') loadFonts();
else window.addEventListener('load', loadFonts, {once: true});

// The pinned stages depend on scroll position; always start at the top.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
