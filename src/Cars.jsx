import { useState, useEffect } from "react";

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);

  // Load data (simulate API)
  useEffect(() => {
    const carData = [
      { id: 1, name: "BMW X5", price: 9500000 },
      { id: 2, name: "Audi A6", price: 7000000 },
      { id: 3, name: "Mercedes C-Class", price: 8500000 },
      { id: 4, name: "Hyundai Creta", price: 1500000 },
      { id: 5, name: "Tata Nexon", price: 1200000 },
    ];

    setCars(carData);
    setFilteredCars(carData);
  }, []);

  // Filter function
  const showLuxuryCars = () => {
    const filtered = cars.filter((car) => car.price > 8000000);
    setFilteredCars(filtered);
  };

  const showAllCars = () => {
    setFilteredCars(cars);
  };

  return (
    <div>
      <h1>Available Cars 🚗</h1>

      <button onClick={showLuxuryCars}>Luxury Cars</button>
      <button onClick={showAllCars}>All Cars</button>

      <div className="car-container">
        {filteredCars.map((car) => (
          <div key={car.id} className="card">
            <h3>{car.name}</h3>
            <p>Price: ₹{car.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cars;
