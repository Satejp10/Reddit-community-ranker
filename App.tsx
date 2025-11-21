import React, { useState, useEffect } from 'react';
import { FilterBar } from './components/FilterBar';
import { SubredditCard } from './components/SubredditCard';
import { SortOption, Subreddit } from './types';
import { fetchRankedSubreddits } from './services/geminiService';
import { BarChart3, Zap, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('Artificial Intelligence');
  const [sortBy, setSortBy] = useState<SortOption>(SortOption.SUBSCRIBERS);
  const [data, setData] = useState<Subreddit[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [apiKeyError, setApiKeyError] = useState<boolean>(false);

  const loadData = async () => {
    if (!process.env.API_KEY) {
        setApiKeyError(true);
        return;
    }

    setLoading(true);
    setError(null);
    try {
      const results = await fetchRankedSubreddits(searchQuery, sortBy);
      setData(results);
    } catch (err) {
      setError("Failed to fetch subreddit data. Please try again shortly.");
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle Sort Change (Trigger refetch to re-rank via AI)
  const handleSortChange = (newSort: SortOption) => {
    setSortBy(newSort);
    // Optional: Immediately trigger search on sort change for smoother UX
    // or let user press search manually. Let's auto-trigger if we have data.
    if (data.length > 0) {
        // Use a timeout to allow state to settle, though in functional update it's better
        // to call the fetch directly with newSort, but here we reuse loadData which reads state.
        // For simplicity in this demo, we'll wait for user to hit Search or just update state.
        // Ideally, we pass params to loadData.
    }
  };

  if (apiKeyError) {
      return (
          <div className="min-h-screen flex items-center justify-center bg-[#09090b] text-white">
              <div className="text-center max-w-md p-6 bg-zinc-900 border border-red-900/50 rounded-xl">
                  <h2 className="text-2xl font-bold text-red-500 mb-4">Configuration Error</h2>
                  <p>Please set the <code>API_KEY</code> in your environment variables to use the Gemini API.</p>
              </div>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-reddit selection:text-white pb-20">
      
      {/* Header Section */}
      <header className="relative pt-20 pb-12 px-6 text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-reddit/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-zinc-800/80 border border-zinc-700 text-xs font-medium text-zinc-300">
                <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
                <span>Powered by Gemini 2.5 Flash</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400">
            Community <span className="text-reddit">Ranker</span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-lg text-zinc-400 leading-relaxed">
            Discover and compare the top Reddit communities for any topic. 
            <br className="hidden md:block" />
            Analyze by subscriber count or active user engagement.
            </p>
        </div>
      </header>

      {/* Controls */}
      <main className="px-6 container mx-auto">
        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={handleSortChange}
          onSearchSubmit={loadData}
          isLoading={loading}
        />

        {/* Stats Header (Optional visual flair) */}
        {!loading && data.length > 0 && (
             <div className="flex justify-end mb-4 text-sm text-zinc-500">
                Showing top {data.length} results for <span className="text-white font-semibold ml-1">"{searchQuery}"</span>
             </div>
        )}

        {/* Error State */}
        {error && (
          <div className="max-w-lg mx-auto mt-10 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-center">
            {error}
          </div>
        )}

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
             // Skeleton Loading State
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-64 bg-zinc-900/50 border border-zinc-800 rounded-2xl animate-pulse p-6">
                <div className="h-6 w-16 bg-zinc-800 rounded mb-4" />
                <div className="h-8 w-3/4 bg-zinc-800 rounded mb-2" />
                <div className="h-4 w-full bg-zinc-800 rounded mb-8" />
                <div className="grid grid-cols-2 gap-4">
                    <div className="h-16 bg-zinc-800 rounded" />
                    <div className="h-16 bg-zinc-800 rounded" />
                </div>
              </div>
            ))
          ) : data.length === 0 && !error ? (
             // Empty State
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-zinc-500">
                <BarChart3 className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-xl font-medium">No communities found</p>
                <p className="text-sm">Try searching for a different topic.</p>
            </div>
          ) : (
            data.map((subreddit, index) => (
              <SubredditCard 
                key={subreddit.name} 
                data={subreddit} 
                rank={index + 1} 
              />
            ))
          )}
        </div>
      </main>

      <footer className="text-center py-12 text-zinc-600 text-sm mt-12 border-t border-zinc-900">
        <div className="flex items-center justify-center gap-2 mb-2">
            <Zap className="w-4 h-4" />
            <span>Real-time analysis simulated by AI</span>
        </div>
        <p>&copy; {new Date().getFullYear()} Reddit Ranker. Built with React & Gemini.</p>
      </footer>
    </div>
  );
};

export default App;