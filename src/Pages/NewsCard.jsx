import React from "react";
import { FaEye, FaStar, FaShareAlt } from "react-icons/fa";
import { FaBookBookmark } from "react-icons/fa6";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  // console.log(news);
  const { author, title, image_url, details, rating, total_view,id } = news;

  const formattedData = new Date(
    news.author.published_date
  ).toLocaleDateString();

  return (
    <div className=" rounded-lg shadow-sm bg-white overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-base-200">
        <div className="flex items-center gap-3 ">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-sm">{author?.name}</p>
            <p className="text-gray-500 text-xs">{formattedData}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <FaBookBookmark className="text-gray-500 cursor-pointer" />
          <FaShareAlt className="text-gray-500 cursor-pointer" />
        </div>
      </div>

      {/* Title & Image */}
      <div className="px-4">
        <h2 className="font-bold text-lg mb-2 leading-snug">{title}</h2>
      </div>
      <img
        src={image_url}
        alt={title}
        className="w-full h-52 object-cover mb-3"
      />

      {/* Details */}
      <div className="px-4 text-gray-600 text-sm mb-3">
        {details.length > 150 ? (
          <p>
            {details.slice(0, 150)}...{" "}
            <Link
              to={`/news-details/${id}`}
              className="text-orange-500 font-medium cursor-pointer"
            >
              Read More
            </Link>
          </p>
        ) : (
          <p>{details}</p>
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center px-4 pb-3">
        <div className="flex items-center gap-1 text-orange-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <FaStar
              key={i}
              className={
                i < Math.round(rating.number) ? "fill-current" : "text-gray-300"
              }
            />
          ))}
          <span className="ml-1 text-gray-700 font-medium">
            {rating.number}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
