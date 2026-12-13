(() => {
  const tickets = [...document.querySelectorAll('.ticket')];
  const links = [...document.querySelectorAll('.sidebar nav a')];
  const search = document.querySelector('#search');
  const status = document.querySelector('#status');
  const progress = document.querySelector('#progress');
  const checkboxes = [...document.querySelectorAll('[data-done]')];
  const key = 'nuclear-physics-done-v1';
  let done = [];
  try { done = JSON.parse(localStorage.getItem(key) || '[]'); if (!Array.isArray(done)) done = []; } catch { done = []; }
  const updateProgress = () => { progress.textContent = `Изучено ${checkboxes.filter(x => x.checked).length} из ${checkboxes.length}`; };
  checkboxes.forEach(box => {
    box.checked = done.includes(box.dataset.done);
    box.addEventListener('change', () => {
      done = checkboxes.filter(x => x.checked).map(x => x.dataset.done);
      try { localStorage.setItem(key, JSON.stringify(done)); } catch {}
      updateProgress();
    });
  });
  updateProgress();
  document.querySelector('#reset').addEventListener('click', () => {
    checkboxes.forEach(x => x.checked = false); done = [];
    try { localStorage.removeItem(key); } catch {}
    updateProgress();
  });
  function filter() {
    const query = search.value.trim().toLocaleLowerCase('ru'); let count = 0;
    tickets.forEach((ticket, i) => {
      const hit = !query || ticket.textContent.toLocaleLowerCase('ru').includes(query);
      ticket.hidden = !hit; links[i].hidden = !hit; if (hit) count++;
    });
    status.textContent = query ? `Найдено билетов: ${count}` : '';
  }
  search.addEventListener('input', filter);
  links.forEach(link => link.addEventListener('click', () => { links.forEach(x => x.classList.remove('current')); link.classList.add('current'); }));

  const notes = [...document.querySelectorAll('.note-popover')];
  notes.forEach(note => {
    note.addEventListener('toggle', () => {
      if (note.open) notes.forEach(other => { if (other !== note) other.open = false; });
    });
  });
  document.addEventListener('pointerdown', event => {
    notes.forEach(note => { if (note.open && !note.contains(event.target)) note.open = false; });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const openNote = notes.find(note => note.open);
    if (!openNote) return;
    openNote.open = false;
    openNote.querySelector('summary')?.focus();
  });
})();
