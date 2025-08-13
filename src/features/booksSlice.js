
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    books: [
        {
            id: 1,
            title: 'Book title 1',
            author: 'Author MD Mehedi Hasan',
            price: 130,
            quantity: 20
        },
        {
            id: 2,
            title: 'Book title 2',
            author: 'Author Rana',
            price: 120,
            quantity: 10
        }
    ]
}

const booksSlice = createSlice({
    name: 'books',
    initialState,
    reducers: {
        deleteBook: (state, action) => {
            const id = action.payload;
            state.books = state.books.filter((book) => book.id !== id);
        },
        updateBook: (state, action) => {
            const {id, title, author, price, quantity} = action.payload;
            const book = state.books.find((book) => book.id === id);
            if(book) {
                book.title = title;
                book.author = author;
                book.price = price;
                book.quantity = quantity;
            }
        },

        addBook: (state, action) => {
            state.books.push(action.payload);
        }

    }
})

export const { deleteBook, addBook, updateBook } = booksSlice.actions

export default booksSlice.reducer









