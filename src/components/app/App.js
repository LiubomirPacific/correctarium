import React, { Component } from "react";
import "../../reset.css";
import "./App.css";
import Header from "../header/header";
import Page from "../page/page";
import Footer from "../footer/footer";

export default class App extends Component {
  render() {
    return (
      <div className={"general"}>
        <Header />
        <Page />
        <Footer />
      </div>
    );
  }
}
