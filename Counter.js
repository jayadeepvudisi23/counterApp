import React, { useState } from "react";

function Counter(){

  const [count,setCount] = useState(0);

  const increase = () =>{
    setCount(count + 1);
  }

  const decrease = () =>{
    setCount(count - 1);
  }

  return(
    <div style={{
      textAlign:"center",
      marginTop:"100px",
      fontFamily:"Arial"
    }}>

      <h1 style={{color:"blue"}}>React Counter App</h1>

      <h2 style={{
        background:"#f2f2f2",
        display:"inline-block",
        padding:"20px",
        borderRadius:"10px"
      }}>
        {count}
      </h2>

      <br/><br/>

      <button
        onClick={increase}
        style={{
          padding:"10px 20px",
          fontSize:"16px",
          marginRight:"10px",
          background:"green",
          color:"white",
          border:"none",
          borderRadius:"5px",
          cursor:"pointer"
        }}
      >
        Increase
      </button>

      <button
        onClick={decrease}
        style={{
          padding:"10px 20px",
          fontSize:"16px",
          background:"red",
          color:"white",
          border:"none",
          borderRadius:"5px",
          cursor:"pointer"
        }}
      >
        Decrease
      </button>

    </div>
  );
}

export default Counter;