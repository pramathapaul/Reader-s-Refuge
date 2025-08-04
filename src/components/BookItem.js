import React from 'react';
import './BookItem.css';

const BookItem = ({ book }) => {
  return (
    <div className="book-item">
      <h3 className="book-title">{book.title}</h3>
      <p className="book-author">Author: {book.author_name?.join(', ') || 'Unknown'}</p>
      <p className="book-year">First Published: {book.first_publish_year || 'N/A'}</p>
    </div>
  );
};

export default BookItem;
