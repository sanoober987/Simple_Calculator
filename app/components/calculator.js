'use client'
import React, {useState} from 'react'
import './calculator.css'
const Calculator = () => {
  const [data, setData] = useState('')

  const getValue = (event)=> {
    const value = event.target.value;
    if (value === 'AC'){
        setData('');
    } else if (value === 'Back'){
        setData(data.slice(0, -1));
    } else {
        setData(data + value);
    }
  };

  const calculation =() => {
    try{
    setData(eval(data).toString());
    } catch {
        setData('Error')
    }
  }
  return (
    <div>
      <div className='container'>
       
          <input value= {data} placeholder='0' readOnly />
        
        <button onClick={getValue} value="(">(</button>
        <button onClick={getValue} value=")">)</button>
        <button onClick={getValue} value="%">%</button>
        <button onClick={getValue} value="AC">AC</button>

        <button onClick={getValue} value="7">7</button>
        <button onClick={getValue} value="8">8</button>
        <button onClick={getValue} value="9">9</button>
        <button onClick={getValue} value="*">*</button>
        
        <button onClick={getValue} value="4">4</button>
        <button onClick={getValue} value="5">5</button>
        <button onClick={getValue} value="6">6</button>
        <button onClick={getValue} value="-">-</button>
        
        <button onClick={getValue} value="1">1</button>
        <button onClick={getValue} value="2">2</button>
        <button onClick={getValue} value="3">3</button>
        <button onClick={getValue} value="+">+</button>

        <button onClick={getValue} value="0">0</button>
        <button onClick={getValue} value="Back">Back</button>
        <button onClick={calculation} >=</button>
        <button onClick={getValue} value="/">/</button>
      
      </div>
      </div>
  )
}

export default Calculator