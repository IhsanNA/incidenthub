export function bindPreview(form, notice) {
  const [warning, check] = notice.querySelectorAll('img');
  const message = form.querySelector('#message');
  const tone = form.querySelector('#tone');

  function render(success, text) {
    notice.classList.toggle('is-success', success);
    check.hidden = !success;
    warning.hidden = success;
    notice.querySelector('strong').textContent = success ? 'Success' : 'Warning';
    notice.querySelector('p').textContent = text;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    render(tone.value === 'success', message.value.trim());
  });
  form.addEventListener('reset', () => render(false, message.defaultValue));
}
