
import { useState } from "react";

function StarRating() {

  // Step 1: Array of stars
  const stars = [1, 2, 3, 4, 5];

  // Bonus: Rating labels
  const labels = ["Poor", "Fair", "Good", "Very good", "Excellent"];

  // Step 2: Rating state starts at 0
  const [rating, setRating] = useState(0);

  return (
    <div className="star-rating">

      <h1>Star Rating ⭐</h1>

      {/* Step 3 and 4: Create five buttons using map */}
      <div className="stars">
        {stars.map((n) => (
          <button
            key={n}
            onClick={() => setRating(n)}
          >
            {n <= rating ? "★" : "☆"}
          </button>
        ))}
      </div>

      {/* Step 5: Show rating message */}
      <p>
        {rating === 0
          ? "Tap a star to rate"
          : `You rated ${rating} of 5`}
        
        {/* Bonus: Show label only when rating is above 0 */}
        {rating > 0 && ` - ${labels[rating - 1]}`}
      </p>

      {/* Step 6: Show Clear button only when rating > 0 */}
      {rating > 0 && (
        <button onClick={() => setRating(0)}>
          Clear
        </button>
      )}

    </div>
  );
}

export default StarRating;
