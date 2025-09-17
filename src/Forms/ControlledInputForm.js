import React from 'react'
import { useState } from 'react';
export const ControlledInputForm = () => {
    var[uname,setUname]=useState();
    var[email,setEmail]=useState();
    var[age,setAge]=useState();
    var[people,setPeople]=useState([]);

    var handleSubmit=(event)=>{
        event.preventDefault();
        if(uname&&email&&age)
        {
            var person={uname,email,age};
            setPeople((p)=>{return [...p,person]})
            setUname("");
            setEmail("");
            setAge("");
        }
    }
    var changeUname=(event)=>{
        setUname(event.target.value);
    }
    var changeEmail=(event)=>{
        setEmail(event.target.value);
    }
    var changeAge=(event)=>{
        setAge(event.target.value);
    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label>User name</label>
            <input type="text" id="uname" onChange={changeUname}  value={uname}/><br/>
            
            <label>User Email</label>
            <input type="email" id="email" onChange={changeEmail}  value={email}/><br/>
            
            <label>User Age</label>
            <input type="number" id="email" onChange={changeAge}  value={age}/><br/>
            <input type="submit" value="Submit"/>
        </form>
        <h2>{uname}----{email}---{age}</h2>
        {people.map((person)=>{
            return <h3>{person.uname}-----{person.email}----{person.age}</h3>
        })}


    </div>
  )
}
