// Bouton « Copier le lien ».
// Sans JavaScript, les boutons restent cachés et le lien reste visible à côté.
document.querySelectorAll('[data-copier]').forEach((bouton) => {
  if (!navigator.clipboard) return;
  bouton.hidden = false;
  bouton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(bouton.dataset.copier);
      bouton.textContent = 'Lien copié ✓';
      bouton.dataset.copie = '';
    } catch {
      bouton.textContent = 'Copie impossible : sélectionnez le lien';
    }
    setTimeout(() => { bouton.textContent = 'Copier le lien'; delete bouton.dataset.copie; }, 2500);
  });
});

// Visionneuse : un clic sur l'image d'une actualité l'ouvre dans une modale <dialog>.
// Sans JavaScript (ou navigateur trop ancien), le lien ouvre simplement l'image.
const liensImage = document.querySelectorAll('[data-agrandir]');
if (liensImage.length && typeof HTMLDialogElement === 'function') {
  const modale = document.createElement('dialog');
  modale.className = 'visionneuse';
  modale.setAttribute('aria-label', 'Image agrandie');
  modale.innerHTML = '<button type="button" class="visionneuse-fermer" aria-label="Fermer">×</button><img alt="">';
  document.body.append(modale);
  const image = modale.querySelector('img');
  // Ferme au clic n'importe où sauf sur l'image elle-même (fond, bouton ×) ; Échap est géré par le navigateur.
  modale.addEventListener('click', (e) => { if (e.target !== image) modale.close(); });
  liensImage.forEach((lien) => {
    lien.addEventListener('click', (e) => {
      e.preventDefault();
      image.src = lien.href;
      modale.showModal();
    });
  });
}
