import "./Header.css";


function Header (){
    return (
        <header className="header">
        <nav className="navigation">
  <div className="company-name">G</div>
  <div className="nav-for-full">
    <div className="navbar-box">
      <ul className="navbar">
        <li className="home">
          <a href="#">Home</a>
        </li>
        <li className="catalog">
          <a href="#">Catalog</a>
        </li>
        <li className="utilities">
          <a href="#">Services</a>
        </li>
        <li className="">
          <a href="#">Testimonials</a>
        </li>
      </ul>
    </div>
    <div className="nav-extras">
      <div>
        <img src="/cart.png" className="cart-icon" alt="cart icon" />
      </div>
      <button className="contact-button">
        <p className="contact">Contact</p>
      </button>
    </div>
  </div>
  {/* Hamburger icon */}
  <div className="hamburger" id="hamburger">
    ☰
  </div>
</nav>
</header>

    )
}

export default Header;