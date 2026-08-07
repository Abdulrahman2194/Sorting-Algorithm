export function cloneArray(values) {
  return [...values];
}

export function createStep(type, indices, array) {
  return {
    type,
    indices,
    array: cloneArray(array)
  };
}

export function createInitialState() {
  return {
    array: [],
    size: 18,
    speed: 120,
    steps: [],
    status: 'Ready',
    comparisons: 0,
    swaps: 0,
    elapsedTime: 0,
    running: false,
    paused: false,
    completed: false,
    currentIndex: 0
  };
}

export function copyState(state) {
  return {
    ...state,
    array: cloneArray(state.array),
    steps: state.steps.map((step) => ({
      ...step,
      array: cloneArray(step.array),
      indices: [...step.indices]
    }))
  };
}
