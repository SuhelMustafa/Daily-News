import { FaStar, FaRegStar, FaEye, FaBookmark, FaShareAlt } from "react-icons/fa";
import { Link } from "react-router";

function NewsCard({ news }) {
  const {id, title, author, thumbnail_url, details, rating, total_view } = news;

  const publishedDate = new Date(author.published_date).toISOString().split("T")[0];

  const fullStars = Math.floor(rating.number);
  const emptyStars = 5 - fullStars;

  const shortDetails = details.slice(0, 180) + "...";

  return (
    <div className="bg-base-100 border-base-300 rounded-xl p-5 shadow-sm">
      
      {/* Author row */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-medium">{author.name}</p>
            <p className="text-xs text-base-content/60">{publishedDate}</p>
          </div>
        </div>
        <div className="flex gap-2 text-base-content/50">
          <FaBookmark className="cursor-pointer hover:text-primary" />
          <FaShareAlt className="cursor-pointer hover:text-primary" />
        </div>
      </div>

      {/* Title */}
      <h2 className="text-sm font-semibold leading-snug mb-3">{title}</h2>

      {/* Thumbnail */}
      <img
        src={thumbnail_url}
        alt={title}
        className="w-full h-44 object-cover rounded-lg mb-3"
      />

      {/* Details */}
      <p className="text-xs text-base-content/60 leading-relaxed mb-2">
        {shortDetails}
        <Link to={`/news-details/${id}`} className="text-orange-500 font-medium cursor-pointer"> Read More</Link>
      </p>

      {/* Rating & Views */}
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-1">
          {[...Array(fullStars)].map((_, i) => (
            <FaStar key={i} className="text-yellow-400 text-sm" />
          ))}
          {[...Array(emptyStars)].map((_, i) => (
            <FaRegStar key={i} className="text-yellow-400 text-sm" />
          ))}
          <span className="text-sm font-medium ml-1">{rating.number}</span>
        </div>
        <div className="flex items-center gap-1 text-base-content/50 text-sm">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>

    </div>
  );
}

export default NewsCard;