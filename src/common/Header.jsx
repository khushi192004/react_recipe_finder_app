import React from "react";

function Header() {
  return (
    <div>
      <nav className="uk-navbar-container uk-letter-spacing-small">
        <div className="uk-container">
          <div className="uk-position-z-index" data-uk-navbar>
            <div className="uk-navbar-left">
              <a className="uk-navbar-item uk-logo" href="index.html">
                Kocina
              </a>
              <ul className="uk-navbar-nav uk-visible@m uk-margin-large-left">
                <li className="uk-active">
                  <a href="/">Home</a>
                </li>
                <li>
                  <a href="/recipestags">Recipe</a>
                </li>
          
                <li>
                  <a href="/contact">Contact</a>
                </li>
              </ul>
            </div>
            <div className="uk-navbar-right">
              
              <div className="uk-navbar-item">
                <div>
                  <a
                    className="uk-button uk-button-primary"
                    href="/signup"
                  >
                    Sign Up
                  </a>
                </div>
              </div>
              <a
                className="uk-navbar-toggle uk-hidden@m"
                href="#offcanvas"
                data-uk-toggle
              >
                <span data-uk-navbar-toggle-icon />
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Header;
