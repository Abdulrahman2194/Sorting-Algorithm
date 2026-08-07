import { algorithmRegistry, algorithmMap } from '../algorithms/algorithm-registry.js';
import { generateRandomArray } from '../core/array-generator.js';
import { cloneArray } from '../core/state.js';
import { renderBarsWithStates } from '../core/renderer.js';
import { Animator } from '../core/animator.js';
import { applyStatistics, formatTime } from '../core/statistics.js';

const algorithmA = document.querySelector('#algorithm-a');
const algorithmB = document.querySelector('#algorithm-b');
const compareSize = document.querySelector('#compare-size');
const compareSpeed = document.querySelector('#compare-speed');
const compareButton = document.querySelector('#compare-btn');
const compareResetButton = document.querySelector('#compare-reset-btn');
const panelATitle = document.querySelector('#panel-a-title');
const panelBTitle = document.querySelector('#panel-b-title');
const panelAStats = document.querySelector('#panel-a-stats');
const panelBStats = document.querySelector('#panel-b-stats');
const compareBarsA = document.querySelector('#compare-bars-a');
const compareBarsB = document.querySelector('#compare-bars-b');

let currentSharedArray = [];
let activeComparison = false;
let comparisonAnimations = [];

algorithmRegistry.forEach((algorithm) => {
  const optionA = document.createElement('option');
  const optionB = document.createElement('option');
  optionA.value = algorithm.id;
  optionA.textContent = algorithm.name;
  optionB.value = algorithm.id;
  optionB.textContent = algorithm.name;
  algorithmA.appendChild(optionA);
  algorithmB.appendChild(optionB);
});

function initializeComparison() {
  comparisonAnimations.forEach(({ animator }) => animator?.reset());
  comparisonAnimations = [];
  currentSharedArray = generateRandomArray(Number(compareSize.value));
  renderBarsWithStates(compareBarsA, currentSharedArray, [], 'default');
  renderBarsWithStates(compareBarsB, currentSharedArray, [], 'default');
  panelATitle.textContent = algorithmA.options[algorithmA.selectedIndex].text;
  panelBTitle.textContent = algorithmB.options[algorithmB.selectedIndex].text;
  panelAStats.textContent = 'Waiting to run';
  panelBStats.textContent = 'Waiting to run';
  activeComparison = false;
  compareButton.disabled = false;
  compareResetButton.disabled = false;
}

function syncPanelTitles() {
  panelATitle.textContent = algorithmA.options[algorithmA.selectedIndex].text;
  panelBTitle.textContent = algorithmB.options[algorithmB.selectedIndex].text;
}

function runComparison() {
  if (activeComparison) {
    return;
  }

  const primaryInput = cloneArray(currentSharedArray);
  const secondaryInput = cloneArray(currentSharedArray);
  const firstAlgorithm = algorithmMap[algorithmA.value];
  const secondAlgorithm = algorithmMap[algorithmB.value];

  const firstSteps = firstAlgorithm(primaryInput);
  const secondSteps = secondAlgorithm(secondaryInput);

  const entries = [
    {
      title: panelATitle.textContent,
      panel: panelAStats,
      container: compareBarsA,
      steps: firstSteps,
      stats: { comparisons: 0, swaps: 0, elapsedTime: 0, status: 'Running' }
    },
    {
      title: panelBTitle.textContent,
      panel: panelBStats,
      container: compareBarsB,
      steps: secondSteps,
      stats: { comparisons: 0, swaps: 0, elapsedTime: 0, status: 'Running' }
    }
  ];

  activeComparison = true;
  compareButton.disabled = true;
  compareResetButton.disabled = false;

  comparisonAnimations = entries.map((entry) => {
    const animator = new Animator({
      speed: Number(compareSpeed.value),
      onFrame(step) {
        if (!step) {
          return;
        }

        renderBarsWithStates(entry.container, step.array, step.indices || [], step.type);
        applyStatistics(entry.stats, step);
        entry.panel.textContent = `Comparisons: ${entry.stats.comparisons} • Swaps: ${entry.stats.swaps} • Time: ${formatTime(entry.stats.elapsedTime)}`;
      },
      onComplete(duration) {
        entry.stats.elapsedTime = duration;
        entry.panel.textContent = `Comparisons: ${entry.stats.comparisons} • Swaps: ${entry.stats.swaps} • Time: ${formatTime(duration)}`;

        if (comparisonAnimations.every((comparison) => !comparison.animator.running && !comparison.animator.paused)) {
          activeComparison = false;
          compareButton.disabled = false;
        }
      },
      onStatus() {}
    });

    animator.setSteps(entry.steps);
    animator.start();

    return { ...entry, animator };
  });
}

compareButton.addEventListener('click', runComparison);
compareResetButton.addEventListener('click', initializeComparison);
compareSize.addEventListener('input', initializeComparison);
algorithmA.addEventListener('change', () => {
  syncPanelTitles();
  initializeComparison();
});
algorithmB.addEventListener('change', () => {
  syncPanelTitles();
  initializeComparison();
});

initializeComparison();
