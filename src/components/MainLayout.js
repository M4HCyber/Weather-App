import Header from "./Header";
import CurrentWheather from "./CurrentWheather";
import WeeklyForecast from "./WeeklyForecast";
import { useEffect, useState } from "react";
export default function MainLayout() {
  const [search, setSearch] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [weeklyWheather, setWeeklyWheather] = useState({});
  const [error, setError] = useState("");
  const [currentWheather, setCurrentWheather] = useState({});
  const { temp_c, condition, wind_mph, cloud, humidity, pressure_mb } =
    currentWheather;
  //   const {
  //     date,
  //     day: {
  //       avghumidity,
  //       avgtemp_c,
  //       condition: { text, icon },
  //       daily_chance_of_rain,
  //       maxwind_mph,
  //     },
  //   } = weeklyWheather;

  function handleInputChange(e) {
    setInputValue(e.target.value);
    setCurrentWheather({
      temp_c,
      condition,
      wind_mph,
      cloud,
      humidity,
      pressure_mb,
    });

    setWeeklyWheather([]);

    // setWeeklyWheather({
    //   date,
    //   avghumidity,
    //   avgtemp_c,
    //   text,
    //   icon,
    //   daily_chance_of_rain,
    //   maxwind_mph,
    // });
  }

  useEffect(
    function () {
      if (!inputValue) return;
      const controller = new AbortController();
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
          setSearch((curr) => {
            return [...curr, data.location];
          });
          console.log(search);
        } catch (err) {
          console.error(err);
          setError(err.message);
        }
      }

      wheatherData();
      return () => controller.abort();
    },
    [inputValue]
  );

  return (
    <div className="main-layout">
      <Header
        onHandleInputChange={handleInputChange}
        inputValue={inputValue}
        search={search}
        weeklyWheather={weeklyWheather}
      />
      <div className={inputValue && "weathers"}>
        {!inputValue ? (
          <WelcomeMessage />
        ) : (
          <>
            <CurrentWheather
              inputValue={inputValue}
              search={search}
              currentWheather={currentWheather}
              setCurrentWheather={setCurrentWheather}
            />
            <WeeklyForecast
              inputValue={inputValue}
              search={search}
              weeklyWheather={weeklyWheather}
              setWeeklyWheather={setWeeklyWheather}
            />
          </>
        )}
      </div>
    </div>
  );
}

function WelcomeMessage() {
  return (
    <div className="welcome-message">
      <p>
        Explore current wheather date and 7-day forecast of morethan 200,000
        cities
      </p>
    </div>
  );
}
