export function renderBars(container, array, stateName = 'default') {
  if (!container) {
    return;
  }

  container.innerHTML = '';

  const maxValue = Math.max(...array, 1);

  array.forEach((value, index) => {
    const bar = document.createElement('div');
    bar.className = `bar ${stateName}`;
    bar.style.height = `${(value / maxValue) * 100}%`;
    bar.setAttribute('role', 'img');
    bar.setAttribute('aria-label', `Bar ${index + 1} value ${value}`);
    container.appendChild(bar);
  });
}

export function renderBarsWithStates(container, array, activeIndices = [], stateName = 'default') {
  if (!container) {
    return;
  }

  const maxValue = Math.max(...array, 1);
  container.innerHTML = '';

  array.forEach((value, index) => {
    const bar = document.createElement('div');
    const isActive = activeIndices.includes(index);
    bar.className = `bar ${isActive ? stateName : 'default'}`;
    bar.style.height = `${(value / maxValue) * 100}%`;
    bar.setAttribute('aria-label', `Bar ${index + 1} value ${value}`);
    container.appendChild(bar);
  });
}
