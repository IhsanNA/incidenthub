import { bindTheme } from './core/theme.js';
import { bindPreview } from './features/foundation/preview.js';

bindTheme(
  document.documentElement,
  document.querySelectorAll('input[name="theme"]'),
  matchMedia('(prefers-color-scheme: dark)'),
  () => window.localStorage
);
bindPreview(document.querySelector('#composer'), document.querySelector('.ih-notice'));
