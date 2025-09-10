import { useState } from 'react'

function Counter(){
const [count, setCount] = useState(0)
    
function increasecount( ){
  setCount(count+1)
}
function reset(){
  setCount(0)
}


return   <div>
  <button onClick={increasecount}>Count:{count}</button>
   <button onClick={reset}>reset</button>
  </div>
  
}




export default Counter
