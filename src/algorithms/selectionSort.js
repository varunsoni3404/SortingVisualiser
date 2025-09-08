export const selectionSort = async (
  array,
  setArray,
  delay,
  pauseRef,
  breakRef,
  setComparingIndices
) => {
  const arr = [...array];
  const n = arr.length;

  for (let i = 0; i < n - 1; i++) {
    if (breakRef.current) return;

    let minIdx = i;
    setComparingIndices([i]);

    for (let j = i + 1; j < n; j++) {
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

      setComparingIndices([i, j, minIdx]);
      await delay();

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }

    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    setArray([...arr]);
    await delay();
  }
  setComparingIndices([]);
};
