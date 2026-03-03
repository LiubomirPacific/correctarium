import React, { Component } from "react";
import "./header.css";

export default class Header extends Component {
  render() {
    return (
      <header>
        <div className={"header-container"}>
          <div className={"item"}>
            <a className={"logo"}>
              <img
                src="https://correctarium.com/img/cr_logo_w.svg"
                alt="logo"
              />
            </a>
            <nav className="menu">
              <ul>
                <li>
                  <a href="#">Про нас</a>
                </li>
                <li>
                  <a href="#">Ціни</a>
                </li>
                <li>
                  <a href="#">Редактори</a>
                </li>
                <li>
                  <a href="#">Блог</a>
                </li>
              </ul>
            </nav>
          </div>
          <div className={"item"}>
            <button>Перевірити текст</button>
          </div>
        </div>
      </header>
    );
  }
}
