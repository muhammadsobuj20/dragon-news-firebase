import React from "react";
import { Link } from "react-router";

const NewsDetailsCard = ({ news }) => {
  const { title, image_url, details } = news;

  return (
    <div className=" rounded-lg shadow-sm bg-white overflow-hidden">
      {/* Title & Image */}

      <img
        src={image_url}
        alt={title}
        className="w-full h-52 object-cover my-3"
      />
      <h2 className="font-bold text-3xl leading-snug">{title}</h2>

      <p className="my-5">{details}</p>
      <Link to="/" className="btn btn-secondary px-10 m-6">
        Go Back
      </Link>
    </div>
  );
};

export default NewsDetailsCard;
