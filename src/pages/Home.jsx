import MovieCard from "../coponents/MovieCard"
import '../css/Home.css'
import { useEffect, useState } from "react"
import {getPopularMovies,searchMovies} from "../services/api"
export default function () {
    const [searchQuery, setsearchQuery] = useState("")
    const [movies, setmovies] = useState([]);
    const [error, setErrror] = useState(null)
    const [loading,setloading]=useState(true)
    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setmovies(popularMovies)
            }
            catch (err) { 
                console.log(err)
                setErrror("Failed to load movies...")
            }
            finally {
                setloading(false)
            }
        }
        loadPopularMovies()
    },[])
const handelSearch = async (event) => {
    event.preventDefault();
    if (!searchQuery.trim()) return;
    try {
        const searchResults = await searchMovies(searchQuery); 
        setmovies(searchResults)
        setErrror(null)
    } catch (error) {
        console.error(error);
    } finally {
        // code here
    }
};

    return (
        <div className="home">
            <form onSubmit={handelSearch} className="Search-form">
                <input className="search-input" value={searchQuery} type="text" placeholder="Search for movies..."
                    onChange={(p) =>setsearchQuery(p.target.value)} />
                <button type="submit" className="search-button">search</button>
            </form>
            <div className="movies-grid">
                {
                movies.map(
                (movie) =>
                movie.title.toLowerCase().startsWith(searchQuery) &&(
                <MovieCard movie={movie} key={movie.id} />)
                )
                }
            </div>
        </div>
    )
}