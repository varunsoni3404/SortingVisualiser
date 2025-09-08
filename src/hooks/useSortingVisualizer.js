import { useState, useEffect, useRef } from 'react';
import { ArrayUtils } from '../utils/ArrayUtils';

export const useSortingVisualizer = () => {
  const [array, setArray] = useState([]);
  const [sorting, setSorting] = useState(false);
  const [paused, setPaused] = useState(false);
  const [arraySize, setArraySize] = useState(50);
  const [speed, setSpeed] = useState(50);
  const [comparingIndices, setComparingIndices] = useState([]);

  const pauseRef = useRef(false);
  const breakRef = useRef(false);

  useEffect(() => {
    pauseRef.current = paused;
  }, [paused]);

  const generateArray = () => {
    const newArray = ArrayUtils.generateRandomArray(arraySize);
    setArray(newArray);
    setComparingIndices([]);
  };

  useEffect(() => {
    generateArray();
  }, [arraySize]);

  const delay = async () => {
    await new Promise(resolve => setTimeout(resolve, 100 - speed));
  };

  const togglePause = () => {
    setPaused(!paused);
  };

  const stopSort = () => {
    breakRef.current = true;
    setSorting(false);
    setPaused(false);
    setComparingIndices([]);
  };

  return {
    array,
    setArray,
    sorting,
    setSorting,
    paused,
    arraySize,
    setArraySize,
    speed,
    setSpeed,
    comparingIndices,
    setComparingIndices,
    pauseRef,
    breakRef,
    generateArray,
    delay,
    togglePause,
    stopSort
  };
};
