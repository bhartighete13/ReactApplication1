import React from 'react'
var bookinfo=[{title:"Ideas and Opinions",
    imgpath:"https://m.media-amazon.com/images/I/610jKE0mMlL._SY522_.jpg" , author:" Albert Einstein", gnere:"Biografi"},
    {
        title:"Savitribai Phule",
        imgpath:"https://m.media-amazon.com/images/I/71Dtgi9VIlL._SY425_.jpg" ,author:" by G. A. Ugale"
    },
    {
        title:"The World as I See It", imgpath:"https://m.media-amazon.com/images/I/81RViQwXYuL._SY522_.jpg",
    
        author:" Albert Einstein", gnere:"Biografi"

    }
]
export const BookList3 = () => {
  return (
    <div className='booklist'>
        {bookinfo.map((book)=>{
            var{title,imgpath,author,gnere}=book;
            
            return (<>
            {/* <Book3 title={title} imgpath={imgpath} author={author} gnere={gnere}></Book3> */}
            <Book3 {...book}></Book3>
            </>)

        })}

    </div>
    
  )
}
const Book3=(props)=>{
    var{title,imgpath,author,gnere}=props;
    return (
        <div className='book'>
        <h3>{title}</h3>
        <img src={imgpath} alt="not found" width="170px" height="200px"></img>
        <h3>{author}</h3>
        </div>)

}