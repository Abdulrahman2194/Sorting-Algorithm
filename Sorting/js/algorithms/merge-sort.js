import { cloneArray, createStep } from '../core/state.js';

export const mergeSortMeta = {
  id: 'merge-sort',
  name: 'Merge Sort',
  description: 'Divides the array into halves, sorts each half, and merges them back together.',
  complexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)'
  }
};

export function mergeSort(values) {
  const steps = [];
  const array = cloneArray(values);

  function merge(left, middle, right) {
    const leftArray = array.slice(left, middle);
    const rightArray = array.slice(middle, right);
    let leftIndex = 0;
    let rightIndex = 0;
    let arrayIndex = left;

    while (leftIndex < leftArray.length && rightIndex < rightArray.length) {
      steps.push(createStep('compare', [left + leftIndex, middle + rightIndex], cloneArray(array)));

      if (leftArray[leftIndex] <= rightArray[rightIndex]) {
        array[arrayIndex] = leftArray[leftIndex];
        leftIndex += 1;
      } else {
        array[arrayIndex] = rightArray[rightIndex];
        rightIndex += 1;
      }

      steps.push(createStep('swap', [arrayIndex, arrayIndex], cloneArray(array)));
      arrayIndex += 1;
    }

    while (leftIndex < leftArray.length) {
      array[arrayIndex] = leftArray[leftIndex];
      steps.push(createStep('swap', [arrayIndex, arrayIndex], cloneArray(array)));
      leftIndex += 1;
      arrayIndex += 1;
    }

    while (rightIndex < rightArray.length) {
      array[arrayIndex] = rightArray[rightIndex];
      steps.push(createStep('swap', [arrayIndex, arrayIndex], cloneArray(array)));
      rightIndex += 1;
      arrayIndex += 1;
    }
  }

  function sort(left, right) {
    if (right - left <= 1) {
      return;
    }

    const middle = Math.floor((left + right) / 2);
    sort(left, middle);
    sort(middle, right);
    merge(left, middle, right);
  }

  sort(0, array.length);
  steps.push(createStep('sorted', [], cloneArray(array)));
  return steps;
}
