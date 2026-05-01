import React, { Component } from "react";
import "../../reset.css";
import "./App.css";
import Header from "../header/header";
import Page from "../page/page";
import Footer from "../footer/footer";
import moment from "moment";

export default class App extends Component {
  calculateTime = (symbolsPerHour, text) => {
    let date = moment();
    if (
      date.get("day") === 6 ||
      date.get("day") === 7 ||
      date.get("hour") >= 18
    ) {
      date.add(1, "day").set("h", 10).add(1, "hour");
    } else if (date.get("hour") < 10) {
      date.set("h", 10).add(1, "hour");
    }
    return date;
  };

  calculate = () => {
    let date;
    let price = document.querySelector("#price");
    let time = document.querySelector("#time");
    let text = document.querySelector("textarea").value;
    let lang = document.querySelector("#radio-eng").checked;
    document.querySelector(".number-of-symbols").innerHTML = text.length;
    let value;

    if (lang) {
      date = this.calculateTime(333, text);
      time.innerText = `Термін виконання : ${date.format("DD.MM.YY o HH:mm")}`;
      value = (text.length * 0.12).toFixed(2);
      price.innerText = value;
    } else {
      date = this.calculateTime(1333, text);
      time.innerText = `Термін виконання : ${date.format("DD.MM.YY o HH:mm")}`;
      value = (text.length * 0.05).toFixed(2);
      price.innerText = value;
    }

    if (text.length === 0) {
      time.innerText = "";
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
