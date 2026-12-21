import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './app/App';
import './styles/global.css';
import './styles/responsive.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode><BrowserRouter useTransitions={false}><App /></BrowserRouter></StrictMode>,
);
