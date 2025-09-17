import React from 'react'
import { bookinfo } from '../bookinfo'
import { useState } from 'react';
export const PropDrilling = () => {
var[books,setBooks]=useState(bookinfo);
console.log(books);
var removeBook =(id)=>{
var remaingBooks=books.filter((book)=>{
    return book.id!==id;
})
setBooks(remaingBooks);
}
return (
    <div>
        <List books={books} removeBook={removeBook}/>
    </div>
)
}
const List =({books,removeBook})=>{
    return(<>
    {books.map((book)=>{
    return ( <SingleBook book={book} removeBook={removeBook} />)
    })}
    </>)
}
const SingleBook=({book,removeBook})=>{
    return(<>
    <h3>{book.id}</h3>
    <h3>{book.title}</h3>
    <img src={book.imgpath} alt="not found" width="100px" />
    <h3>{book.author}</h3>
    <button onClick={()=>{removeBook(book.id)}}>Remove Book</button>
    </>)
}
