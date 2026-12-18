import React from 'react';
import { createRoot } from 'react-dom/client';
import { view } from '@forge/bridge';
import App from './App';
import './styles/globals.css';

// Pull in Atlassian design tokens so the panel follows Jira's light/dark theme.
view.theme.enable().catch(() => {});

createRoot(document.getElementById('root')).render(<App />);
