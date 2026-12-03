
import { useState } from "react";

function WaterTracker() {

  // Step 1: Daily water goal
  const goal = 8;

  // Step 2: State starts at 0
  const [glasses, setGlasses] = useState(0);

  // Step 8: Calculate progress percentage
  const percent = Math.min(100, (glasses / goal) * 100);

  // Bonus: Calculate total water in ml
  const total = glasses * 250;

  return (
    <div className="water-tracker">

      <h1>Water Tracker 💧</h1>

      {/* Step 3 */}
      <h2>Glasses today: {glasses} of {goal}</h2>

      {/* Bonus */}
      <p>Total: {total} ml</p>

      {/* Step 4 */}
      <button onClick={() => setGlasses(glasses + 1)}>
        Add a glass
      </button>

      {/* Step 5 */}
      <button onClick={() => setGlasses(Math.max(0, glasses - 1))}>
        Remove
      </button>

      {/* Step 6 */}
      <button onClick={() => setGlasses(0)}>
        Reset
      </button>

      {/* Step 7: Ternary operator */}
      <h3>
        {glasses < goal
          ? `${goal - glasses} more to go`
          : "Goal reached! Well done."}
      </h3>

      {/* Step 8: Progress bar */}
      <div className="bar">
        <div
          className="fill"
          style={{ width: percent + "%" }}
        ></div>
      </div>

    </div>
  );
}

export default WaterTracker;
