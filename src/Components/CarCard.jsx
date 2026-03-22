import { Link } from "react-router-dom";

const CarCard = ({ car }) => {
  return (
    <div>
      <img src={car.image} alt={car.name} />
      <h3>{car.name}</h3>
      <p>{car.price}</p>
      <Link to={`/cars/${car.id}`}>View Details</Link>
    </div>
  );
};

export default CarCard;
