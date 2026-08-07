import { algorithmRegistry, algorithmMap } from '../algorithms/algorithm-registry.js';
import { generateRandomArray } from '../core/array-generator.js';
import { createInitialState, cloneArray } from '../core/state.js';
import { renderBarsWithStates } from '../core/renderer.js';
import { Animator } from '../core/animator.js';
import { applyStatistics, createStatistics, formatTime } from '../core/statistics.js';

const algorithmSelect = document.querySelector('#algorithm-select');
const arraySizeInput = document.querySelector('#array-size');
const speedControl = document.querySelector('#speed-control');
const generateButton = document.querySelector('#generate-btn');
const startButton = document.querySelector('#start-btn');
const pauseButton = document.querySelector('#pause-btn');
const resumeButton = document.querySelector('#resume-btn');
const resetButton = document.querySelector('#reset-btn');
const comparisonsStat = document.querySelector('#comparisons-stat');
const swapsStat = document.querySelector('#swaps-stat');
const timeStat = document.querySelector('#time-stat');
const statusStat = document.querySelector('#status-stat');
const barChart = document.querySelector('#bar-chart');

const state = createInitialState();
const stats = createStatistics();
let animator = null;
let initialArray = [];

algorithmRegistry.forEach((algorithm) => {
  const option = document.createElement('option');
  option.value = algorithm.id;
  option.textContent = algorithm.name;
  algorithmSelect.appendChild(option);
});

function setStatus(text) {
  state.status = text;
  statusStat.textContent = text;
}

function updateStats() {
  comparisonsStat.textContent = String(stats.comparisons);
  swapsStat.textContent = String(stats.swaps);
  timeStat.textContent = formatTime(stats.elapsedTime);
}

function renderCurrentArray(activeIndices = [], stateName = 'default') {
  renderBarsWithStates(barChart, state.array, activeIndices, stateName);
}

function setButtons(mode = 'idle') {
  const isRunning = mode === 'active';
  const isPaused = mode === 'paused';

  startButton.disabled = isRunning;
  pauseButton.disabled = !isRunning;
  resumeButton.disabled = !isPaused;
  generateButton.disabled = isRunning;
  resetButton.disabled = false;
}

function regenerateArray() {
  const nextArray = generateRandomArray(Number(arraySizeInput.value));
  initialArray = cloneArray(nextArray);
  state.array = nextArray;
  state.steps = [];
  state.currentIndex = 0;
  state.running = false;
  state.paused = false;
  state.completed = false;
  stats.comparisons = 0;
  stats.swaps = 0;
  stats.elapsedTime = 0;
  stats.status = 'Ready';

  if (animator) {
    animator.reset();
  }

  state.array = cloneArray(initialArray);
  renderCurrentArray();
  setStatus('Ready');
  updateStats();
  setButtons('idle');
}

function buildAnimator() {
  const selectedAlgorithm = algorithmMap[algorithmSelect.value];
  const steps = selectedAlgorithm(cloneArray(state.array));
  state.steps = steps;
  stats.comparisons = 0;
  stats.swaps = 0;
  stats.elapsedTime = 0;
  stats.status = 'Ready';

  animator = new Animator({
    speed: Number(speedControl.value),
    onFrame(step) {
      if (!step) {
        renderCurrentArray();
        return;
      }

      state.array = cloneArray(step.array);
      const active = step.indices || [];
      renderCurrentArray(active, step.type);
      applyStatistics(stats, step);
      updateStats();
    },
    onComplete(duration) {
      stats.elapsedTime = duration;
      state.completed = true;
      state.running = false;
      state.paused = false;
      setButtons('idle');
      updateStats();
      setStatus('Complete');
    },
    onStatus(text) {
      setStatus(text);
    }
  });

  animator.setSteps(steps);
}

function startAnimation() {
  if (state.running || animator?.running) {
    return;
  }

  buildAnimator();
  animator.setSpeed(Number(speedControl.value));
  animator.start();
  state.running = true;
  state.paused = false;
  setButtons('active');
}

function pauseAnimation() {
  if (animator) {
    animator.pause();
    state.running = false;
    state.paused = true;
    setButtons('paused');
  }
}

function resumeAnimation() {
  if (animator) {
    animator.resume();
    state.running = true;
    state.paused = false;
    setButtons('active');
  }
}

function resetAnimation() {
  if (animator) {
    animator.reset();
  }

  state.array = cloneArray(initialArray);
  state.running = false;
  state.paused = false;
  state.completed = false;
  state.currentIndex = 0;
  stats.comparisons = 0;
  stats.swaps = 0;
  stats.elapsedTime = 0;
  updateStats();
  setStatus('Ready');
  renderCurrentArray();
  setButtons('idle');
}

generateButton.addEventListener('click', regenerateArray);
startButton.addEventListener('click', startAnimation);
pauseButton.addEventListener('click', pauseAnimation);
resumeButton.addEventListener('click', resumeAnimation);
resetButton.addEventListener('click', resetAnimation);
arraySizeInput.addEventListener('input', () => {
  regenerateArray();
});

regenerateArray();
setButtons('idle');
