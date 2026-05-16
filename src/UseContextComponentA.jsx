import { useState, createContext } from "react";
import ComponentB from "./UseContextComponentB.jsx";

export const UserContext = createContext();

const ComponentA = () => {
  const [user, setUser] = useState("gen2scribe");

  return (
    <div className="box">
      <h1>ComponentA</h1>
      <h2>Hello {user}</h2>

      <UserContext.Provider value={user}>
        <ComponentB user={user} />
      </UserContext.Provider>
    </div>
  );
};

export default ComponentA;
