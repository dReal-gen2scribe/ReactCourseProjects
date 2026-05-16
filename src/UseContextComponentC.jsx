import { useContext } from "react";
import { UserContext } from "./UseContextComponentA.jsx";
import ComponentD from "./UseContextComponentD.jsx";

const ComponentC = () => {
  const user = useContext(UserContext);
  return (
    <div className="box">
      <h1>ComponentC</h1>
      <h2>Hello again {user}</h2>
      <ComponentD />
    </div>
  );
};

export default ComponentC;
