const key = 'ih.theme';

export function normalize(value) {
  return ['light', 'dark'].includes(value) ? value : 'system';
}

export function bindTheme(root, controls, media, storage) {
  let mode = 'system';
  try {
    mode = normalize(storage().getItem(key));
  } catch {
    // Continue with an in-memory choice.
  }

  function apply() {
    root.dataset.bsTheme = mode === 'system' ? (media.matches ? 'dark' : 'light') : mode;
    for (const input of controls) input.checked = input.value === mode;
  }

  for (const input of controls) {
    input.addEventListener('change', () => {
      mode = normalize(input.value);
      apply();
      try {
        storage().setItem(key, mode);
      } catch {
        // The current page still respects the choice.
      }
    });
  }
  media.addEventListener('change', apply);
  apply();
}
