import '../css/Favorites.css'
import { useMovieContext } from '../context/MovieContext'
import MovieCard from '../coponents/MovieCard'
export default function Favorite() {
    const { favorites } = useMovieContext();
    if (favorites) {
        return (
            <div className='movies-grid'>
                {favorites.map((movie) => (
                    <MovieCard movie={movie} key={movie.id} />
                ))}
            </div>
        )
    }
    return (
        <div className="favorites-empty">
            <h3>No Favorite Movies Yet</h3>
            <p>Start adding movie to your favorites and they will appear here ! </p>
        </div>
    )
}