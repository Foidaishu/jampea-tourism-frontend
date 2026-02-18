import { useState, useEffect,  } from "react"
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Navbar({ search, setSearch }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        padding: "16px 8%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        zIndex: 1000,
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(10, 25, 47, 0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none"
      }}
    >
      {/* Logo */}
      <Link to="/" style={{ textDecoration: "none", color: "white" }}>
        <h2>Jampea</h2>
      </Link>

      {/* Search */}
      <input
        type="text"
        placeholder="Search destinations..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px 14px",
          width: "300px",
          borderRadius: "20px",
          border: "none",
          background: "rgba(255,255,255,0.1)",
          color: "white",
          outline: "none"
        }}
      />

      {/* Language */}
      <div style={{ fontSize: "14px", opacity: 0.8 }}>
        ID | EN
      </div>
    </nav>
  )
}

export default Navbar
