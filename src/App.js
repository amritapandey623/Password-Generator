import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import { LC, NC, SC, UC } from './data/PassChar';

function App() {
  let [uppercase , setUppercase]=useState(false)
  let [lowercase , setLowercase]=useState(false)
  let [numbercase , setNumbercase]=useState(false)
  let [symbolcase , setSymbolcase]=useState(false)
  let [passwordlen ,setPasswordlen]=useState(10)
  let [fpass ,setFpass]=useState("")

let createPassword = ()=>{
  let finalPass=""
   let charSet = ""
  if( uppercase || lowercase || numbercase || symbolcase){
    if(uppercase) charSet+=UC;
    if(lowercase) charSet+=LC;
    if(numbercase) charSet+=NC;
    if(symbolcase) charSet+=SC;
    console.log(charSet)
    for(let i =0 ;i<passwordlen;i++){
      finalPass+=charSet.charAt(Math.floor(Math.random()*charSet.length))
      setFpass(finalPass)

    }


  }
  else{
    alert("Please click at least one Checkbox")
  }
}

let copyPass=()=>{
  navigator.clipboard.writeText(fpass)
}



  return (
    <>
    <div  className='passwordBox'>
      <h2>Password Generator</h2>
      <div className='passwordBoxin'>
        <input  type='text' readOnly     value={fpass} /> <button  onClick={copyPass} >Copy</button>
      </div>
      <div className='passlength'>
        <label>Password Length</label>
        <input type='number' max={20}  min={8} value={passwordlen} onChange={(event)=>setPasswordlen(event.target.value)} />
      </div>
       <div className='passlength'>
        <label>Include uppercase letters</label>
        <input type='checkbox'   checked={uppercase} onChange={()=>setUppercase(!uppercase)}   />
      </div>
       <div className='passlength'>
        <label>Include lowercase letters</label>
        <input type='checkbox'  checked={lowercase}  onChange={()=>setLowercase(!lowercase)} />
      </div>
       <div className='passlength'>
        <label>Include numbers</label>
        <input type='checkbox' checked={numbercase} onChange={()=>setNumbercase(!numbercase)} />
      </div>
       <div className='passlength'>
        <label>Include symbols</label>
        <input type='checkbox'  checked={symbolcase} onChange={()=>setSymbolcase(!symbolcase)} />
      </div>
      <button className='btn' onClick={createPassword} >Generate Password</button>
       </div>
    </>
  );
}

export default App;
