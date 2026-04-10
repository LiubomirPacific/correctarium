import React, { Component } from "react";
import "./footer.css";

export default class Footer extends Component {
  render() {
    return (
      <footer>
        <div className={"footer-container"}>
          <nav className={"info"}>
            <ul>
              <li>
                <a href="#">Facebook</a>
              </li>
              <li>
                <a href="#">manager@correctarium.com</a>
              </li>
            </ul>
          </nav>
          <nav className={"language-switch"}>
            <ul>
              <li>
                <a href="#">Українська</a>
              </li>
              <li>
                <a href="#">Русский</a>
              </li>
            </ul>
          </nav>
        </div>
      </footer>
    );
  }
}
