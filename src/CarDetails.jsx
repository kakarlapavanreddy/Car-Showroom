import { useParams } from "react-router-dom";
import cars from "./Cars";

const CarDetails = () => {
  const { id } = useParams();

  const car = cars.find((c) => c.id === parseInt(id));

  return (
    <div>
      <h1>{car.name}</h1>
      <img src={car.image} alt={car.name} />
      <p>Price: {car.price}</p>
    </div>
  );
};

export default CarDetails;
