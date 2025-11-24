import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useLoading } from "../../../Context/LoadingContext";
import Loader from '../Loader/Loader';
import ReactPaginate from 'react-paginate';
import EmptyWatchlist from '../EmptyWatchlist/EmptyWatchlist';
import { Link } from 'react-router-dom';
// import Loader from "../../component/Loader";


export default function Home() {
const [movies, setMovies] = useState([])
const { loading, showLoading, hideLoading } = useLoading();
const [page, setPage] = useState(1);
const [totalPages, setTotalPages] = useState(0);
const [query, setQuery] = useState('');
const [watchlist, setWatchlist] = useState([])


async function HomeMovise() {
  try {
    showLoading();
// ?page=${page}&api_key=15e305d8de3a131694d45f2e45d869b7

    const endpoint =
      query.trim() === ""
        ? "https://api.themoviedb.org/3/movie/now_playing"
        : "https://api.themoviedb.org/3/search/movie";
    const { data } = await axios.get(
  endpoint,
  {params:{
    api_key: "15e305d8de3a131694d45f2e45d869b7",
        query: query,

    page:page,

  }}
    );

    setMovies(data.results);
    setTotalPages(data.total_pages)

  } catch (error) {
    console.log(error);
  } finally {
    hideLoading();
  }
}

function toggleWatchlist(movie) {
  let saved = JSON.parse(localStorage.getItem("watchlist")) || [];
  const exists = saved.some((item) => item.id === movie.id);

  let updated;
  if (exists) {
    updated = saved.filter((item) => item.id !== movie.id); // حذف
  } else {
    updated = [...saved, movie]; // إضافة
  }

  setWatchlist(updated);
  localStorage.setItem("watchlist", JSON.stringify(updated));
}


useEffect(() => {
  HomeMovise();

}, [page]);


useEffect(() => {
  const saved = JSON.parse(localStorage.getItem("watchlist")) || [];
  setWatchlist(saved);
}, []);


  return (

    <>
          {loading && <Loader />}

        <div className='mb-20'>
      <div className='mt-20 bg-[#F3F1F1] w-[95%] mx-auto px-10 py-10'>
        <h1 className='text-3xl font-medium mb-8'>
          Welcome to our movie app
        </h1>

        <p className='mb-8'>Millions of movies, TV shows and people to discover. Explore now.</p>
        
<form onSubmit={(e) => {
  e.preventDefault();
  setPage(1);
  HomeMovise(); 
}}>
        <div className='flex gap-5  text-center'>
        <input type="text" id="search"
        value={query}
        onChange={(e)=>setQuery(e.target.value)}
        className="bg-white rounded-[10px] border border-gray-300  text-sm  block w-[90%] ps-1 p-2.5   dark:border-gray-600 dark:placeholder-gray-400   " placeholder="Search and explore...."  />
        <button className='bg-[#FFE353] rounded-[10px] cursor-pointer text-[14px] font-sans font-medium h-[46px] w-[120px]'>search</button>
        </div>
      </form>


      </div>

<div className='grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 mt-20 gap-6 w-[90%] md:w-[96%] mx-auto'>
{movies.map((movie) => {
  const isInWatchlist = watchlist.some((m) => m.id === movie.id);
    return(
    <div key={movie.id} className="relative rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300">

<Link to={`/movie/${movie.id}`}>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-[500px] object-cover"
      />
</Link>
      {/* Vote Badge */}
      <span className={`
        absolute top-3 left-3 w-10 h-10 flex items-center justify-center rounded-full p-5 text-white text-sm font-semibold border-4
        ${movie.vote_average >= 7.5 ? "border-green-500" 
          : movie.vote_average >= 5 ? "border-yellow-400" 
          : "border-red-500"} bg-black/70
      `}>
        {Math.round(movie.vote_average * 10)}%
      </span>

      {/* Movie Info */}

      <Link to={`/movie/${movie.id}`}>
      <div className="p-4 bg-white flex flex-col  h-[120px]">
        <h2 className="text-lg font-bold text-black truncate mb-1">{movie.title}</h2>
        <div className="flex items-center justify-between mt-2">
          <p className="text-gray-800 text-sm">
            {new Date(movie.release_date).toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
            })}
          </p>
<button
  onClick={(e) =>{
     toggleWatchlist(movie)
    e.preventDefault();      
        e.stopPropagation();
  }

  }
  className={`text-[22px] transition-colors cursor-pointer
    ${isInWatchlist ? "text-red-600" : "text-gray-800 hover:text-red-500"}
  `}
>
  {isInWatchlist ? <FaHeart /> : <FaRegHeart />}
</button>


        </div>
      </div>
      </Link>
      
    </div>
  );
})}
</div>


<ReactPaginate
// className='mx-auto'
  breakLabel="..."
  nextLabel=">"
onPageChange={(e) => {
  setPage(e.selected + 1);   // ← لازم سيمي كولون
  window.scrollTo({ top: 0, behavior: "smooth" });
}}

  pageRangeDisplayed={3}
  pageCount={totalPages}  
  previousLabel="<"
  containerClassName="flex justify-center gap-0 md:gap-3 items-center mt-10"
  pageClassName="px-3 py-1 rounded cursor-pointer"
  activeClassName="bg-yellow-300 border border-blue-400"
  previousClassName="cursor-pointer"
  nextClassName="cursor-pointer"
/>


    </div>
    </>

  )
}

