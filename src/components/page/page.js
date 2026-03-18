import React, { Component } from "react";

export default class Page extends Component {
  render() {
    const { calculate } = this.props;
    return (
      <div className={"page"}>
        <form id={"form"} className={"order"}>
          <div className={"order-item"}>
            <h2>ЗАМОВИТИ РЕДАГУВАННЯ</h2>
            <p>
              <span>
                Виправимо всі помилки, приберемо всі дурниці, перефразуємо
                невдалі місця, але сильно текст{" "}
                <span className="no-wrap">не переписуватимемо.</span> Зайвих
                виправлень не буде.
              </span>
              <a href="#"> Детальніше про редагування</a>
            </p>
            <span className={"email-input"}>
              <input
                className={"input-email"}
                required
                type="email"
                placeholder="Ваша эл. почта"
              />
            </span>
            <input placeholder="Ваше имя" />
            <div className={"area"}>
              <textarea
                placeholder="Уведіть текст"
                onChange={calculate}
              ></textarea>
              <div className="number-of-symbols"></div>
            </div>
            <input placeholder="Стислий коментар або покликання" />
          </div>
        </form>
      </div>
    );
  }
}
