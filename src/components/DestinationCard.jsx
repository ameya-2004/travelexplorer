import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addFavorite } from "../features/favoriteSlice";

function DestinationCard({ destination, onDelete }) {

  const dispatch = useDispatch();

  function handleFavorite() {
    dispatch(addFavorite(destination));
  }

  return (
    <div className="card">

      <img
        src={destination.image}
        alt={destination.name}
      />

      <h3>{destination.name}</h3>

      <p>🌍 {destination.country}</p>

      <p>📍 {destination.category}</p>

      <p>⭐ {destination.rating}</p>

      <p>💰 ₹{destination.budget}</p>

      <div className="card-actions">

        <Link
          to={`/destinations/${destination.id}`}
          className="view-btn"
        >
          View
        </Link>

        <Link
          to={`/edit-destination/${destination.id}`}
          className="edit-btn"
        >
          Edit
        </Link>

        <button
          className="delete-btn"
          onClick={() => onDelete(destination.id)}
        >
          Delete
        </button>

      </div>

      <button
        className="favorite-btn"
        onClick={handleFavorite}
      >
        ❤ Add To Favorites
      </button>

    </div>
  );
}

export default DestinationCard;