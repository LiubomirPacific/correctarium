import React, { Component } from "react";
import "../../reset.css";
import "./App.css";
import Header from "../header/header";
import Page from "../page/page";
import Footer from "../footer/footer";

export default class App extends Component {
  calculate = () => {
    let price = document.querySelector("#price");
    let text = document.querySelector("textarea").value;
    let lang = document.querySelector("#radio-eng").checked;
    document.querySelector(".number-of-symbols").innerHTML = text.length;
    let value;

    if (lang) {
      value = (text.length * 0.12).toFixed(2);
      price.innerText = value;
    } else {
      value = (text.length * 0.05).toFixed(2);
      price.innerText = value;
    }

    if (text.length === 0) {
      price.innerText = '0,00';
    }
  };

  render() {
    return (
      <div className={"general"}>
        <Header />
        <Page calculate={this.calculate} />
        <Footer />
      </div>
    );
  }
}
