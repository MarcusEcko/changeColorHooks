import React from 'react';
import ReactDOM from 'react-dom/client';
import {useState} from 'react';

function ChangeColor () {
  const [color, setColor] = useState('red');

  const handleClick = () => {
    setColor(prev => {
      if(prev === 'red') return 'blue';
      if(prev === 'blue') return 'green';
      return 'red';
    });
  }

  return(
    <div>
      <span style={{backgroundColor: color}}>Current color: {color}</span>
      <button onClick={handleClick}>Change Color</button>
    </div>
  )

}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ChangeColor />
  </React.StrictMode>
);
