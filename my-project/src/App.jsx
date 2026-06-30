import {useState} from 'react';

export default function App() {
  return (
    <div>
      Welcome to my project
      <br/> 
      <br/>
      <Countnumber  />
    </div>
  );
}


function Countnumber(){
  const [Count,setCount] = useState(0);

  function handleClick(){
    setCount(Count + 2)
  }
  return (
    <button onClick={handleClick}>
      clicked {Count} times
    </button>
    

  );
}

