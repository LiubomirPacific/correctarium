import React, { Component } from "react";
import "./page.css";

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
            <h2 htmlFor="cars">Тип файлу</h2>
            <select
              className={"file-type"}
              name="file-type"
              id="file-type"
              onChange={calculate}
            >
              <option value="doc">.doc /.docx /.rtf</option>
              <option value="not-doc">не .doc /.docx /.rtf</option>
            </select>
            <div className={"radio-group"}>
              <h2>МОВА</h2>
              <div className="radio">
                <input
                  id="radio-ukr"
                  name="radio"
                  type="radio"
                  value={"ukr"}
                  required
                  onChange={calculate}
                />
                <label htmlFor="radio-ukr" className="radio-label">
                  Українська
                </label>
              </div>

              <div className="radio">
                <input
                  id="radio-rus"
                  name="radio"
                  type="radio"
                  value={"rus"}
                  onChange={calculate}
                />
                <label htmlFor="radio-rus" className="radio-label">
                  Російська
                </label>
              </div>

              <div className="radio">
                <input
                  id="radio-eng"
                  name="radio"
                  type="radio"
                  value={"eng"}
                  onChange={calculate}
                />
                <label htmlFor="radio-eng" className="radio-label">
                  Англійська
                </label>
              </div>
            </div>

            <input placeholder="Стислий коментар або покликання" />
          </div>
        </form>
        <div className={"order-item-submit"}>
          <section>
            <div className={"price"}>
              <div>
                <label id={"price"}>0,00</label>
                <span>&ensp;грн</span>
              </div>
              <label id={"time"}></label>
            </div>
            <button
              form={"form"}
              type="submit"
              disabled=""
              className="submit-button"
            >
              Замовити
            </button>
          </section>
        </div>
      </div>
    );
  }
}
