import { useEffect, useState } from "react";
import { Loader, Error } from "./CurrentWheather";
export default function WeeklyForecast({
  inputValue,
  search,
  weeklyWheather,
  setWeeklyWheather,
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
          setWeeklyWheather(data.forecast?.forecastday);
          console.log(weeklyWheather);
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
    [inputValue, setWeeklyWheather]
  );

  return (
    <div className="weekly-forecast">
      {!isLoading && !error && (
        <>
          <h3>Weekly Forecast</h3>
          {weeklyWheather.map((item, i) => i > 0 && <Day item={item} />)}
        </>
      )}
      {isLoading && <Loader />}
      {error && <Error error={error} />}
    </div>
  );
}

function Day({ item }) {
  const date = new Date(item?.date);
  const dayName = date.toLocaleDateString("eng-US", { weekday: "long" });
  return (
    <div className="days">
      <p className="bold">{dayName}</p>
      <p>🌡️ {item?.day?.avgtemp_c}oC</p>
      <p>💨 {item?.day?.maxwind_mph}1m/s</p>
      <p className="icon-and-desc">
        <img src={item?.day?.condition.icon} alt={item?.day?.condition.text} />
        <span>{item?.day?.condition.text}</span>
      </p>
      <p>🌨️ {item?.day?.daily_chance_of_rain}%</p>
      <p>🧪 {item?.day?.avghumidity}%</p>
    </div>
  );
}
