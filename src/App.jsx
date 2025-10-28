import "./App.css";
import Navbar from "./Navigation/Navbar";
import Components from "./components/Components";
import Dtable from "./Dtable/Dtable";
import { useState } from "react";

function App() {
  const [searchDate, setSearchDate] = useState("");
  console.log("searchDate", searchDate);

  const handleSearch = (date) => {
    setSearchDate(date);
  };

  return (
    <>
      <Navbar></Navbar>

      <Components onSearch={handleSearch}></Components>
      <Dtable searchDate={searchDate}></Dtable>
    </>
  );
}

export default App;
