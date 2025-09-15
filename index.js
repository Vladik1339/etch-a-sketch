document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('grid');
  const resetBtn = document.querySelector('.resetBttn'); // or: document.getElementById('resetBttn')
  if (!grid || !resetBtn) return;

  let painting = false;
  let size = 20; // keep current grid size here

  function setSize(n) {
    document.documentElement.style.setProperty('--size', String(n));
  }

  function makeGrid(n = 20) {
    size = n;              // remember current size
    setSize(n);
    grid.innerHTML = '';
    for (let i = 0; i < n * n; i++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      grid.appendChild(cell);
    }
  }

  // build initial grid
  makeGrid(size);

  // paint handlers (event delegation on the container)
  grid.addEventListener('mousedown', (e) => {
    if (e.target.classList.contains('cell')) {
      painting = true;
      e.preventDefault();
      e.target.classList.add('painted');
    }
  });

  grid.addEventListener('mouseover', (e) => {
    if (painting && e.target.classList.contains('cell')) {
      e.target.classList.add('painted');
    }
  });

  window.addEventListener('mouseup', () => { painting = false; });

  // RESET: rebuild the grid (clears everything)
  resetBtn.addEventListener('click', () => {
    makeGrid(size);
    // If you only want to clear paint (not rebuild):
    // grid.querySelectorAll('.painted').forEach(c => c.classList.remove('painted'));
  });
});
