import React, { useMemo, useState } from 'react'
import "./App.css"

function App() {
  const [weight, setWeight] = useState(120);
  const [height, setHeight] = useState(180);

  function onWeightChange(e) {
    setWeight(e.target.value);
  }
  function onHeightChange(e) {
    setHeight(e.target.value);
  }
  const output = useMemo(() => {
    const calculateHeight = height / 100;

    return (weight / (calculateHeight * calculateHeight)).toFixed(1);
  }, [weight, height]);
  return (
    <main>
      <h1>BMI Calculator</h1>
      <p className='input-section'>Weight:{weight} Kg</p>
      <input type='range' className='input-slider' min={40} max={200} step={1} onChange={onWeightChange} />
      <p className='input-section'>Height:{height}cm</p>
      <input type='range' className='input-slider' min={140} max={250} step={1} onChange={onHeightChange} />
      <div className='output-section'>
        <p>your BMI is</p>
        <p className='output'>{output}</p>
      </div>
    </main>
  );
}

export default App

