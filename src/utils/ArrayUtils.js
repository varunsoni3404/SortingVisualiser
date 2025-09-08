export const ArrayUtils = {
  generateRandomArray: (size) => {
    const newArray = [];
    for (let i = 0; i < size; i++) {
      newArray.push(Math.floor(Math.random() * 400) + 5);
    }
    return newArray;
  },

  getBarColor: (index, comparingIndices) => {
    if (comparingIndices.includes(index)) {
      if (comparingIndices.length === 2 && comparingIndices[0] === index) {
        return 'bg-red-500';
      } else if (comparingIndices.length === 2 && comparingIndices[1] === index) {
        return 'bg-yellow-500';
      } else if (comparingIndices.length === 3) {
        if (comparingIndices[0] === index) return 'bg-green-500';
        if (comparingIndices[1] === index) return 'bg-red-500';
        if (comparingIndices[2] === index) return 'bg-orange-500';
      }
      return 'bg-red-500';
    }
    return 'bg-blue-500';
  }
};
