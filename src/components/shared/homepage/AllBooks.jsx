
import {use} from 'react';

import BookCard from '../ui/BookCard';

const booksPromises = fetch("/booksData.json").then(res=>res.json())

 const AllBooks = () => {
    const books = use(booksPromises)
    console.log(books, "books")
  return (
  <div className="my-12 container mx-auto">
       <h2 className='font-bold text-3xl text-center'>Books</h2>
  
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10'>
          {books.map((book, ind)=> {
          return <BookCard key={ind} book={book}/>
      })}
        
    </div>
  </div>
  )
}
export default AllBooks;