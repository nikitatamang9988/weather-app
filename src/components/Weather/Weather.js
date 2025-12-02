import React, {useState} from "react";
import "./Weather.css";
import Card from "../../Common/Card/Card";
import EmptyState from "../assets/emptyState.png";
import Sunji from "../assets/sunji.png";

export default function Weather() {
  const [data, setData] = useState(null);
  const [city, setCity] = useState("");
  const [apiError, setApiError] = useState(false);
  const apiKey = process.env.REACT_APP_API_KEY;

  const fetchData = async (cityParam) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityParam}&appid=${apiKey}`
      );
      const result = await response.json();
      console.log("result", result);
      if (result.cod == 404) {
        setApiError(true);
        return;
      }
      setData(result);
    } catch (error) {
      console.log("Error Fetching Data:", error);
    }
  };

  const handleClick = () => {
    if (city.trim() !== "") {
      setData(null)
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
      {data ? (
        <Card data={data} />
      ) : (
        apiError ? (
          <img className="empty-cloud" src={EmptyState} alt="no data available" />
        ) : (
        <img className="empty-cloud" src={Sunji} alt="no data available" />
        )
      )}
    </div>
  );
}
