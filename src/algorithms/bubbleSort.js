export const bubbleSort = async (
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

    for (let j = 0; j < n - i - 1; j++) {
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
      await delay();

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        setArray([...arr]);
        await delay();
      }
    }
  }
  setComparingIndices([]);
};
