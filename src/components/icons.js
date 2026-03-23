import { html } from '../lib.js';

export const Icon = ({ path, className = 'h-5 w-5' }) => html`
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className=${className}>
    <path strokeLinecap="round" strokeLinejoin="round" d=${path}></path>
  </svg>
`;
