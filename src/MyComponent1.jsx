import { useState } from "react";

const MyComponent1 = () => {
  const [foods, setFoods] = useState(["Apple", "Orange", "Banana"]);

  const handleAddFoods = () => {
    const newFood = document.getElementById("foodInput").value;
    document.getElementById("foodInput").value = "";

    setFoods((f) => [...f, newFood]);
  };
  const handleRemoveFoods = (index) => {
    setFoods(foods.filter((_, indx) => indx !== index));
  };

  return (
    <div>
      <h2> Proj. 5 : List of Fruits </h2>

      <ul>
        {foods.map((food, index) => (
          <li key={index} onClick={() => handleRemoveFoods(index)}>
            {food}
          </li>
        ))}
      </ul>

      <input type="text" placeholder="Enter food name" id="foodInput" />

      <button onClick={handleAddFoods}>Add Food</button>
    </div>
  );
};

export default MyComponent1;
