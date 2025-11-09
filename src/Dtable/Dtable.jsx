import React, { useEffect, useState } from "react";

const Dtable = ({ searchDate, searchType }) => {
  const [flightData, setFlightData] = useState([]);
  const [originalData, setOriginalData] = useState([]);


  useEffect(() => {
    fetch("/blogs.json")
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        console.log("Fetched data:", data);
        if (data.flightOffer) {
          setFlightData(data.flightOffer);
          setOriginalData(data.flightOffer);
        }
        else {
          setFlightData([]);
          setOriginalData([]);
        }
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setFlightData([]);
        setOriginalData([]);
      });
  }, []);


  useEffect(() => {
    if (!searchDate) {

      setFlightData(originalData);
      return;
    }

    let filtered = originalData;

    if (searchType === 'departure') {
      filtered = originalData.filter((flight) => {
        const firstSegment = flight.itineraries[0].segments[0];
        const flightDate = firstSegment.departure.at.split("T")[0];
        return flightDate === searchDate;
      });
    }
    else if (searchType === 'arrival') {
      filtered = originalData.filter((flight) => {
        const lastSegment = flight.itineraries[0].segments[flight.itineraries[0].segments.length - 1];
        const flightDate = lastSegment.arrival.at.split("T")[0];
        return flightDate === searchDate;
      });
    }
    else if (searchType === '') {
      // Filter by both departure and arrival date
      filtered = originalData.filter((flight) => {
        const firstSegment = flight.itineraries[0].segments[0];
        const lastSegment = flight.itineraries[0].segments[flight.itineraries[0].segments.length - 1];
        const departureDate = firstSegment.departure.at.split("T")[0];
        const arrivalDate = lastSegment.arrival.at.split("T")[0];
        return departureDate === searchDate || arrivalDate === searchDate;
      });
    }

    setFlightData(filtered);
  }, [searchDate, searchType, originalData]);

  const getFlightInfo = (flightOffer) => {
    const itinerary = flightOffer.itineraries[0];
    const segments = itinerary.segments;

    const firstSegment = segments[0];
    const lastSegment = segments[segments.length - 1];

    const route =
      segments.map((segment) => segment.departure.iataCode).join("-") +
      "-" +
      lastSegment.arrival.iataCode;

    const fareBasis = flightOffer.fareBasis[0][0];
    const flightClass = flightOffer.class[0][0];

    return {
      flight: `${firstSegment.carrierCode} ${firstSegment.flightNumber}`,
      aircraft: firstSegment.aircraft,
      class: flightClass,
      fare: fareBasis,
      route: route,
      departure: firstSegment.departure.at,
      arrival: lastSegment.arrival.at,
      duration: itinerary.duration,
      price: flightOffer.price,
      segments: segments,
    };
  };

  return (
    <div className="w-full max-w-7xl mx-auto bg-white rounded-lg border border-gray-200 shadow-sm">
      {/* Search Results Info */}
      {searchDate ? (
        <div className="bg-blue-50 border-b border-blue-200 px-6 py-3">
          <div className="text-sm text-blue-800">
            Showing {flightData.length} flights for {searchDate}
            {searchType === 'departure' && ' (Departures)'}
            {searchType === 'arrival' && ' (Arrivals)'}
            {searchType === '' && ' (All flights)'}
            {flightData.length === 0 &&
              " - No flights found for the selected criteria"}
          </div>
        </div>
      ) : (
        <div className="bg-blue-50 border-b border-blue-200 px-6 py-3">
          <div className="text-sm text-blue-800">
            Showing {flightData.length} flights
          </div>
        </div>
      )}

      <div className="bg-gray-50 border-b border-gray-200">
        <div className="grid grid-cols-12 gap-4 px-6 py-4 text-xs font-semibold text-gray-700 uppercase tracking-wider">
          <div className="col-span-1">FLIGHT</div>
          <div className="col-span-1">AIRCRAFT</div>
          <div className="col-span-1">CLASS</div>
          <div className="col-span-1">FARE</div>
          <div className="col-span-1">ROUTE</div>
          <div className="col-span-2">DEPARTURE</div>
          <div className="col-span-2">ARRIVAL</div>
          <div className="col-span-2">DURATION</div>
          <div className="col-span-1">PRICE</div>
        </div>
      </div>

      <div className="divide-y divide-gray-200">
        {flightData.length > 0 ? (
          flightData.map((flightOffer, index) => {
            const flightInfo = getFlightInfo(flightOffer);
            console.log("segments", flightInfo.segments);
            console.log("class", flightOffer.class[0]);
            return (
              <div
                key={index}
                className="grid grid-cols-12 gap-4 px-6 py-4 text-sm text-gray-900 hover:bg-gray-50 transition-colors duration-200"
              >
                {/* FLIGHT */}
                <div className="col-span-1 font-medium">
                  {flightInfo.flight}
                </div>

                {/* AIRCRAFT */}
                <div className="col-span-1">{flightInfo.aircraft}</div>

                {/* CLASS */}
                <div className="col-span-1">
                  <div className="flex flex-col gap-1">
                    {flightOffer.class[0].map((cls, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"
                      >
                        {cls}
                      </span>
                    ))}
                  </div>
                </div>

                {/* FARE */}
                <div className="col-span-1 font-mono text-xs">
                  {flightInfo.fare}
                </div>

                {/* ROUTE */}
                <div className="col-span-1 font-medium">
                  {flightInfo.segments.map((segment, idx) => (
                    <div key={idx} className="flex items-center text-xs mb-2">
                      <span>{segment.departure.iataCode}</span>
                      <span className="mx-1">→</span>
                      <span>{segment.arrival.iataCode}</span>
                    </div>
                  ))}
                </div>

                {/* DEPARTURE */}
                <div className="col-span-2">
                  {flightInfo.segments.map((segment, idx) => (
                    <div key={idx} className="text-xs mb-2">
                      <div className="font-medium">{segment.departure.at}</div>
                    </div>
                  ))}
                </div>

                {/* ARRIVAL */}
                <div className="col-span-2">
                  {flightInfo.segments.map((segment, idx) => (
                    <div key={idx} className="text-xs mb-2">
                      <div className="font-medium">{segment.arrival.at}</div>
                    </div>
                  ))}
                </div>

                {/* DURATION */}
                <div className="col-span-2 font-medium text-blue-600">
                  {flightInfo.duration}
                </div>

                {/* PRICE */}
                <div className="col-span-1 font-bold text-green-600">
                  ${flightInfo.price}
                </div>
              </div>
            );
          })
        ) : (
          <div className="px-6 py-8 text-center text-gray-500">
            No flights found for the selected criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default Dtable;