export function generateRandomArray(size, min = 8, max = 96) {
  const array = [];

  for (let index = 0; index < size; index += 1) {
    const value = Math.floor(Math.random() * (max - min + 1)) + min;
    array.push(value);
  }

  return array;
}

export function createTestArray(size, mode = 'random') {
  const array = generateRandomArray(size);

  if (mode === 'sorted') {
    return [...array].sort((left, right) => left - right);
  }

  if (mode === 'reverse') {
    return [...array].sort((left, right) => right - left);
  }

  return array;
}
