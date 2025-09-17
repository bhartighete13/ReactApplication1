import React from 'react'
import myimag from "./images/ab.jfif"
var title="Ideas and Opinions"    ;
var imgpath="https://m.media-amazon.com/images/I/610jKE0mMlL._SY522_.jpg";
var author="by Albert Einstein.";
var sampleobj={uname:"Vijay",age:21};
var samplearr=[{uname:"Vijay",age:21},{uname:"Anuj",age:22},{uname:"Chinmay",age:21}]
const Booklist = () => {
  return (
    <div>
        <Book1></Book1>
    </div>
  )
}
export default Booklist;

const Book=()=>{
    return (<div>
            <h2>Ideas and Opinions</h2>
    <img src="https://m.media-amazon.com/images/I/610jKE0mMlL._SY522_.jpg" alt="notfound" width="170px"></img>
             <h5>by Albert Einstein.</h5> 

            </div>)
}
const Book1=()=>{
    return (<div>
        <h2>{title}</h2>
        <img src={imgpath} alt="not found" width="170px"/>
        {/* <img src="/apjabdulkalam.jfif"/> */}
        {/* <img src={myimag} alt="not found"/> */}
        <h3>{author}</h3>
        <h5>{50+10+20}</h5>
        <h4>{sampleobj.uname}---{sampleobj.age}</h4>
        <h4>{samplearr[0].uname}---{samplearr[0].age}</h4>
        <h4>{samplearr[1].uname}---{samplearr[1].age}</h4>
        <h4>{samplearr[2].uname}---{samplearr[2].age}</h4>
    </div>)
}