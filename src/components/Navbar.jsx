import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <Link to="/">Month View</Link>
      <Link to="/week">Week View</Link>
      <Link to="/day">Day View</Link>
    </div>
  );
}

export default Navbar;