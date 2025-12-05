import "./Hero.css";
import heroImg from "../assets/hero.jpg";

export default function Hero() {
  return (
    <div className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
      <div className="hero-content">
        <h1>FIND YOUR DREAM PROPERTY</h1>

        <div className="search-box">
          <input type="text" placeholder="City, Address, or ZIP" />
          <input type="text" placeholder="Property Type" />
          <button>Search</button>
        </div>
      </div>
    </div>
  );
}
