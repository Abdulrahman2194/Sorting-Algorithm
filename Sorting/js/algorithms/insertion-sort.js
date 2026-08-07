import { cloneArray, createStep } from '../core/state.js';

export const insertionSortMeta = {
  id: 'insertion-sort',
  name: 'Insertion Sort',
  description: 'Builds a sorted section from left to right by inserting the next value into place.',
  complexity: {
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)'
  }
};

export function insertionSort(values) {
  const steps = [];
  const array = cloneArray(values);

  for (let i = 1; i < array.length; i += 1) {
    let currentIndex = i;

    while (currentIndex > 0) {
      steps.push(createStep('compare', [currentIndex - 1, currentIndex], cloneArray(array)));

      if (array[currentIndex - 1] <= array[currentIndex]) {
        break;
      }

      [array[currentIndex - 1], array[currentIndex]] = [array[currentIndex], array[currentIndex - 1]];
      steps.push(createStep('swap', [currentIndex - 1, currentIndex], cloneArray(array)));
      currentIndex -= 1;
    }
  }

  steps.push(createStep('sorted', [], cloneArray(array)));
  return steps;
}
