import { useMovieContext } from "../context/movieContext"
import MovieCard from "../components/movie_card"

function Favorite(){
    const {favorites} = useMovieContext()

    if (favorites){
        return(
            <div className="favorites">
                <h2> Your Favorites</h2>
                <div className="movie-grid">
                    {favorites.map((movie)=> (
                        <MovieCard movie={movie} key={movie.id}/>
                    )
                    )}
                </div>
            </div>
        );
    }



    return (
        <div>
            <h2>No favorite movies yet</h2>
            <p> If you start adding favorite movive it will be appear here</p>
        </div>
    );
}
export default Favorite