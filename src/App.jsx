import React, { useMemo, useState } from "react";

const rooms = [
  {
    id: 1,
    title: "Sunlit room in a leafy home",
    location: "New Road, Kathmandu",
    type: "Private room",
    price: 82,
    rating: 4.92,
    reviews: 48,
    tag: "Guest favorite",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    title: "Calm little loft near the city",
    location: "Kalanki, Kathmandu",
    type: "Entire place",
    price: 119,
    rating: 4.87,
    reviews: 31,
    tag: "Rare find",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    title: "A cozy corner with a garden view",
    location: "Sunakothi, Lalitpur",
    type: "Private room",
    price: 68,
    rating: 4.96,
    reviews: 62,
    tag: "Guest favorite",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    title: "Minimal room in a creative home",
    location: "Nakhipot, Lalitpur",
    type: "Private room",
    price: 74,
    rating: 4.81,
    reviews: 27,
    tag: "",
    image:
      "https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    title: "Warm, quiet stay by the park",
    location: "Sashobato, Lalitpur",
    type: "Private room",
    price: 91,
    rating: 4.9,
    reviews: 39,
    tag: "Guest favorite",
    image:
      "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    title: "Bright studio with room to unwind",
    location: "Sanepa, Kathmandu",
    type: "Entire place",
    price: 132,
    rating: 4.88,
    reviews: 19,
    tag: "Rare find",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
];

const categories = ["All stays", "Private rooms", "Entire places"];

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All stays");
  const [favorites, setFavorites] = useState([]);
  const [bookingRoom, setBookingRoom] = useState(null);
  const [confirmation, setConfirmation] = useState("");

  const filteredRooms = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    return rooms.filter((room) => {
      const matchesSearch =
        !searchTerm ||
        `${room.title} ${room.location} ${room.type}`
          .toLowerCase()
          .includes(searchTerm);
      const matchesCategory =
        category === "All stays" ||
        (category === "Private rooms" && room.type === "Private room") ||
        (category === "Entire places" && room.type === "Entire place");
      return matchesSearch && matchesCategory;
    });
  }, [category, query]);

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favorite) => favorite !== id)
        : [...current, id],
    );
  }

  function submitBooking(event) {
    event.preventDefault();
    setConfirmation(
      `Your request for ${bookingRoom.title} is ready. The host will be in touch!`,
    );
    setBookingRoom(null);
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#" aria-label="Book home">
          <span className="brand-mark" aria-hidden="true">
            B
          </span>
          <span>Book</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-link active" href="#stays">
            Find a stay
          </a>
          <a className="nav-link" href="#how-it-works">
            How it works
          </a>
        </nav>
        <button
          className="host-button"
          onClick={() =>
            document
              .getElementById("how-it-works")
              .scrollIntoView({ behavior: "smooth" })
          }
        >
          Become a host <span aria-hidden="true">↗</span>
        </button>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> A better kind of stay
            </p>
            <h1 id="hero-title">
              A little space
              <br />
              to feel at home.
            </h1>
            <p className="hero-description">
              Thoughtful rooms, lovely people, and a place that feels like yours
              — wherever you’re headed.
            </p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-sun" />
            <div className="art-window">
              <div />
              <div />
              <div />
              <div />
            </div>
            <div className="art-plant">
              <i />
              <i />
              <i />
              <i />
              <b />
            </div>
            <div className="art-chair">
              <i />
              <b />
            </div>
            <div className="art-floor" />
            <span className="art-note">
              Stay awhile <span>✳</span>
            </span>
          </div>
          <form
            className="search-bar"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="search-field destination-field">
              <span className="field-icon" aria-hidden="true">
                ⌖
              </span>
              <span className="field-content">
                <span className="field-label">Where to?</span>
                <input
                  type="search"
                  placeholder="City, neighborhood, or room"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  aria-label="Search by city, neighborhood, or room"
                />
              </span>
            </label>
            <span className="search-divider" aria-hidden="true" />
            <div className="search-field date-field">
              <span className="field-icon date-icon" aria-hidden="true">
                ▦
              </span>
              <span className="field-content">
                <span className="field-label">Your kind of stay</span>
                <span className="field-hint">Rooms &amp; whole places</span>
              </span>
            </div>
            <button
              className="search-button"
              type="submit"
              aria-label="Search stays"
            >
              <span aria-hidden="true">⌕</span>
              <span className="search-button-text">Explore stays</span>
            </button>
          </form>
        </section>

        <section
          className="stays-section"
          id="stays"
          aria-labelledby="stays-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow section-eyebrow">
                Good places, good people
              </p>
              <h2 id="stays-title">Rooms worth settling into</h2>
            </div>
            <p className="section-caption">
              A few lovely places to start your search <span>↘</span>
            </p>
          </div>

          <div className="filter-row">
            <div
              className="category-tabs"
              role="group"
              aria-label="Filter by stay type"
            >
              {categories.map((item) => (
                <button
                  className={`category-tab${category === item ? " selected" : ""}`}
                  key={item}
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                >
                  {item}
                </button>
              ))}
            </div>
            <span className="stay-count">
              {filteredRooms.length} stays to explore
            </span>
          </div>

          {filteredRooms.length > 0 ? (
            <div className="room-grid">
              {filteredRooms.map((room) => (
                <article className="room-card" key={room.id}>
                  <div className="room-image-wrap">
                    <img
                      className="room-image"
                      src={room.image}
                      alt=""
                      loading="lazy"
                    />
                    {room.tag && <span className="room-tag">{room.tag}</span>}
                    <button
                      className={`favorite-button${favorites.includes(room.id) ? " is-favorite" : ""}`}
                      onClick={() => toggleFavorite(room.id)}
                      aria-label={
                        favorites.includes(room.id)
                          ? "Remove from saved stays"
                          : "Save this stay"
                      }
                      aria-pressed={favorites.includes(room.id)}
                    >
                      {favorites.includes(room.id) ? "♥" : "♡"}
                    </button>
                  </div>
                  <div className="room-details">
                    <div className="room-title-row">
                      <h3>{room.title}</h3>
                      <span className="rating">
                        <span aria-hidden="true">★</span> {room.rating}
                      </span>
                    </div>
                    <p className="room-location">{room.location}</p>
                    <p className="room-type">
                      {room.type} <span>·</span> {room.reviews} thoughtful
                      reviews
                    </p>
                    <div className="room-price-row">
                      <p>
                        <strong>Rs {room.price}</strong> <span>/ night</span>
                      </p>
                      <button
                        className="book-link"
                        onClick={() => setBookingRoom(room)}
                      >
                        Ask about dates <span>↗</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span aria-hidden="true">⌕</span>
              <h3>No stays found just yet</h3>
              <p>Try another place or switch up your stay type.</p>
              <button
                onClick={() => {
                  setQuery("");
                  setCategory("All stays");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <section className="host-banner" id="how-it-works">
          <div className="host-banner-icon" aria-hidden="true">
            ✳
          </div>
          <div>
            <p className="eyebrow">Have a little space?</p>
            <h2>Make room for someone new.</h2>
            <p>
              Share your space with someone looking for a place to feel at home.
            </p>
          </div>
          <a href="mailto:hello@nook.example" className="host-banner-link">
            Hosting on Book <span>↗</span>
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#">
          <span className="brand-mark" aria-hidden="true">
            B
          </span>
          <span>Book</span>
        </a>
        <p>Find your place. Leave a little lighter.</p>
        <span>
          Made for feeling at home <span aria-hidden="true">♡</span>
        </span>
      </footer>

      {bookingRoom && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setBookingRoom(null);
          }}
        >
          <section
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
          >
            <button
              className="modal-close"
              onClick={() => setBookingRoom(null)}
              aria-label="Close booking dialog"
            >
              ×
            </button>
            <p className="eyebrow">A lovely choice</p>
            <h2 id="booking-title">Ask about this stay</h2>
            <p className="modal-room-name">
              {bookingRoom.title} <span>·</span> {bookingRoom.location}
            </p>
            <form onSubmit={submitBooking}>
              <label>
                Check-in
                <input type="date" required />
              </label>
              <label>
                Check-out
                <input type="date" required />
              </label>
              <label>
                Guests
                <select defaultValue="1">
                  <option value="1">1 guest</option>
                  <option value="2">2 guests</option>
                  <option value="3">3 guests</option>
                  <option value="4">4 guests</option>
                </select>
              </label>
              <button className="modal-submit" type="submit">
                Send a booking request <span>↗</span>
              </button>
            </form>
            <p className="modal-note">
              This demo doesn’t process real bookings.
            </p>
          </section>
        </div>
      )}

      {confirmation && (
        <div className="toast" role="status">
          <span aria-hidden="true">✓</span>
          {confirmation}
          <button
            onClick={() => setConfirmation("")}
            aria-label="Dismiss confirmation"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
