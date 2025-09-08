export const quickSort = async (
  array,
  setArray,
  delay,
  pauseRef,
  breakRef,
  setComparingIndices
) => {
  const arr = [...array];

  const partition = async (arr, low, high) => {
    if (breakRef.current) return -1;
    const pivot = arr[high];
    let i = low - 1;

    for (let j = low; j < high; j++) {
      if (breakRef.current) return -1;
      if (pauseRef.current) {
        await new Promise((resolve) => {
          const checkPause = () => {
            if (!pauseRef.current || breakRef.current) resolve();
            else setTimeout(checkPause, 50);
          };
          checkPause();
        });
      }

      setComparingIndices([j, high]);
      await delay();

      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        setArray([...arr]);
        await delay();
      }
    }

    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    setArray([...arr]);
    await delay();
    return i + 1;
  };

  const quickSortHelper = async (arr, low, high) => {
    if (breakRef.current) return;
    if (low < high) {
      const pi = await partition(arr, low, high);
      if (pi === -1) return;
      await quickSortHelper(arr, low, pi - 1);
      await quickSortHelper(arr, pi + 1, high);
    }
  };

  await quickSortHelper(arr, 0, arr.length - 1);
  setComparingIndices([]);
};
