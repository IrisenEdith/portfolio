function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="logo">
        <span className="accent">Iris</span> Duym
      </a>

      <nav>
        <a href="#home">Home</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Navbar;