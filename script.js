const container = document.getElementById('container');
let currentMode = 'black'; // default mode

function createGrid(size) {
  container.innerHTML = '';
  const squareSize = 960 / size;
  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div');
    square.classList.add('square');
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;
    square.style.opacity = 0;

    square.addEventListener('mouseenter', () => {
      if (currentMode === 'black') {
        square.style.backgroundColor = 'black';
        square.style.opacity = 1;
      } else if (currentMode === 'rainbow') {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        square.style.backgroundColor = `rgb(${r},${g},${b})`;
        square.style.opacity = 1;
      } else if (currentMode === 'shading') {
        square.style.backgroundColor = 'black';
        let opacity = parseFloat(square.style.opacity);
        if (opacity < 1) {
          square.style.opacity = opacity + 0.1;
        }
      }
    });

    container.appendChild(square);
  }
}

// Default grid
createGrid(16);

// Buttons
document.getElementById('new-grid').addEventListener('click', () => {
  let newSize = prompt("Enter a number from 2 to 100:");
  newSize = parseInt(newSize);
  if (newSize >= 2 && newSize <= 100) {
    createGrid(newSize);
  } else {
    alert("Please enter a number between 2 and 100.");
  }
});

document.getElementById('shading').addEventListener('click', () => currentMode = 'shading');
document.getElementById('rainbow').addEventListener('click', () => currentMode = 'rainbow');
document.getElementById('reset').addEventListener('click', () => {
  const squares = document.querySelectorAll('.square');
  squares.forEach(sq => {
    sq.style.backgroundColor = 'white';
    sq.style.opacity = 0;
  });
  currentMode = 'black';
});
