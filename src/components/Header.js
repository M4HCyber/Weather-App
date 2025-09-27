import { useEffect, useState } from "react";

export default function Header({
  onHandleInputChange,
  inputValue,
  search,
  weeklyWheather,
}) {
  return (
    <header>
      <div className="logo">
        <Logo />
        <MyDate />
      </div>

      <Form
        onHandleInputChange={onHandleInputChange}
        inputValue={inputValue}
        search={search}
      />
    </header>
  );
}

function Logo() {
  return (
    <img src={require("../img/wheather-logo.png")} alt="wheather-app-logo" />
  );
}

function Form({ onHandleInputChange, inputValue, search }) {
  return (
    <form>
      <input
        list="cities"
        placeholder="Type or choose..."
        onChange={onHandleInputChange}
        value={inputValue}
      />
      <datalist id="cities">
        {search?.map((item) => (
          <option value={item.name} />
        ))}
      </datalist>
    </form>
  );
}

function MyDate() {
  const [date, setDate] = useState("");
  useEffect(
    function () {
      setInterval(() => {
        const date = new Date();
        setDate(date.toLocaleString());
      }, 1000);
    },
    [date]
  );
  return <p>{date}</p>;
}
