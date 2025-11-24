import axios from "axios";
import { useEffect, useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useParams, Link } from "react-router-dom";
import Loader from "../Loader/Loader";
import { useLoading } from "../../../Context/LoadingContext";

export default function DetailsMovie() {
  const { id } = useParams();
  const [detailsMovies, setDetailsMovies] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
const { loading, showLoading, hideLoading } = useLoading();

  async function getDetailsMovie() {
    try {
          showLoading();

      const { data } = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}?api_key=15e305d8de3a131694d45f2e45d869b7`
      );
      setDetailsMovies(data);
    } catch (error) {
      console.log(error);
    }finally {
    hideLoading();
  }
  }

  async function getRecommendations() {
    try {
                showLoading();

      const { data } = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}/recommendations?api_key=15e305d8de3a131694d45f2e45d869b7`
      );
      setRecommendations(data.results);
    } catch (error) {
      console.log(error);
    }finally {
    hideLoading();
  }
  }

  useEffect(() => {
    getDetailsMovie();
    getRecommendations();
  }, [id]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
    setWatchlist(saved);
  }, []);

  const toggleWatchlist = (movie) => {
    let saved = JSON.parse(localStorage.getItem("watchlist")) || [];
    const exists = saved.some((item) => item.id === movie.id);
    let updated;
    if (exists) {
      updated = saved.filter((item) => item.id !== movie.id);
    } else {
      updated = [...saved, movie];
    }
    setWatchlist(updated);
    localStorage.setItem("watchlist", JSON.stringify(updated));
  };


  return (
    
    <>
                  {loading && <Loader />}
    {detailsMovies && (

    <div className="max-w-6xl mx-auto p-6 flex flex-col md:flex-row gap-10 mt-20">

  {/* Poster */}
  <div className="w-full md:w-1/3">
    <img
      src={`https://image.tmdb.org/t/p/w500${detailsMovies.poster_path}`}
      alt={detailsMovies.title}
      className="w-full rounded-2xl shadow-lg object-cover"
    />
  </div>

  {/* Details */}
  <div className="w-full md:w-2/3 relative">

 <div className="flex items-center justify-between">
  <h1 className="text-4xl font-bold">{detailsMovies.title}</h1>
  <span
    onClick={(e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleWatchlist(detailsMovies);
    }}
    className={`text-[30px] transition-colors cursor-pointer text-yellow-400`}
  >
    {watchlist.some((m) => m.id === detailsMovies.id) ? <FaHeart /> : <FaRegHeart />}
  </span>
</div>


    <p className="text-gray-500 mt-1">{detailsMovies.release_date}</p>

    {/* Rating */}
    <div className="flex items-center gap-2 mt-4">
      <div className="flex text-yellow-400 text-xl">★★★★☆</div>
      <span className="text-gray-700 font-medium">{detailsMovies.vote_count}</span>
    </div>

    {/* Overview */}
    <p className="mt-6 text-gray-700 leading-relaxed">{detailsMovies.overview}</p>

    {/* Genres */}
    <div className="flex flex-wrap gap-3 mt-6">
      {detailsMovies.genres.map((g) => (
        <span key={g.id} className="px-4 py-1 bg-yellow-300 rounded-full font-medium">
          {g.name}
        </span>
      ))}
    </div>

    {/* Extra Info */}
    <div className="flex flex-col md:flex-row gap-6 md:gap-12 mt-8 text-gray-800">
      <p>
        <span className="font-semibold">Duration:</span> {detailsMovies.runtime} Min.
      </p>
      <p>
        <span className="font-semibold">Languages:</span> {detailsMovies.spoken_languages.map(l => l.name).join(", ")}
      </p>
    </div>

    {/* Production Logo */}
    <div className="flex flex-wrap gap-2 mt-5">
      {detailsMovies.production_companies.map((company) => (
        company.logo_path && (
          <img
            key={company.id}
            src={`https://image.tmdb.org/t/p/w200${company.logo_path}`}
            alt={company.name}
            className="w-40 h-auto object-contain mb-5"
          />
        )
      ))}
    </div>

    {/* Website Button */}
    {detailsMovies.homepage && (
      <a
        href={detailsMovies.homepage}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 border border-yellow-400 px-5 py-2 rounded-full  gap-2 hover:bg-yellow-400 hover:text-white w-full "
      >
        Website
      </a>
    )}

  </div>
</div>
    )}

{/* Recommendations */}
{recommendations.length > 0 && (
  <div className="mt-5">
    <h2 className="text-2xl font-bold mb-6 ml-10">Recommendations:</h2>
    <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-6 w-[96%] md:w-[95%] mx-auto">
      {recommendations.map((movie) => {
        const isInWatchlist = watchlist.some((m) => m.id === movie.id);
        return (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="relative rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full h-[500px] object-cover"
            />

            {/* Vote Badge */}
            <span
              className={`absolute top-3 left-3 w-10 h-10 flex items-center justify-center rounded-full p-5 text-white text-sm font-semibold border-4
                ${movie.vote_average >= 7.5 ? "border-green-500" 
                  : movie.vote_average >= 5 ? "border-yellow-400" 
                  : "border-red-500"} bg-black/70`}
            >
              {Math.round(movie.vote_average * 10)}%
            </span>

            {/* Movie Info */}
            <div className="p-4 bg-white flex flex-col h-[120px]">
              <h2 className="text-lg font-bold text-black truncate mb-1">{movie.title}</h2>
              <div className="flex items-center justify-between mt-2">
                <p className="text-gray-800 text-sm">
                  {movie.release_date
                    ? new Date(movie.release_date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "2-digit",
                        year: "numeric",
                      })
                    : "N/A"}
                </p>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleWatchlist(movie);
                  }}
                  className={`text-[22px] transition-colors cursor-pointer
                    ${isInWatchlist ? "text-red-600" : "text-gray-800 hover:text-red-500"}`}
                >
                  {isInWatchlist ? <FaHeart /> : <FaRegHeart />}
                </button>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  </div>
)}

    </>
  );
}

