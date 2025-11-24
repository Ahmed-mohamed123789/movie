import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function RatingCircle({ rating }) {
  const percentage = Math.round(rating * 10); // لأن TMDB يعطي تقييم من 0 إلى 10

  return (
    <div className="absolute bottom-3 left-3 w-10 h-10">
      <CircularProgressbar
        value={percentage}
        text={`${percentage}%`}
        styles={buildStyles({
          textColor: "#fff",
          pathColor:
            percentage >= 75 ? "#21d07a" : percentage >= 50 ? "#d2d531" : "#db2360",
          trailColor: "#204529",
          textSize: "28px",
        })}
      />
    </div>
  );
}
