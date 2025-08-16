import React, { useState } from "react";

function EventHandling () {
  const [number, setNumber] = useState(0);
  const [name, setName] = useState("");


  const tambahHandler = () => {
    let jumlah = number + 1;
    number < 10 ? setNumber(jumlah) : alert("Max Number 10");
    console.log("tambahHandler");
  };

  const kurangHandler = () => {
    let selisih = number - 1;
    number > 0 ? setNumber(selisih) : alert("Min Number 0");
    console.log("kurangHandler");
  };

  const submitHandler = (e) => {
    e.preventDefault();
    alert(`Hello your name ${name} `);
  };

  return (
    <>
      <div>
        {/* <button onClick={clickHandler}>Click Me!</button> */}
        <button onClick={tambahHandler}>Tambah +</button>
        <h1>{number}</h1>
        <button onClick={kurangHandler}>Kurang -</button>
      </div>
      <div>
        <form onSubmit={submitHandler}>
          <small>Name</small>
          <input type="text" onChange={(e) => setName(e.target.value)}></input>

          <input type="submit" value="Submit"></input>
        </form>
      </div>
    </>
  );
};

export default EventHandling;
