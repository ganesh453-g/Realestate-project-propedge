import "./PortalCards.css";

export default function PortalCards() {
  return (
    <div className="portal-wrapper">
      <div className="portal-card">
        <img src="/buyer-icon.png" alt="" />
        <h3>Buyer Portal</h3>
        <p>Explore homes, save favorites.</p>
      </div>

      <div className="portal-card">
        <img src="/seller-icon.png" alt="" />
        <h3>Seller</h3>
        <p>List & track property sales.</p>
      </div>

      <div className="portal-card">
        <img src="/agent-icon.png" alt="" />
        <h3>Agent Portal</h3>
        <p>Manage clients professionally.</p>
      </div>
    </div>
  );
}
