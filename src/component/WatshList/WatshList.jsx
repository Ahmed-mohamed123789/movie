import React, { useEffect, useState } from "react";
import { FaStar, FaRegStar, FaHeart } from "react-icons/fa";
import EmptyWatchlist from "../EmptyWatchlist/EmptyWatchlist";
import { Link } from "react-router-dom";

export default function WatchList() {
  const [list, setList] = useState([]);

  function removeFromWatchlist(id) {
    const update = list.filter((movie) => movie.id !== id);
    setList(update);
    localStorage.setItem("watchlist", JSON.stringify(update));
  }

  useEffect(() => {
    setList(JSON.parse(localStorage.getItem("watchlist")) || []);
  }, []);

  const getStars = (vote) => {
    const fullStars = Math.floor(vote / 2);
    const emptyStars = 5 - fullStars;
    return { fullStars, emptyStars };
  };

  return (
    <div className="w-[90%] mx-auto mt-20">
      <h1 className="text-2xl font-bold mb-6">Watch list</h1>
      {list.length === 0 ? (
        <EmptyWatchlist />
      ) : (
        <div className="grid lg:grid-cols-2 md:grid-cols-1 gap-8">
          {list.map((movie) => {
            const { fullStars, emptyStars } = getStars(movie.vote_average || 0);

            return (
              <div
                key={movie.id}
                className="bg-white shadow-md rounded-lg p-5 flex gap-5 items-start"
              >
                <div className="flex flex-col gap-5 md:flex-row">
                  <Link to={`/movie/${movie.id}`}>
                    <img
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      className="w-[194px] h-[289px] object-cover rounded-md mx-auto md:mx-0"
                    />
                  </Link>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-3">
                      <h2 className="text-3xl font-medium">{movie.title}</h2>
                      <FaHeart className="text-yellow-400 text-[22px] cursor-pointer" />
                    </div>

                    <p className="text-gray-400 text-sm mt-1">{movie.release_date}</p>

                    <div className="flex items-center gap-3 mt-3 text-black">
                      <div className="flex">
                        {Array(fullStars)
                          .fill(0)
                          .map((_, i) => (
                            <FaStar key={i} className="text-yellow-400" />
                          ))}
                        {Array(emptyStars)
                          .fill(0)
                          .map((_, i) => (
                            <FaRegStar key={i} className="text-yellow-400" />
                          ))}
                      </div>
                      <span className="ml-2 text-sm">{movie.vote_count}</span>
                    </div>

                    <p className="text-black text-[17px] mt-2">{movie.overview}</p>

                    <button
                      onClick={() => removeFromWatchlist(movie.id)}
                      className="bg-yellow-400 p-2 rounded-xl mt-3 cursor-pointer"
                    >
                      امسحنى ياعرص وقوم ذاكر
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
