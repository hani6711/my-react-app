
import { specials } from "../../data/specials.js";

function SpecialCard({ name, price, isSpecial }) {
  return (
    <div className="special-card">
      <h3>{name}</h3>
      <p>Rs {price}</p>

      {isSpecial && (
        <span className="special-badge">
          Special Offer!
        </span>
      )}
    </div>
  );
}

function SpecialsPage() {
  const totalItems = specials.length;

  return (
    <section className="specials-section">
      <h1>Today's Bakery Specials</h1>

      <p>Total special items: {totalItems}</p>

      {specials.length > 0 ? (
        <div className="specials-grid">
          {specials.map((item) => (
            <SpecialCard
              key={item.id}
              name={item.name}
              price={item.price}
              isSpecial={item.isSpecial}
            />
          ))}
        </div>
      ) : (
        <p>No specials available today. Come back soon!</p>
      )}
    </section>
  );
}

export default SpecialsPage;
