import React from "react";
import { FaHeartBroken } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function EmptyWatchlist() {
  return (
    <div className="flex flex-col items-center justify-center mt-30">
<FaHeartBroken className="w-20 h-20 mb-6 text-gray-400 opacity-70 " />


      <h2 className="text-xl font-medium mb-6">
        No Movies in watch list
      </h2>

      <Link to="/">
        <button className="bg-[#FFE353] px-10 py-3 rounded-xl font-medium cursor-pointer text-black">
          Back to home
        </button>
      </Link>
    </div>
  );
}
