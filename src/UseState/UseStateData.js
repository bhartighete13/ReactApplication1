import React from 'react'

export const UseStateData = () => {
    var name="Anuj";
    
    var changeName=()=>{
        console.log(name);//Anuj
        name="Aryan";
        console.log(name);//Aryan
    }
  return (
    <div>
        <h3>{name}</h3>
        <button onClick={changeName}>Change Name</button>


    </div>
  )
}
