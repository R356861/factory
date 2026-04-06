import { FaMoon, FaSun } from "react-icons/fa";

function Header({ toggleTheme, darkMode }) {
  return (
    <div className="header">
      <h3>Dashboard</h3>
      <button onClick={toggleTheme}>
        {darkMode ? <FaSun /> : <FaMoon />}
      </button>
    </div>
  );
}
export default Header;