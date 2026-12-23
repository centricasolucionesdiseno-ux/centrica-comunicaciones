
document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('copy-email-btn');
  const content = document.getElementById('email-content');
  const toast = document.getElementById('copy-message');
  if (!button || !content) return;
  const showToast = () => {
    if (!toast) return;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2200);
  };
  button.addEventListener('click', async () => {
    const html = content.outerHTML;
    try {
      if (navigator.clipboard && window.ClipboardItem) {
        const item = new ClipboardItem({
          'text/html': new Blob([html], {type:'text/html'}),
          'text/plain': new Blob([content.innerText], {type:'text/plain'})
        });
        await navigator.clipboard.write([item]);
      } else {
        const range = document.createRange();
        range.selectNodeContents(content);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        const ok = document.execCommand('copy');
        selection.removeAllRanges();
        if (!ok) throw new Error('No se pudo copiar');
      }
      const original = button.textContent;
      button.textContent = '¡Correo copiado!';
      button.classList.add('copied');
      showToast();
      window.setTimeout(() => {button.textContent = original;button.classList.remove('copied');}, 2200);
    } catch (error) {
      alert('No fue posible copiar automáticamente. Selecciona el contenido de la vista previa y cópialo manualmente.');
    }
  });
});
