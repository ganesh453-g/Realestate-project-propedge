import SearchBar from "./components/SearchBar.jsx";
import PortalCards from "./components/PortalCards.jsx";
import "./home.css";

export default function Home() {
  return (
    <div>
      <div className="hero">
        <h1>FIND YOUR DREAM PROPERTY</h1>
        <SearchBar />
      </div>

      <div className="middle-section">
        <div className="login-box">
          <h3>Login / Sign Up</h3>
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
          <button className="login-btn">Log In</button>
        </div>

        <div className="map-box">
          <img
            src="https://i.ibb.co/c8g67GD/map-demo.png"
            alt="Map"
            className="map-img"
          />
        </div>
      </div>

      <PortalCards />
    </div>
  );
}
