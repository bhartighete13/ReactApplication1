import React from 'react'
import { bookinfo } from '../bookinfo';
import { useState } from 'react';
export const UseStateArrayOfObjects = () => {
    var[books,setBooks]=useState(bookinfo);
    var deleteAllBooks=()=>{
        setBooks([])
    }
    var addAllBooks=()=>{
        setBooks(bookinfo);
    }

    var removeBook=(id)=>{
        var balanceBooks=books.filter((book)=>{
            return book.id!==id;
        })
        setBooks(balanceBooks);

    }
  return (
    <div>
{books.length!=0?<button onClick={deleteAllBooks}>Delete All Books</button>
:<button onClick={addAllBooks}>Add All Books</button>}
        <table>
            <thead>
                <tr>
                    <th>Book Id</th>
                    <th>Book Title</th>
                    <th>Book Image</th>
                    <th>Book Author</th>
                </tr>
            </thead>
            <tbody>
                {books.map((book)=>{
                    var{id,title,imgpath,author}=book;
                    return(
                        <tr>
                            <td>{id}</td>
                            <td>{title}</td>
                            <td><img src={imgpath} alt="not found" width="100px" height="100px"  ></img></td>
                            <td>{author}</td>
                            <button onClick={()=>{removeBook(id)}}>Remove Book</button>
                        </tr>
                    )

                })}
            </tbody>
        </table>
    </div>
  )
}
