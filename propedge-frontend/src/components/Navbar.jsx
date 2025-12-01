import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="logo">PropEdge</h1>

      <ul className="nav-links">
        <li>Home</li>
        <li>Properties</li>
        <li>Agents</li>
        <li>Contact</li>
      </ul>

      <li>
  <a href="/login" className="login-btn">Login</a>
</li>

       <li>
  <a href="/signup" className="signup-btn">Signup</a>
</li>

    </nav>
  );
}
