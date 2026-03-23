import ReactDOM from 'https://esm.sh/react-dom@18.3.1/client';
import { React, html } from './lib.js';
import App from './components/App.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(html`<${React.StrictMode}><${App} /></${React.StrictMode}>`);
