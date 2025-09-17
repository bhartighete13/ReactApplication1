import React from 'react'
import { useState } from 'react';
import { bookinfo } from '../bookinfo';
import { useContext } from 'react';
import { createContext } from 'react';

var BookContainer=createContext();
export const ContextBook = () => {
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
        <BookContainer.Provider value={{removeBook,books}}>
             <List/>
        </BookContainer.Provider>
    </div>
  )
}

const List =()=>{
     var {books}= useContext(BookContainer);
    return(<>
    {books.map((book)=>{
    return ( <SingleBook book={book} />)
    })}
    </>)
}
const SingleBook=({book})=>{
    var {removeBook}= useContext(BookContainer);
    return(<>
    <h3>{book.id}</h3>
    <h3>{book.title}</h3>
    <img src={book.imgpath} alt="not found" width="100px" />
    <h3>{book.author}</h3>
    <button onClick={()=>{removeBook(book.id)}}>Remove Book</button>
    </>)
}