import React, { useEffect } from 'react'
import { useState } from 'react';
export const UseEffect01 = () => {

    var[name,setName]=useState("Anuj");
    var [initial,setInitial]=useState("Shivam");
    var[mount,setMount]=useState(false);

    var changeName=()=>{
        setName("Aryan");
    }

    var changeInitial=()=>{
        setInitial("Yaman");
        setMount(true);
    }
    useEffect(()=>{
        if(mount==true)
        alert("Hello,Good Evenening All")
        else
        {
            setMount(false);
        }
    },[mount]);
  return (
    <div>
        <button onClick={changeName}>Change Name</button>
        <h2>{name}</h2>

        <button onClick={changeInitial}>Change Initial</button>
        <h2>{initial}</h2>
        


    </div>
  )
}
