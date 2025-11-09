import "./App.css";
import Navbar from "./Navigation/Navbar";
import Components from "./components/Components";
import Dtable from "./Dtable/Dtable";
import { useState } from "react";

function App() {
  const [searchDate, setSearchDate] = useState("");
  const [searchType, setSearchType] = useState("");
  // console.log("searchDate", searchDate);

  const handleSearch = (date, type) => {
    setSearchDate(date);
    setSearchType(type);
  };

  return (
    <>
      <Navbar></Navbar>

      <Components onSearch={handleSearch}></Components>
      <Dtable searchDate={searchDate} searchType={searchType}></Dtable>
    </>
  );
}

export default App;