import React from 'react';
import { SortingAlgorithms } from '../algorithms/SortingAlgorithms';
import { ArrayUtils } from '../utils/ArrayUtils';
import { useSortingVisualizer } from '../hooks/useSortingVisualizer';
import { ControlButtons } from './ControlButtons';
import { ColorLegend } from './ColorLegend';
import { ControlPanel } from './ControlPanel';

const SortingVisualizer = () => {
  const {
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
  } = useSortingVisualizer();

  const startSort = async (algorithm) => {
    setSorting(true);
    breakRef.current = false;
    setComparingIndices([]);

    try {
      switch (algorithm) {
        case 'bubble':
          await SortingAlgorithms.bubbleSort(array, setArray, delay, pauseRef, breakRef, setComparingIndices);
          break;
        case 'selection':
          await SortingAlgorithms.selectionSort(array, setArray, delay, pauseRef, breakRef, setComparingIndices);
          break;
        case 'insertion':
          await SortingAlgorithms.insertionSort(array, setArray, delay, pauseRef, breakRef, setComparingIndices);
          break;
        case 'merge':
          await SortingAlgorithms.mergeSort(array, setArray, delay, pauseRef, breakRef, setComparingIndices);
          break;
        case 'quick':
          await SortingAlgorithms.quickSort(array, setArray, delay, pauseRef, breakRef, setComparingIndices);
          break;
        case 'heap':
          await SortingAlgorithms.heapSort(array, setArray, delay, pauseRef, breakRef, setComparingIndices);
          break;
      }
    } catch (error) {
      console.error('Sorting error:', error);
    }

    setSorting(false);
    setComparingIndices([]);
  };

  return (
    <div className="container mx-auto p-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-center mb-4">Sorting Visualizer</h1>

        <ControlButtons
          sorting={sorting}
          paused={paused}
          onGenerateArray={generateArray}
          onTogglePause={togglePause}
          onStartSort={startSort}
          onStopSort={stopSort}
        />

        <ControlPanel
          arraySize={arraySize}
          setArraySize={setArraySize}
          speed={speed}
          setSpeed={setSpeed}
          sorting={sorting}
        />

        <ColorLegend />
      </div>

      <div className="flex items-end justify-center gap-1 h-[450px]">
        {array.map((value, idx) => (
          <div
            key={idx}
            className={`w-2 ${ArrayUtils.getBarColor(idx, comparingIndices)} transition-colors duration-200`}
            style={{ height: `${value}px` }}
          ></div>
        ))}
      </div>

      {sorting && (
        <div className="text-center mt-4">
          <p className="text-lg">
            {paused ? '⏸️ Sorting Paused' : '🔄 Sorting in Progress...'}
          </p>
        </div>
      )}
    </div>
  );
};

export default SortingVisualizer;
