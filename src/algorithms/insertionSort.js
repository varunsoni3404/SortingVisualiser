export const insertionSort = async (
  array,
  setArray,
  delay,
  pauseRef,
  breakRef,
  setComparingIndices
) => {
  const arr = [...array];
  const n = arr.length;

  for (let i = 1; i < n; i++) {
    if (breakRef.current) return;

    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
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

      setComparingIndices([j, j + 1]);
      arr[j + 1] = arr[j];
      j--;
      setArray([...arr]);
      await delay();
    }

    arr[j + 1] = key;
    setArray([...arr]);
    await delay();
  }
  setComparingIndices([]);
};
