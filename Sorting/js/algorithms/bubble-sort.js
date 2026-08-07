import { cloneArray, createStep } from '../core/state.js';

export const bubbleSortMeta = {
  id: 'bubble-sort',
  name: 'Bubble Sort',
  description: 'Repeatedly compares adjacent values and swaps them when they are out of order.',
  complexity: {
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)'
  }
};

export function bubbleSort(values) {
  const steps = [];
  const array = cloneArray(values);
  const length = array.length;

  for (let i = 0; i < length; i += 1) {
    let swapped = false;

    for (let j = 0; j < length - i - 1; j += 1) {
      steps.push(createStep('compare', [j, j + 1], cloneArray(array)));

      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        swapped = true;
        steps.push(createStep('swap', [j, j + 1], cloneArray(array)));
      }
    }

    if (!swapped) {
      break;
    }
  }

  steps.push(createStep('sorted', [], cloneArray(array)));
  return steps;
}
