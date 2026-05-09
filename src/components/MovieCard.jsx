import React, { useState } from 'react';

const MovieCard = ({ movie, onRatingChange }) => {
    const [userRating, setUserRating] = useState(movie.userRating || 0);

    const imdbRating = movie.imdb_rating ? parseFloat(movie.imdb_rating) : null;

    const averageRating = userRating > 0 && imdbRating
        ? ((userRating + imdbRating) / 2).toFixed(1)
        : imdbRating ? imdbRating.toFixed(1) : '—';

    const handleRating = (rating) => {
        setUserRating(rating);
        onRatingChange(movie.id, rating);
    };

    const handleImageError = (e) => {
        e.target.src = 'https://via.placeholder.com/200x300?text=🎬+No+Poster';
    };

    return (
        <div className="movie-card">
            {movie.poster ? (
                <img
                    src={movie.poster}
                    alt={movie.title}
                    className="movie-poster"
                    onError={handleImageError}
                />
            ) : (
                <div className="movie-poster placeholder"> بدون پوستر</div>
            )}

            <div className="movie-info">
                <h3 title={movie.title}>
                    {movie.title.length > 25 ? movie.title.slice(0, 22) + '...' : movie.title}
                </h3>
                <p className="movie-year">📅 {movie.year || 'سال نامشخص'}</p>

                <div className="rating-section">
                    <span className="rating-label">⭐ IMDB:</span>
                    <span className="imdb-rating">
                        {imdbRating ? `${imdbRating}/10` : 'بدون امتیاز'}
                    </span>
                </div>

                <div className="rating-section">
                    <span className="rating-label">⭐ امتیاز شما:</span>
                    <div className="stars">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(star => (
                            <span
                                key={star}
                                className={`star ${userRating >= star ? 'active' : ''}`}
                                onClick={() => handleRating(star)}
                                title={`${star} از 10`}
                                style={{ cursor: 'pointer' }}
                            >
                                ★
                            </span>
                        ))}
                    </div>
                    {userRating > 0 && <span className="user-rating-value">({userRating})</span>}
                </div>

                <div className="rating-section average">
                    <span className="rating-label"> میانگین (IMDB + شما):</span>
                    <span className="average-rating">
                        {averageRating === '—' ? '—' : `${averageRating}/10`}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default MovieCard;