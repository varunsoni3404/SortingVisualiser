import React from 'react';

export const ColorLegend = () => {
  const legendItems = [
    { color: 'bg-blue-500', label: 'Default' },
    { color: 'bg-red-500', label: 'Comparing' },
    { color: 'bg-yellow-500', label: 'Comparing (2nd)' },
    { color: 'bg-green-500', label: 'Current Position' },
    { color: 'bg-orange-500', label: 'Minimum' }
  ];

  return (
    <div className="flex justify-center gap-4 mb-4 text-sm">
      {legendItems.map(item => (
        <div key={item.label} className="flex items-center gap-2">
          <div className={`w-4 h-4 ${item.color}`}></div>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
};
