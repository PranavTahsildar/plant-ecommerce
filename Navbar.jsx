import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // ✅ Import Link
import './Navbar.css';

const Navbar = () => {
  const [menu, setMenu] = useState("shop");

  return (
    <div className='navbar'>
      <div className='nav-logo'>
        <i className="fa-solid fa-seedling"></i>     
        <p>CITYROOTS</p>
      </div>

      <ul className="nav-menu">
        <li onClick={() => setMenu("shop")}>
          <Link style={{textDecoration:'none'}} to='/'>Shop Plants</Link>
          {menu === "shop" ? <hr /> : null}
        </li>
        <li onClick={() => setMenu("Ornamental_plants")}>
          <Link style={{textDecoration:'none'}}to='/Ornamental_plants'>Ornamental Plants</Link>
          {menu === "Ornamental_plants" ? <hr /> : null}
        </li>
        <li onClick={() => setMenu("Flowering_plants")}>
          <Link style={{textDecoration:'none'}}to='/Flowering_plants'>Flowering Plants</Link>
          {menu === "Flowering_plants" ? <hr /> : null}
        </li>
        <li onClick={() => setMenu("Fruiting_plants")}>
          <Link style={{textDecoration:'none'}}to='/Fruiting_plants'>Fruiting Plants</Link>
          {menu === "Fruiting_plants" ? <hr /> : null}
        </li>
      </ul>

      <div className="nav-login-cart">
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to='/cart'>
          <i className="fa-solid fa-cart-shopping"></i>
        </Link>
        <div className="nav-cart-count">0</div>
      </div>
    </div>
  );
};

export default Navbar;
