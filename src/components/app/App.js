import React, { Component } from "react";
import "../../reset.css";
import "./App.css";
import Header from "../header/header";

export default class App extends Component {
  render() {
    return (
      <div className={"general"}>
        <Header />
      </div>
    );
  }
}
