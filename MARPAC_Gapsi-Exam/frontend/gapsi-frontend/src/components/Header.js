import React from 'react';
import logo from '../assets/logo.png';

function Header() {
  return (
    <nav className="navbar navbar-light bg-light">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center" href="/">
          <img src={logo} alt="Gapsi Logo" width="30" height="30" className="d-inline-block align-top" />
          <span className="ms-2">e-Commerce Gapsi</span>
        </a>
      </div>
    </nav>
  );
}

export default Header;
