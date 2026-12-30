// Adds a "Copy" button to the top right of every code block.
document.querySelectorAll('div.highlight').forEach((block) => {
  const code = block.querySelector('pre');
  if (!code) return;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy-code';
  button.textContent = 'Copy';
  button.setAttribute('aria-live', 'polite');

  let reset;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent.trimEnd());
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Failed';
    }
    clearTimeout(reset);
    reset = setTimeout(() => (button.textContent = 'Copy'), 2000);
  });

  block.append(button);
});
