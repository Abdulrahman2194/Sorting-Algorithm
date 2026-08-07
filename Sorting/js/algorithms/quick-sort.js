import { cloneArray, createStep } from '../core/state.js';

export const quickSortMeta = {
  id: 'quick-sort',
  name: 'Quick Sort',
  description: 'Chooses a pivot, partitions the data around it, and sorts the smaller partitions recursively.',
  complexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n²)'
  }
};

export function quickSort(values) {
  const steps = [];
  const array = cloneArray(values);

  function partition(low, high) {
    const pivotValue = array[high];
    steps.push(createStep('pivot', [high], cloneArray(array)));

    let smallerIndex = low;

    for (let i = low; i < high; i += 1) {
      steps.push(createStep('compare', [i, high], cloneArray(array)));

      if (array[i] <= pivotValue) {
        [array[smallerIndex], array[i]] = [array[i], array[smallerIndex]];
        steps.push(createStep('swap', [smallerIndex, i], cloneArray(array)));
        smallerIndex += 1;
      }
    }

    [array[smallerIndex], array[high]] = [array[high], array[smallerIndex]];
    steps.push(createStep('swap', [smallerIndex, high], cloneArray(array)));
    return smallerIndex;
  }

  function sort(low, high) {
    if (low >= high) {
      return;
    }

    const pivotIndex = partition(low, high);
    sort(low, pivotIndex - 1);
    sort(pivotIndex + 1, high);
  }

  sort(0, array.length - 1);
  steps.push(createStep('sorted', [], cloneArray(array)));
  return steps;
}
