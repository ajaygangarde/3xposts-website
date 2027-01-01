import {hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// index.html already holds the pre-rendered page (scripts/prerender.mjs); attach React to it.
hydrateRoot(document.getElementById('root')!, <App />);
