import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>FactoryIQ</h2>
      <Link to="/">Dashboard</Link>
      <Link to="/inventory">Inventory</Link>
      <Link to="/workorders">Orders</Link>
    </div>
  );
}
export default Sidebar;