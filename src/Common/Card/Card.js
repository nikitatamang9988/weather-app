import React from "react";
import "./Card.css";

export default function Card({ data }) {
  const iconUrl = `https://openweathermap.org/img/wn/${data?.weather[0].icon}@2x.png`;

  const toCelsius = (kelvin) => {
    return (kelvin - 273.15).toFixed(1);
  };

  return (
    <div className="card-store">
      <h1 className="name">
        {data.name}, {data.sys.country}
      </h1>
      <div className="img-temp-wrapper">
        <div className="img-container">
          <img src={iconUrl} alt="weather" />
        </div>
        <div className="temp-container">
          <h2 className="name2">{toCelsius(data.main.temp)} °C</h2>

          {data.weather.map((item, index) => (
            <p className="desc">{item.description}</p>
          ))}
        </div>
      </div>
      <div className="bottom-container">
        <p>{`Wind Speed: ${data.wind.speed} km/hr`}</p>
        <p>{`Pressure: ${data.main.pressure} kPa`}</p>
      </div>
    </div>
  );
}
