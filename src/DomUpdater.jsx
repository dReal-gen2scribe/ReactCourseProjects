import { useState } from "react";

const DomUpdater = () => {
  const [cars, setCars] = useState([]);
  const [carYear, setCarYear] = useState(new Date().getFullYear());
  const [carMake, setCarMake] = useState("");
  const [carModel, setCarModel] = useState("");

  const handleAddCar = () => {
    const newCar = {
      year: carYear,
      make: carMake,
      model: carModel,
    };
    setCars((c) => [...c, newCar]);

    setCarYear(new Date().getFullYear());
    setCarMake("");
    setCarModel("");
    console.log(cars);
  };

  function handleRemoveCar(index) {
    setCars((c) => c.filter((_, ind) => ind !== index));
  }

  function handleYearChange(event) {
    setCarYear(event.target.value);
  }

  function handleMakeChange(event) {
    setCarMake(event.target.value);
  }

  function handleModelChange(event) {
    setCarModel(event.target.value);
  }

  return (
    <div>
      <h2>Proj. 3: List of Car Objects</h2>
      <ul>
        {cars.map((car, index) => (
          <li key={index} onClick={() => handleRemoveCar(index)}>
            {car.year} {car.make} {car.model}
          </li>
        ))}
      </ul>
      <input type="number" value={carYear} onChange={handleYearChange} /> <br />
      <input type="text" value={carMake} onChange={handleMakeChange} placeholder="Enter car make" /> <br />
      <input type="text" value={carModel} onChange={handleModelChange} placeholder="Enter car Model" /> <br /> <br />
      <button onClick={handleAddCar}>Add Car</button>
    </div>
  );
};

export default DomUpdater;
