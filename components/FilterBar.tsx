'use client';

import { FilterType } from '@/types/todo';

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 bg-gray-50">
      <div className="flex gap-1">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === f.value
                ? 'bg-white text-blue-600 shadow-sm border border-gray-200'
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {f.label}
            {f.value === 'active' && activeCount > 0 && (
              <span className="ml-1.5 bg-blue-100 text-blue-600 rounded-full px-1.5 py-0.5 text-xs">
                {activeCount}
              </span>
            )}
            {f.value === 'completed' && completedCount > 0 && (
              <span className="ml-1.5 bg-green-100 text-green-600 rounded-full px-1.5 py-0.5 text-xs">
                {completedCount}
              </span>
            )}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors"
        >
          Clear completed
        </button>
      )}
    </div>
  );
}
