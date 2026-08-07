import { cloneArray, createStep } from '../core/state.js';

export const selectionSortMeta = {
  id: 'selection-sort',
  name: 'Selection Sort',
  description: 'Finds the smallest remaining value and places it in the next sorted position.',
  complexity: {
    best: 'O(n²)',
    average: 'O(n²)',
    worst: 'O(n²)'
  }
};

export function selectionSort(values) {
  const steps = [];
  const array = cloneArray(values);

  for (let i = 0; i < array.length - 1; i += 1) {
    let minIndex = i;

    for (let j = i + 1; j < array.length; j += 1) {
      steps.push(createStep('compare', [minIndex, j], cloneArray(array)));

      if (array[j] < array[minIndex]) {
        minIndex = j;
      }
    }

    if (minIndex !== i) {
      [array[i], array[minIndex]] = [array[minIndex], array[i]];
      steps.push(createStep('swap', [i, minIndex], cloneArray(array)));
    }
  }

  steps.push(createStep('sorted', [], cloneArray(array)));
  return steps;
}
