import React, { useState } from "react";

const Components = ({ onSearch }) => {
  const tabs = ["Round Trip", "One Way", "Multi city"];

  const [activeTab, setActiveTab] = useState("One Way");
  const [selectedDate, setSelectedDate] = useState("");
  const [searchType, setSearchType] = useState("");

  // console.log("selectedDate", selectedDate);

  const handleSearch = () => {
    onSearch(selectedDate, searchType);
  };


  const handleSearchTypeChange = (e) => {
    setSearchType(e.target.value);
  };

  return (
    <div className="max-w-7xl mx-auto bg-white p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Master Price</h1>
      </div>

      <div className="mb-6">
        <ul className="flex space-x-4 border-b border-gray-300">
          {tabs.map((tab) => (
            <li
              key={tab}
              className={`pb-2 px-1 font-medium cursor-pointer ${
                activeTab === tab
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-600"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center gap-4 mb-6">
        <div className="flex items-center bg-white border border-gray-300 rounded">
          <input
            type="text"
            defaultValue="LHR"
            className="px-3 py-2 border-l border-gray-300 focus:outline-none w-20"
          />
        </div>

        <div className="flex items-center bg-white border border-gray-300 rounded">
          <input
            type="text"
            defaultValue="CDG"
            className="px-3 py-2 border-l border-gray-300 focus:outline-none w-20"
          />
        </div>

        {/* Date */}
        <div className="flex items-center bg-white border border-gray-300 rounded">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-2 focus:outline-none"
          />
        </div>

        {/* Search Type  */}
        <div className="flex items-center bg-white border border-gray-300 rounded">
          <select 
            value={searchType}
            onChange={handleSearchTypeChange}
            className="px-3 py-2 focus:outline-none appearance-none bg-transparent"
          >
            <option value="">All</option>
            <option value="departure">Departure</option>
            <option value="arrival">Arrival</option>
          </select>
        </div>

        {/* Day-  */}
        <div className="flex items-center bg-white border border-gray-300 rounded">
          <select className="px-3 py-2 focus:outline-none appearance-none bg-transparent">
            <option value="">Day-</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </div>

        {/* Day+  */}
        <div className="flex items-center bg-white border border-gray-300 rounded">
          <select className="px-3 py-2 focus:outline-none appearance-none bg-transparent">
            <option value="">Day+</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </div>

        {/* Any Time  */}
        <div className="flex items-center bg-white border border-gray-300 rounded">
          <select className="px-3 py-2 focus:outline-none appearance-none bg-transparent">
            <option value="">Any time</option>
            <option value="morning">Morning</option>
            <option value="afternoon">Afternoon</option>
          </select>
        </div>

        {/* Plus Icon */}
        <span className="text-gray-500 text-lg cursor-pointer">+</span>

        <div className="flex items-center bg-white border border-gray-300 rounded">
          <select className="px-3 py-2 focus:outline-none appearance-none bg-transparent">
            <option value="">Any time</option>
            <option value="morning">Morning</option>
            <option value="afternoon">Afternoon</option>
          </select>
        </div>

        {/* Passenger  */}
        <div className="flex items-center bg-white border border-gray-300 rounded">
          <select className="px-3 py-2 focus:outline-none appearance-none bg-transparent">
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-300 mb-4">
        <div className="flex items-center">
          <input
            type="checkbox"
            id="extra"
            name="extra"
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label
            htmlFor="extra"
            className="ml-2 text-sm font-semibold text-gray-700"
          >
            Extra Options
          </label>
        </div>

        <div className="flex items-center space-x-6">
          <label className="text-sm font-semibold text-gray-700">
            Environment
          </label>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <input
                type="radio"
                id="dev"
                name="environment"
                value="development"
                defaultChecked
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <label htmlFor="dev" className="ml-2 text-sm text-gray-700">
                Dummy
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                id="prod"
                name="environment"
                value="production"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <label htmlFor="prod" className="ml-2 text-sm text-gray-700">
                PDT
              </label>
            </div>
          </div>
        </div>

        {/* Search Button - Updated with click handler */}
        <div className="">
          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded transition duration-200"
          >
            SEARCH
          </button>
        </div>
      </div>
      <hr className="text-blue-400" />
    </div>
  );
};

export default Components;