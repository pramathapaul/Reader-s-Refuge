import React from 'react';

function BookGrid({ books, title }) {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">{title}</h2>
      {books.length === 0 ? (
        <p className="text-center">No books found.</p>
      ) : (
        <div className="row">
          {books.map((book) => (
            <div className="col-md-4 mb-4" key={book.key}>
              <div className="card h-100 shadow-sm bg-secondary text-white">
                <img
                  src={
                    book.cover_i
                      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
                      : 'https://via.placeholder.com/150'
                  }
                  className="card-img-top"
                  alt={book.title || 'Book Cover'}
                />
                <div className="card-body">
                  <h5 className="card-title">{book.title || 'Untitled'}</h5>
                  <p className="card-text">
                    <strong>Author(s):</strong> {book.author_name?.join(', ') || 'Unknown'}
                  </p>
                  <p className="card-text">
                    <strong>First Published:</strong> {book.first_publish_year || 'N/A'}
                  </p>
                  <a
                    href={`https://openlibrary.org${book.key}`}
                    className="btn btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get this Book
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookGrid;
