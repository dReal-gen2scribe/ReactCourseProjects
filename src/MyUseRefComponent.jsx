import { useRef, useEffect, useState } from "react";

const MyUseRefComponent = () => {
  const inputRef1 = useRef(null);
  const inputRef2 = useRef(null);
  const inputRef3 = useRef(null);

  useEffect(() => {
    console.log("Component Rendered");
  });

  function handleClick1() {
    inputRef1.current.focus();
    inputRef1.current.style.backgroundColor = "yellow";
    inputRef2.current.style.backgroundColor = "";
    inputRef3.current.style.backgroundColor = "";
  }

  function handleClick2() {
    inputRef2.current.focus();
    inputRef1.current.style.backgroundColor = "";
    inputRef2.current.style.backgroundColor = "yellow";
    inputRef3.current.style.backgroundColor = "";
  }

  function handleClick3() {
    inputRef3.current.focus();
    inputRef1.current.style.backgroundColor = "";
    inputRef2.current.style.backgroundColor = "";
    inputRef3.current.style.backgroundColor = "yellow";
  }
  return (
    <div>
      <h2>Proj. 6: Using useRef()</h2>
      <button onClick={handleClick1}>Click Me 1</button>
      <input ref={inputRef1} type="text" />
      <br />

      <button onClick={handleClick2}>Click Me 2</button>
      <input ref={inputRef2} type="text" />
      <br />

      <button onClick={handleClick3}>Click Me 3</button>
      <input ref={inputRef3} type="text" />
    </div>
  );
};

export default MyUseRefComponent;
