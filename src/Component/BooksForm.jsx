import React, { use } from 'react'
import { useState } from 'react'
import { nanoid } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import { addBook } from '../features/booksSlice';
import { useEffect } from 'react';
import { updateBook } from '../features/booksSlice';

function BooksForm({bookToEdit, onCancel}) {
    const [book, setBook] = useState({
        title: '',
        author: '',
        price: '',
        quantity: ''

    });
    useEffect(() => {
        if(bookToEdit){
            setBook(bookToEdit);
        }
        
    }, [bookToEdit]);


    const dispatch = useDispatch();


const handelChange = (e) => {
    const {name, value} = e.target;
    setBook({...book, [name]: value});
}

const handelFormSubmit = (e) => {
    e.preventDefault();
    // console.log({...book, id: nanoid()});

    if(bookToEdit){
        dispatch(updateBook(book));
    }else{
        dispatch(addBook({...book, id: nanoid()}));
    }
    setBook({
        title: ' ',
        author: ' ',
        price: ' ',
        quantity: ' '
    });
}
  return (
    <div>
        <form  onSubmit={handelFormSubmit}>
            <h1>Book Form</h1>
            <input type="text" 
            name='title' 
            placeholder='Book title' required
            value={book.title}
            onChange={handelChange}
            
            />
            <input type="text" 
            name='author' 
            placeholder='Book author' required
            value={book.author}
            onChange={handelChange}
            />

            <input type="text" 
            name='price' 
            placeholder='Book price' required
            value={book.price}
            onChange={handelChange}
            />

            <input type="text" 
            name='quantity' 
            placeholder='Book quantity' required
            value={book.quantity}
            onChange={handelChange}
            />

            <button type='submit'>
                {bookToEdit ? "update Book" : "add Book"}
            </button>            
            {bookToEdit && <button onClick={onCancel}>cancel Book</button>}
        </form>

    </div>
  )
}

export default BooksForm;


