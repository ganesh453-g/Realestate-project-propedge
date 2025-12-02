import SearchBar from "./components/SearchBar";
import PortalCards from "./components/PortalCards";
import "./home.css";

export default function Home() {
  return (
    <div>
      {/* HERO SECTION */}
      <div className="hero">
        <h1>FIND YOUR DREAM HOME</h1>
        <SearchBar />
      </div>

      {/* MAP + LOGIN SECTION */}
      <div className="middle-section">

        {/* Login Box */}
        <div className="login-box">
          <h3>Login / Sign Up</h3>
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
          <button className="login-btn">Log In</button>
        </div>

        {/* Dummy Map */}
        <div className="map-box">
          <img
            src="https://i.ibb.co/c8g67GD/map-demo.png"
            alt="Map"
            className="map-img"
          />
        </div>
      </div>

      {/* BOTTOM PORTALS */}
      <PortalCards />
    </div>
  );
}
