import React from 'react';

export const ControlPanel = ({ 
  arraySize, 
  setArraySize, 
  speed, 
  setSpeed, 
  sorting 
}) => {
  return (
    <div className="flex justify-center gap-8 mb-4">
      <div>
        <label className="block mb-2">Array Size:</label>
        <input
          type="range"
          min="10"
          max="100"
          value={arraySize}
          onChange={(e) => setArraySize(parseInt(e.target.value))}
          disabled={sorting}
          className="w-48"
        />
        <span className="ml-2">{arraySize}</span>
      </div>
      <div>
        <label className="block mb-2">Speed:</label>
        <input
          type="range"
          min="0"
          max="95"
          value={speed}
          onChange={(e) => setSpeed(parseInt(e.target.value))}
          disabled={sorting}
          className="w-48"
        />
        <span className="ml-2">{speed}</span>
      </div>
    </div>
  );
};
