import React, { useCallback } from 'react';
import { SortOption } from '../types';
import { Search, SlidersHorizontal } from 'lucide-react';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (option: SortOption) => void;
  onSearchSubmit: () => void;
  isLoading: boolean;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onSearchSubmit,
  isLoading
}) => {
  
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading) {
      onSearchSubmit();
    }
  }, [onSearchSubmit, isLoading]);

  return (
    <div className="w-full max-w-4xl mx-auto mb-8 space-y-4 sm:space-y-0 sm:flex sm:items-center sm:gap-4">
      
      {/* Search Input */}
      <div className="relative flex-1 group">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="w-5 h-5 text-zinc-400 group-focus-within:text-reddit transition-colors" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Explore communities (e.g., 'Web Development', 'Crypto', 'Gardening')..."
          className="block w-full p-4 pl-10 text-sm text-white border border-zinc-700 rounded-xl bg-zinc-800/50 focus:ring-2 focus:ring-reddit focus:border-transparent placeholder-zinc-500 outline-none transition-all shadow-lg backdrop-blur-sm"
        />
        <div className="absolute inset-y-0 right-0 flex items-center pr-2">
          <button
            onClick={onSearchSubmit}
            disabled={isLoading || !searchQuery.trim()}
            className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              isLoading || !searchQuery.trim()
                ? 'bg-zinc-700 text-zinc-500 cursor-not-allowed'
                : 'bg-white text-black hover:bg-gray-200'
            }`}
          >
            {isLoading ? 'Scanning...' : 'Search'}
          </button>
        </div>
      </div>

      {/* Sort Dropdown */}
      <div className="relative min-w-[200px]">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <SlidersHorizontal className="w-4 h-4 text-zinc-400" />
        </div>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          disabled={isLoading}
          className="block w-full p-4 pl-10 text-sm text-white border border-zinc-700 rounded-xl bg-zinc-800/50 focus:ring-2 focus:ring-reddit focus:border-transparent outline-none appearance-none cursor-pointer hover:bg-zinc-800 transition-all shadow-lg backdrop-blur-sm"
        >
          {Object.values(SortOption).map((option) => (
            <option key={option} value={option} className="bg-zinc-800 text-white">
              Sort by: {option}
            </option>
          ))}
        </select>
        {/* Custom Arrow */}
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
};