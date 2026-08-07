export function createStatistics() {
  return {
    comparisons: 0,
    swaps: 0,
    elapsedTime: 0,
    status: 'Ready'
  };
}

export function applyStatistics(statistics, step) {
  if (step.type === 'compare') {
    statistics.comparisons += 1;
  }

  if (step.type === 'swap') {
    statistics.swaps += 1;
  }

  if (step.type === 'sorted') {
    statistics.status = 'Complete';
  }
}

export function formatTime(milliseconds) {
  return `${(milliseconds / 1000).toFixed(1)}s`;
}
