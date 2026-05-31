import { useState, useEffect } from "react";
import { useKeyboard } from "../Hooks/useKeyboard";
import { Key } from "./App";
import StarRating from "./StarRatingComp";
import { Loader } from "./Welcome";

export function SelectedMovieDetails({
  selectedID,
  closeMovie,
  setWatched,
  watched,
}) {
  const [movieDetails, SelectedMovieDetails] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  // We will set the value of the rating inside the starRating Component "re-usable component" as i need access to the state value inside that component
  const [userRating, setUserRating] = useState(0);
  // Destructuring the movieDetails object
  const {
    Title,
    Year,
    Poster,
    Director,
    Actors,
    Genre,
    Released,
    imdbID,
    Runtime: runtime,
    imdbRating,
    Plot,
  } = movieDetails;

  // Checking if the movie is already added for conditional Rendering:
  const isAdded = watched.some((movie) => movie.imdbID === selectedID);
  const AddedRating = watched.find(
    (movie) => movie.imdbID === selectedID,
  )?.userRating;

  // Handling Adding movie to watched list
  function handleAddMovie() {
    // Making the wanted "watched movie objec":
    const watchedMovie = {
      imdbID,
      Title,
      Year,
      Poster,
      runtime: Number(runtime.slice().split(" ").at(0)),
      imdbRating: Number(imdbRating),
      userRating: Number(userRating),
    };
    setWatched((movies) => [...movies, watchedMovie]);
    closeMovie();
  }
  //TODO 1-Fetching Movie details from the selected movie's ID
  useEffect(
    function () {
      async function loadMovieDetails() {
        setIsLoading(true);
        try {
          const response = await fetch(
            `http://www.omdbapi.com/?apikey=${Key}&i=${selectedID}`,
          );
          if (!response.ok) {
            throw new Error("Error");
          }
          const data = await response.json();
          // console.log(data);
          SelectedMovieDetails(data);
          setIsLoading(false);
        } catch (err) {
          console.error(err.message);
        }
      }
      loadMovieDetails();
    },
    [selectedID],
  );

  //! 2- Changing the app title to the name of the selected movie & using Clean-up function
  useEffect(
    function () {
      if (!Title) return; //guard for not seeing undefined before the movie loads
      document.title = `${Title}`;
      // cleaning up: [returning to the original title after unMount]
      return function () {
        document.title = "Movies App";
        //Closure:
        // console.log(`Previous title before cleaning : ${Title}`);
      };
    },
    [Title],
  );

  //TODO: 3-Extra feature: when the user globally clicks on Esc key, the component cloes like clicking on the back button
  // Attach event listener to the dom = dealing with external world = useEffect
  //--> //**NEW: Implemented this logic with a custom hook:  */
  useKeyboard("escape", closeMovie);

  return (
    <div className="details">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <header>
            <img src={Poster} alt={Title} />
            <button className="btn-back" onClick={closeMovie}>
              &larr;
            </button>
            <div className="details-overview">
              <h2>{Title}</h2>
              <p>
                {Released} - {runtime}
              </p>
              <p>{Genre}</p>
              <p>⭐ {imdbRating} IMDb rating</p>
            </div>
          </header>
          <section>
            <div className="rating">
              {isAdded ? (
                <p>Already in List, Rated: ⭐ {AddedRating}</p>
              ) : (
                <>
                  <StarRating
                    size={18}
                    maxRating={10}
                    onSetRating={setUserRating}
                  />
                  {userRating > 0 && (
                    <button className="btn-add" onClick={handleAddMovie}>
                      + Add To List
                    </button>
                  )}
                </>
              )}
            </div>
            <p>{Plot}</p>
            <p>
              <span>Actors:</span> <em>{Actors}</em>
            </p>
            <p>
              <span>Directed by:</span> <em>{Director}</em>
            </p>
          </section>
        </>
      )}
    </div>
  );
}
