import logo from './logo.svg';
import './App.css';
import Booklist  from './Booklist';
import { BookList2 } from './BookList2';
import { BookList3 } from './BookList3';
import { UseStateData } from './UseState/UseStateData';
import { UseStateData01 } from './UseState/UseStateData01';
import { UseStateCounter } from './UseState/UseStateCounter';
import { UseStateArrayOfObjects } from './UseState/UseStateArrayOfObjects';
import { UseEffect01 } from './UseEffect/UseEffect01';
import { UseEffectGithubUsers } from './UseEffect/UseEffectGithubUsers';
import { ControlledInputForm } from './Forms/ControlledInputForm';
import { MultipleInputForm } from './Forms/MultipleInputForm';

// import { useState } from 'react';
import { Routes } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';
import { Route } from 'react-router-dom';
import { Home } from './Routing/Home';
import { About } from './Routing/About';
import { Main } from './Routing/Main';
import { Products } from './Routing/Products';
import { SingleProduct } from './Routing/SingleProduct';
import { Login } from './Routing/Login';
import { Dashboard } from './Routing/Dashboard';
import { useState } from 'react';
import { ProtectedRoute } from './Routing/ProtectedRoute';
import { PropDrilling } from './PropDrilling/PropDrilling';

import { ContextBook } from './PropDrilling/ContextBook';
import { ReducerCounter } from './Reducer/ReducerCounter';
import { UseRefHook } from './UseRefHook/UseRefHook';
import { Hero } from './Hero';
import ErrorBoundary from './ErrorBoundary';
function App() {
  var [user,setUser]=useState({fname:"",email:""});
  return (
    <div className="App">

      {/* <BrowserRouter>
      <Routes> */}
        {/* <Route path="/" element={<h1>This is  Home Component</h1>}/>
        <Route path="/main" element={<h1>This is  main Component</h1>}/>
        <Route path="/about" element={<h1>This is  About Component</h1>}/> */}


        {/* <Route path="/" element={<Main/>}>
            <Route path="/home" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/products" element={<Products/>}/>
            <Route path='/products/:productId' element={<SingleProduct />}/>
            <Route path="/login" element={<Login setUser={setUser}/>}/>
            {/* <Route path="/dashboard" element={<Dashboard user={user}/>}/> */}
            {/* <Route path="/dashboard" element={<ProtectedRoute user={user}>  <Dashboard user={user}/></ProtectedRoute> }/>

        </Route>
      </Routes>
      </BrowserRouter> */} 
      {/* <h1>Hello,World!</h1>
      <h3>Hello</h3> */}
      {/* <Greet></Greet>  this is Greet function (Greet Component) calling Statement 
      <Greeting></Greeting> */}
      {/* <Booklist></Booklist> */}
      {/* <BookList2></BookList2> */}
      {/* <BookList3></BookList3> */}
      {/* <UseStateData></UseStateData> */}
      {/* <UseStateData01></UseStateData01> */}
      {/* <UseStateCounter></UseStateCounter> */}
      {/* <UseStateArrayOfObjects></UseStateArrayOfObjects> */}
      {/* <UseEffect01></UseEffect01> */}
      {/* <UseEffectGithubUsers></UseEffectGithubUsers> */}
      {/* <ControlledInputForm></ControlledInputForm> */}
      {/* <MultipleInputForm></MultipleInputForm> */}
      {/* <PropDrilling></PropDrilling> */}
      {/* <UseContext></UseContext> */}
      {/* <ContextBook></ContextBook> */}
      {/* <ReducerCounter></ReducerCounter> */}
      {/* <UseRefHook></UseRefHook> */}
      {/* <Hero heroname="Joker"></Hero> */}
      <ErrorBoundary><Hero heroname="Joker"/></ErrorBoundary>
    </div>
  );
}
export default App;
var Greet=()=>{
  return(
        <div className='myclass'>
        <h1 style={{color:"red" ,textAlign:"center"}}>This is Arrow Function</h1>
        <h3>This is for Testing</h3>
        </div>
      )
}
var Greeting=function()
{
  return (<><h3>This is anonymous function </h3></>)
}
