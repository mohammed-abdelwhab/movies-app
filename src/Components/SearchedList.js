export function SearchedList({ moviesArr, onSelect }) {
  return (
    <ul className="list list-movies">
      {moviesArr?.map((movie) => (
        <MovieSearched movie={movie} onSelect={onSelect} key={movie.imdbID} />
      ))}
    </ul>
  );
}
function MovieSearched({ movie, onSelect }) {
  return (
    <li onClick={() => onSelect(movie.imdbID)}>
      <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>🗓️</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
}
