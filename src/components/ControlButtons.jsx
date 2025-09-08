import React from 'react';

export const ControlButtons = ({
  sorting,
  paused,
  onGenerateArray,
  onTogglePause,
  onStartSort,
  onStopSort
}) => {
  const algorithms = [
    { name: 'Bubble Sort', key: 'bubble', color: 'bg-green-500 hover:bg-green-600' },
    { name: 'Selection Sort', key: 'selection', color: 'bg-purple-500 hover:bg-purple-600' },
    { name: 'Insertion Sort', key: 'insertion', color: 'bg-red-500 hover:bg-red-600' },
    { name: 'Merge Sort', key: 'merge', color: 'bg-yellow-500 hover:bg-yellow-600' },
    { name: 'Quick Sort', key: 'quick', color: 'bg-pink-500 hover:bg-pink-600' },
    { name: 'Heap Sort', key: 'heap', color: 'bg-indigo-500 hover:bg-indigo-600' }
  ];

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50 hover:bg-blue-600"
        onClick={onGenerateArray}
        disabled={sorting}
      >
        Generate New Array
      </button>

      {sorting && (
        <>
          <button
            className={`text-white px-4 py-2 rounded ${paused
                ? 'bg-green-500 hover:bg-green-600'
                : 'bg-orange-500 hover:bg-orange-600'
              }`}
            onClick={onTogglePause}
          >
            {paused ? 'Resume' : 'Pause'}
          </button>
          
          <button
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            onClick={onStopSort}
          >
            Stop
          </button>
        </>
      )}

      {algorithms.map(algo => (
        <button
          key={algo.key}
          className={`text-white px-4 py-2 rounded disabled:opacity-50 ${algo.color}`}
          onClick={() => onStartSort(algo.key)}
          disabled={sorting}
        >
          {algo.name}
        </button>
      ))}
    </div>
  );
};
