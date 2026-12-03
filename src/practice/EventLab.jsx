
function EventLab() {

  // Step 6: Named function
  function sayHello() {
    console.log("Hello!");
  }

  // Step 8: List of names
  const names = ["Brownies", "Rolls", "Cookies"];

  return (
    <div>
      <h1>Event Lab</h1>

      {/* Step 6: Say hello button */}
      <button onClick={sayHello}>
        Say hello
      </button>

      {/* Step 7: Inline arrow function */}
      <button onClick={() => console.log("Added")}>
        Add
      </button>

      {/* Step 8: Buttons using map */}
      <h2>Choose a Product</h2>

      {names.map((name) => (
        <button
          key={name}
          onClick={() => console.log("Chosen:", name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export default EventLab;
