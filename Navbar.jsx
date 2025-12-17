export default function Navbar() {
  function toggleTheme() {
    document.body.classList.toggle("dark")
    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark") ? "dark" : "light"
    )
  }

  return (
    <nav style={{ padding: "15px", borderBottom: "1px solid #ccc" }}>
      <b>Gagana</b>
      <button
        onClick={toggleTheme}
        style={{ float: "right" }}
      >
        🌙
      </button>
    </nav>
  )
}