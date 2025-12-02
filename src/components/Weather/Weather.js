import React, { useState, useEffect } from "react";
import "./Weather.css";
import Card from "../../Common/Card/Card";

export default function Weather() {
  const [data, setData] = useState(null);
  const [city, setCity] = useState("");
  const apiKey = process.env.REACT_APP_API_KEY;


  const fetchData = async (cityParam) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityParam}&appid=${apiKey}`
      );
      const result = await response.json();
      console.log("result", result);
      setData(result);
    } catch (error) {
      console.log("Error Fetching Data:", error);
    }
  };

  // useEffect(() => {
  //   fetchData();
  // }, []);

  const handleClick = () => {
    if (city.trim() !== "") {
      fetchData(city);
    }
  };

  return (
    <div className="key-container">
      <div className="keys">
        <input
          placeholder="Enter Location...."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={handleClick}>Search</button>
      </div>
      {data && <Card data={data}/>}
    </div>
  );
}
