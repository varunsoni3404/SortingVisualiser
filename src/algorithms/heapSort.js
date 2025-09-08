export const heapSort = async (
  array,
  setArray,
  delay,
  pauseRef,
  breakRef,
  setComparingIndices
) => {
  const arr = [...array];
  const n = arr.length;

  const heapify = async (arr, n, i) => {
    if (breakRef.current) return;
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;

    if (largest !== i) {
      if (breakRef.current) return;
      if (pauseRef.current) {
        await new Promise((resolve) => {
          const checkPause = () => {
            if (!pauseRef.current || breakRef.current) resolve();
            else setTimeout(checkPause, 50);
          };
          checkPause();
        });
      }

      setComparingIndices([i, largest]);
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      setArray([...arr]);
      await delay();
      await heapify(arr, n, largest);
    }
  };

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    if (breakRef.current) return;
    await heapify(arr, n, i);
  }

  for (let i = n - 1; i > 0; i--) {
    if (breakRef.current) return;
    setComparingIndices([0, i]);
    [arr[0], arr[i]] = [arr[i], arr[0]];
    setArray([...arr]);
    await delay();
    await heapify(arr, i, 0);
  }

  setComparingIndices([]);
};
