import React, {useContext, useState } from 'react'
import { useLoaderData, useParams } from 'react-router';
import{BookContext} from '../../context/BookContext';


// const booksPromises = fetch("/booksData.json").then(res=>res.json())

 const BookDetails = () => {
    const {bookId:bookParamsId} = useParams()
    // console.log(bookParamsId, "bookParamsId")

   const books = useLoaderData();
    // console.log(books, "books")

    const expectedBook = books.find(book => book.bookId == bookParamsId);

    // console.log(expectedBook,"expectedBook")
    const {
        bookId, 
        bookName, 
        author,
        image,
        review,
        totalPages,
        rating, 
        category,
        tags,
        publisher, 
        yearOfPublishing 
    }  = expectedBook;

    const {handleMarkAsRead, handleWishList, wishList} = useContext(BookContext);


  return <div className="grid lg:grid-cols-2 bg-base-100 shadow-lg container mx-auto mt-[52px] gap-10">
  <figure className='w-full flex py-20 items-center justify-center bg-gray-100 rounded-xl'>
    <img
      src={image}
      alt={bookName} 
      className='h-[400px] '
      />
  </figure>
  <div className="card-body space-y-4">
    <h2 
       className="card-title text-3xl font-bold">
        {bookName}
    </h2>

    <h2 
       className="card-title text-xl font-semibold">
        By :  {author}
    </h2>

    <p 
        className='py-2 border-y border-gray-200 font-semibold text-xl'>
        {category}
    </p>

    <p 
        className='text-lg'>
        <span className='font-bold text-xl'>
            Review :
        </span>
        {review}
    </p>
     
    <div className="flex items-center gap-4 text-xl"> <span className='font-bold'>Tag</span> 
        {tags.map((tag,ind) => (

        <div key={ind} className="badge text-green-500 bg-green-100 font-bold ">
       # {tag}
        </div>

    ))}
   </div>

    <div className=" border-t border-gray-200 space-y-4 pt-4 text-xl">
            <div className="flex fustify-between items-center gap-12">
                <span>Number of Pages : </span>
                <span className='font-bold'>{totalPages}</span>
             </div>

            <div className="flex fustify-between items-center gap-31">
                <span>Publisher :</span>
                <span className='font-bold'>{publisher}</span>
            </div>

            <div className="flex fustify-between items-center gap-10">
                <span>Year of Publication :</span>
                <span className='font-bold'>{yearOfPublishing}</span>
            </div>

            <div className="flex fustify-between items-center gap-37">
                <span>Rating : </span>
                <span className='font-bold'>{rating}</span>
            </div>

        <div className="flex items-center gap-4 pt-8">
            <button className="btn text-xl font-semibold rounded-lg " 
            onClick={()=> handleMarkAsRead(expectedBook)}
            >
                Read
           </button>

            <button className="btn btn-primary  text-xl font-semibold rounded-lg" onClick={()=> handleWishList (expectedBook)}>
                Wishlist
            </button>

        </div>

    </div>
  </div>
</div>
}
export default BookDetails;