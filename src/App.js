import { useState } from 'react';
import './App.css';

function App() {
  const [value, setValue] = useState([]);

  const action = (item) => {
    setValue(value + item)
  }

  const clearAction = () => {
    setValue("");
  }

  const removeAction = () => {
    setValue(value.slice(0, -1));

  }
  const resultAction = () => {
    setValue(eval(value.replace(/x/g, "*")));
  }

  return (
    <div className="App">
      <h3>Calculator</h3>
      <input value={value} /><br></br>
      <button onClick={() => action('9')}>9</button>
      <button onClick={() => action('8')}>8</button>
      <button onClick={() => action('7')}>7</button>
      <button onClick={() => action('+')}>+</button><br></br>
      <button onClick={() => action('6')}>6</button>
      <button onClick={() => action('5')}>5</button>
      <button onClick={() => action('4')}>4</button>
      <button onClick={() => action('-')} >-</button><br></br>
      <button onClick={() => action('3')}>3</button>
      <button onClick={() => action('2')}>2</button>
      <button onClick={() => action('1')}>1</button>
      <button onClick={() => action('x')} >x</button><br></br>
      <button onClick={() => action('0')}>0</button>

      <button onClick={() => action('/')} >/</button>
      <button onClick={() => action('%')} >%</button>
      <button onClick={() => action('.')}>.</button><br></br>

      <button onClick={() => removeAction('X')}>X</button>
      <button className='clear-btn' onClick={() => clearAction('')}>clear</button>

      <button className='result-btn' onClick={() => resultAction('=')}>=</button>




    </div>
  );
}

export default App;
