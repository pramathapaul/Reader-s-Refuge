import React from 'react';
import BookItem from './BookItem';

const BookList = ({ books }) => {
  return (
    <div className="book-list">
      {books.map((book) => (
        <BookItem key={book.key} book={book} />
      ))}
    </div>
  );
};

export default BookList;
