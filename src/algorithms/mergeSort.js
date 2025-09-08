export const mergeSort = async (
  array,
  setArray,
  delay,
  pauseRef,
  breakRef,
  setComparingIndices
) => {
  const arr = [...array];

  const merge = async (arr, l, m, r) => {
    if (breakRef.current) return;

    const L = arr.slice(l, m + 1);
    const R = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;

    while (i < L.length && j < R.length) {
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

      setComparingIndices([k]);

      if (L[i] <= R[j]) arr[k++] = L[i++];
      else arr[k++] = R[j++];

      setArray([...arr]);
      await delay();
    }

    while (i < L.length) {
      if (breakRef.current) return;
      arr[k++] = L[i++];
      setArray([...arr]);
      await delay();
    }

    while (j < R.length) {
      if (breakRef.current) return;
      arr[k++] = R[j++];
      setArray([...arr]);
      await delay();
    }
  };

  const mergeSortHelper = async (arr, l, r) => {
    if (breakRef.current) return;
    if (l < r) {
      const m = Math.floor((l + r) / 2);
      await mergeSortHelper(arr, l, m);
      await mergeSortHelper(arr, m + 1, r);
      await merge(arr, l, m, r);
    }
  };

  await mergeSortHelper(arr, 0, arr.length - 1);
  setComparingIndices([]);
};
