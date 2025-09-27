import { useState, useEffect } from "react";

export default function CurrentWheather({
  currentWheather,
  inputValue,
  setCurrentWheather,
  search,
}) {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(
    function () {
      if (!inputValue) return;

      const controller = new AbortController();
      setIsLoading(true);
      async function wheatherData() {
        setError("");
        try {
          const res = await fetch(
            `http://api.weatherapi.com/v1/forecast.json?key=da36c781ec424ac78ea75645251608&q=${inputValue}&days=7`,
            { signal: controller.signal }
          );

          if (!res.ok)
            throw new Error(
              "Something went wrong with fetching wheather forecast"
            );

          const data = await res.json();
          if (data.Response === "False") throw new Error("City not found");
          setCurrentWheather(data.current);
          setIsLoading(false);
        } catch (err) {
          if (err.name !== "AbortError") {
            setError(err.message);
          }
          console.error(err);
        }
      }

      //   if (search.filter((item) => item.name === inputValue)) {
      //     setCurrentWheather({});
      //     ("");
      //     return;
      //   }

      wheatherData();
      return () => controller.abort();
    },
    [inputValue, setCurrentWheather]
  );

  return (
    <div className="current-wheather">
      {!isLoading && !error && (
        <>
          <Current
            currentWheather={currentWheather}
            search={search}
            inputValue={inputValue}
          />
          <AirConditions currentWheather={currentWheather} />
          <TodayForecast currentWheather={currentWheather} />
        </>
      )}

      {isLoading && <Loader />}
      {error && <Error error={error} />}
      {/* {isLoading ? (
        <Loader />
      ) : (
        <>
          <Current
            currentWheather={currentWheather}
            search={search}
            inputValue={inputValue}
          />
          <AirConditions currentWheather={currentWheather} />
          <TodayForecast currentWheather={currentWheather} />
        </>
      )} */}
    </div>
  );
}

function Current({ currentWheather, search, inputValue }) {
  return (
    <div className="current">
      <h3>Current Wheather</h3>
      <div className="wheather">
        <div>
          <h4>{search.find((item) => item.name === inputValue)?.name}</h4>
          <p>Today 15 Aug</p>
        </div>
        <div>
          <h4>♨️ {currentWheather?.temp_c}</h4>
          <p>{currentWheather?.condition?.text}</p>
        </div>
        <div>
          <img src={currentWheather?.condition?.icon} alt="" />
        </div>
      </div>
    </div>
  );
}

function AirConditions({ currentWheather }) {
  return (
    <div className="air-conditions">
      <h3>Air Conditions</h3>
      <div className="conditions">
        <p>🌡️ Real Feel</p>
        <p>💨 Wind</p>
        <p>🌥️ Clouds</p>
        <p>🌡️ Humidity</p>
        <p>{currentWheather?.temp_c}oC</p>
        <p>{currentWheather?.wind_mph}m/s</p>
        <p>{currentWheather?.cloud}%</p>
        <p>{currentWheather?.humidity}%</p>
      </div>
    </div>
  );
}

function TodayForecast({ currentWheather }) {
  return (
    <div className="today-forecast">
      <h3>Today's Forecast</h3>
      <p>1 available forecast</p>
      <div className="today-wheather-box">
        <p>{currentWheather?.pressure_mb}</p>
        <div>
          <img src={currentWheather?.condition?.icon} alt="" />
        </div>
        <p>{currentWheather?.temp_c}oC</p>
      </div>
    </div>
  );
}

export function Loader() {
  return <p className="loader">Loading...</p>;
}

export function Error({ error }) {
  return <p className="loader">{error}</p>;
}
