import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState('');
  const [recentSearches, setRecentSearches] = useState([]);
  const [showRecent, setShowRecent] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('recentSearches');
    if (stored) {
      setRecentSearches(JSON.parse(stored));
    }
  }, []);

  const saveToRecent = (searchTerm) => {
    const updated = [searchTerm, ...recentSearches.filter(s => s !== searchTerm)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  const removeRecent = (term) => {
    const updated = recentSearches.filter(s => s !== term);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  const clearAllRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      saveToRecent(city.trim());
      setCity('');
      setShowRecent(false);
    }
  };

  const handleRecentClick = (term) => {
    setCity(term);
    onSearch(term);
    setShowRecent(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md sm:max-w-lg relative z-20"
    >
      <motion.form
        onSubmit={handleSubmit}
        className="relative"
      >
        <div className="relative">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onFocus={() => setShowRecent(true)}
            onBlur={() => setTimeout(() => setShowRecent(false), 200)}
            placeholder="Search city..."
            className="w-full rounded-full bg-transparent backdrop-blur-3xl text-theme-dynamic-text placeholder-theme-dynamic-secondary-text focus:outline-none focus:ring-2 focus:ring-theme-dynamic-accent/50 text-base sm:text-lg font-medium shadow-xl border border-white/20 py-3 sm:py-4 px-6 sm:px-8"
          />
          <button
            type="submit"
            className="absolute inset-y-0 right-0 text-theme-dynamic-text pr-[30px] font-semibold rounded-full hover:bg-theme-dynamic-accent/20 transition-all duration-300"
          >
            🔍
          </button>
        </div>
      </motion.form>

      <AnimatePresence>
        {showRecent && recentSearches.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full w-full backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden z-50"
          >
            <div className="max-h-48 overflow-y-auto">
              {recentSearches.map((term, index) => (
                <motion.div
                  key={term}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group px-4 py-2"
                  onClick={() => handleRecentClick(term)}
                >
                  <span className="text-theme-dynamic-text font-medium text-base">{term}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeRecent(term);
                    }}
                    className="text-theme-dynamic-secondary-text p-[10px] justify-center hover:text-theme-dynamic-text transition-colors opacity-0 group-hover:opacity-100"
                  >
                    ✕
                  </button>
                </motion.div>
              ))}
            </div>
            <div className="border-t border-white/10 p-3">
              <button
                onClick={clearAllRecent}
                className="w-full text-center text-theme-dynamic-secondary-text hover:text-theme-dynamic-text font-medium transition-colors"
              >
                Clear History
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default SearchBar;
