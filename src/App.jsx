import './App.css'
import BookList from './Component/BookList'
import BooksForm from './Component/BooksForm'
import { useState } from 'react'

function App() {
  const [bookToEdit, setBookToEdit] = useState(null);

  const handelEdit = (book) => {
      // console.log(book);
      setBookToEdit(book);
  }
  const handelCancelEdit = (book) => {
      // console.log(book);
      setBookToEdit(null);
  }

  return (
    <>
      <BooksForm  bookToEdit={bookToEdit} onCancel={handelCancelEdit}/>
      <BookList onHandelEdit={handelEdit} />
      
      
    </>
  )
}

export default App
