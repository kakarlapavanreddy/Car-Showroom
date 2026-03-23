import { useState, useEffect } from "react";

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);

  useEffect(() => {
    const carData = [
      {
        id: 1,
        name: "BMW X5",
        price: 9500000,
        image: "https://source.unsplash.com/400x300/?bmw",
      },
      {
        id: 2,
        name: "Audi A6",
        price: 7000000,
        image: "https://source.unsplash.com/400x300/?audi",
      },
      {
        id: 3,
        name: "Mercedes C-Class",
        price: 8500000,
        image: "https://source.unsplash.com/400x300/?mercedes",
      },
      {
        id: 4,
        name: "Hyundai Creta",
        price: 1500000,
        image: "https://source.unsplash.com/400x300/?car",
      },
    ];

    setCars(carData);
    setFilteredCars(carData);
  }, []);

  const showLuxuryCars = () => {
    setFilteredCars(cars.filter((car) => car.price > 8000000));
  };

  const showAllCars = () => {
    setFilteredCars(cars);
  };

  return (
    <div className="cars-page">
      <h1 className="title">Explore Our Cars 🚗</h1>

      <div className="filter-buttons">
        <button onClick={showAllCars}>All Cars</button>
        <button onClick={showLuxuryCars}>Luxury Cars</button>
      </div>

      <div className="grid">
        {filteredCars.map((car) => (
          <div key={car.id} className="card">
            <img src={car.image} alt={car.name} />
            <div className="card-content">
              <h3>{car.name}</h3>
              <p>₹{car.price.toLocaleString()}</p>
              <button className="buy-btn">View Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cars;
