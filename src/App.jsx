import React, { useState, useEffect } from 'react';
import MovieList from './components/MovieList';
import './App.css';

function App() {
  const [allMovies, setAllMovies] = useState([])
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('');

  const itemsPerPage = 6;

  useEffect(() => {
    setLoading(true);

    fetch('http://moviesapi.ir/api/v1/movies?page=1&per_page=100')
      .then(res => res.json())
      .then(data => {
        const moviesArray = data.data || data.movies || data || [];

        const formattedMovies = moviesArray.map((movie, index) => ({
          id: movie.id || index,
          title: movie.title || movie.name || 'Unknown',
          year: movie.year || 'N/A',
          poster: movie.poster || 'https://via.placeholder.com/200x300?text=🎬',
          imdb_rating: movie.imdb_rating || movie.rating || '0',
          userRating: 0
        }));

        setAllMovies(formattedMovies);
        setLoading(false);
      })
      .catch(err => {
        console.log('خطا:', err);
        setError('مشکل در اتصال به سرور');
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let filtered = [...allMovies];

    if (searchQuery.trim()) {
      filtered = filtered.filter(movie =>
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredMovies(filtered);
    setCurrentPage(1);
  }, [allMovies, searchQuery]);

  const getCurrentPageMovies = () => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredMovies.slice(startIndex, startIndex + itemsPerPage);
  };

  const totalPages = Math.ceil(filteredMovies.length / itemsPerPage);

  const handleRatingChange = (movieId, newRating) => {
    const updatedMovies = allMovies.map(movie =>
      movie.id === movieId ? { ...movie, userRating: newRating } : movie
    );
    setAllMovies(updatedMovies);


    const ratings = JSON.parse(localStorage.getItem('movieRatings') || '{}');
    ratings[movieId] = newRating;
    localStorage.setItem('movieRatings', JSON.stringify(ratings));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(e.target.search.value.trim());
  };

  const resetSearch = () => {
    setSearchQuery('');
    document.querySelector('input[name="search"]').value = '';
  };

  useEffect(() => {
    const savedRatings = JSON.parse(localStorage.getItem('movieRatings') || '{}');
    setAllMovies(prev => prev.map(movie => ({
      ...movie,
      userRating: savedRatings[movie.id] || 0
    })));
  }, [allMovies.length === 0]);

  const currentMovies = getCurrentPageMovies();

  return (
    <div className="app">
      <h1> Movie Rating App</h1>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSearch} className="search-form">
        <input
          dir='rtl'
          type="text"
          name="search"
          placeholder="جستجوی فیلم..."
          className="search-input"
        />
        <button type="submit" className="search-btn"> جستجو</button>
        {searchQuery && (
          <button type="button" onClick={resetSearch} className="clear-btn">
            نمایش همه
          </button>
        )}
      </form>

      {allMovies.length > 0 && (
        <div className="results-info">
          📊 {searchQuery ? `${filteredMovies.length} نتیجه` : `${allMovies.length} فیلم`}
          {totalPages > 1 && ` - صفحه ${currentPage} از ${totalPages}`}
        </div>
      )}

      {loading ? (
        <div className="loading"> در حال بارگذاری...</div>
      ) : (
        <>
          <MovieList movies={currentMovies} onRatingChange={handleRatingChange} />

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setCurrentPage(p => p - 1)}
                disabled={currentPage === 1}
              >
                قبلی
              </button>

              {[...Array(Math.min(totalPages, 5))].map((_, idx) => {
                let pageNum;
                if (totalPages <= 5) pageNum = idx + 1;
                else if (currentPage <= 3) pageNum = idx + 1;
                else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + idx;
                else pageNum = currentPage - 2 + idx;

                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={currentPage === pageNum ? 'active' : ''}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                onClick={() => setCurrentPage(p => p + 1)}
                disabled={currentPage === totalPages}
              >
                بعدی
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;