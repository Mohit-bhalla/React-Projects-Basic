import React, { useState } from 'react'
import "./App.css"
const App = () => {
const [input,setInput]=useState("0")

const onHandleButtonClick=(value)=>{
  if(value==="c"){setInput("")}
  else if(value==="<"){setInput(input.slice(0,-1))}
  else if(value==="="){setInput(eval(input).toString())}
else{setInput((preValue)=>preValue+value)}
}
  return (
  <div className="container">
    <div className="cal">
        <h1 className="input">{input}</h1>
        <div>
            <button className="abc" onClick={onHandleButtonClick("c")}>c</button>
            <button className="abc" onClick={onHandleButtonClick("<")}>&lt;</button>
            <button className="abc" onClick={onHandleButtonClick("%")}>%</button>
            <button className="abc" onClick={onHandleButtonClick("/")}>/</button>
        </div>
        <div>
            <button onClick={onHandleButtonClick("7")}>7</button>
            <button onClick={onHandleButtonClick("8")}>8</button>
            <button onClick={onHandleButtonClick("9")}>9</button>
            <button className="abc" onClick={onHandleButtonClick("*")}>*</button>
        </div>
        <div>
            <button onClick={onHandleButtonClick("4")}>4</button>
            <button onClick={onHandleButtonClick("5")}>5</button>
            <button onClick={onHandleButtonClick("6")}>6</button>
            <button className="abc" onClick={onHandleButtonClick("-")}>-</button>
        </div>
        <div>
            <button onClick={onHandleButtonClick("1")}>1</button>
            <button onClick={onHandleButtonClick("2")} >2</button>
            <button onClick={onHandleButtonClick("3")} >3</button>
            <button className="abc" onClick={onHandleButtonClick("+")}>+</button>
        </div>
        <div>   
            <button onClick={onHandleButtonClick("0")}>0</button>
            <button onClick={onHandleButtonClick("00")}>00</button>
            <button onClick={onHandleButtonClick(".")}>.</button> 
            <button className="abc" onClick={onHandleButtonClick("=")}>=</button>
        </div>
      </div>
 </div>
  ); 
  }

export default App



