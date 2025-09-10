import { useState } from "react";

function  Greeting(){
const [name,setName]=useState(0)

  function changename() {
    setName("Sandeep"); 
  }

return <div>
    <button onClick={changename}> Enter Name </button>
    <h1> {name}</h1>
    
        </div>
}

export default Greeting