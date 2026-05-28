function Header({ darkMode, setDarkMode }) {
  return (
    <header className="header">
      <h1>Finance Tracker</h1>
      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
}
export default Header;