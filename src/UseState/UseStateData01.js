import React from 'react'
import { useState } from 'react';

export const UseStateData01 = () => {

    var[name,setName]=useState("Anuj");
    var changeName=()=>{
        setName("Aryan");
    }
  return (
    <div>
        <h3>{name}</h3>
        <button onClick={changeName}>Change Name</button>
    </div>
  )
}
