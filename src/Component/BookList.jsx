import React from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { deleteBook } from '../features/booksSlice'


function BookList({onHandelEdit}) {
    const books = useSelector((state) => {
    console.log(state.booksR.books);
    return state.booksR.books;
});

const dispatch = useDispatch();

const handelClick = (id) => {
    // console.log(id);
    dispatch(deleteBook(id))
}
const handelEdit = (book) => {
    onHandelEdit(book)
}

  return (
    <div>
        <h1>Book List</h1>
        {books && books.length > 0 ? 
            <ul>
                {
                    books.map((book) => {
                        return (
                        
                        <li key={book.id}>
                            {book.title} By {book.author} - ${book.price} Book quantity- {book.quantity}
                            <button onClick={() => handelClick(book.id)}>delete button</button>
                            <button onClick={() => handelEdit(book)}>edit</button>
                        </li>
                        )
                    })
                }
            </ul> 
            : 
            <p>No books found</p>
        }
    </div>
  )
}

export default BookList