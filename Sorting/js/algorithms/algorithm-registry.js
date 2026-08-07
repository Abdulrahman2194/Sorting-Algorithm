import { bubbleSort, bubbleSortMeta } from './bubble-sort.js';
import { selectionSort, selectionSortMeta } from './selection-sort.js';
import { insertionSort, insertionSortMeta } from './insertion-sort.js';
import { mergeSort, mergeSortMeta } from './merge-sort.js';
import { quickSort, quickSortMeta } from './quick-sort.js';

export const algorithmRegistry = [
  bubbleSortMeta,
  selectionSortMeta,
  insertionSortMeta,
  mergeSortMeta,
  quickSortMeta
];

export const algorithmMap = {
  'bubble-sort': bubbleSort,
  'selection-sort': selectionSort,
  'insertion-sort': insertionSort,
  'merge-sort': mergeSort,
  'quick-sort': quickSort
};
