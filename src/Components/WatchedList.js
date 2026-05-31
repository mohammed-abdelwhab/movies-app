export function WatchedList({ watched, removeMovie }) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedMovie
          movie={movie}
          key={movie.imdbID}
          removeMovie={removeMovie}
        />
      ))}
    </ul>
  );
}
function WatchedMovie({ movie, removeMovie }) {
  return (
    <li>
      <img src={movie.Poster} alt={`${movie.Title} poster`} />

      <h3>{movie.Title}</h3>

      <div>
        <p>
          <span>⭐️</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          {isNaN(movie.runtime) ? (
            <span>not found</span>
          ) : (
            <span>{movie.runtime} min</span>
          )}
        </p>
        <button
          className="btn-delete"
          onClick={() => removeMovie(movie.imdbID)}
        >
          X
        </button>
      </div>
    </li>
  );
}
