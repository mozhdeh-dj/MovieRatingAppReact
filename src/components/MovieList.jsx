import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies, onRatingChange }) => {
    return (
        <div className="movie-list">
            {movies.map(movie => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                    onRatingChange={onRatingChange}
                />
            ))}
        </div>
    );
};

export default MovieList;