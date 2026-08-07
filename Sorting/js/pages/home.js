import { algorithmRegistry } from '../algorithms/algorithm-registry.js';

const cardGrid = document.querySelector('#algorithm-card-grid');

function renderHomeCards() {
  cardGrid.innerHTML = '';

  algorithmRegistry.forEach((algorithm) => {
    const card = document.createElement('article');
    card.className = 'card algorithm-card';

    card.innerHTML = `
      <h3>${algorithm.name}</h3>
      <p>${algorithm.description}</p>
      <p><strong>Best:</strong> ${algorithm.complexity.best}</p>
      <p><strong>Average:</strong> ${algorithm.complexity.average}</p>
      <p><strong>Worst:</strong> ${algorithm.complexity.worst}</p>
      <a class="button button-secondary" href="./visualizer.html?algorithm=${algorithm.id}">Open Visualizer</a>
    `;

    cardGrid.appendChild(card);
  });
}

renderHomeCards();
