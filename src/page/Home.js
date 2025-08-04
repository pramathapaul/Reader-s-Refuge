import React, { useState, useEffect } from 'react';
import BookGrid from '../components/BookGrid';
import Spinner from '../components/Spinner';

function Home() {
  const [topBooks, setTopBooks] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchTopBooks();
  }, []);

  const fetchTopBooks = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://openlibrary.org/search.json?subject=fiction');
      const data = await response.json();
      setTopBooks(data.docs.slice(0, 10));
    } catch (error) {
      console.error('Error fetching top books:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (query) => {
    if (!query) {
      setIsSearching(false);
      setSearchResults([]);
      return;
    }
    setIsSearching(true);
    setIsLoading(true);
    try {
      const response = await fetch(`https://openlibrary.org/search.json?q=${query}`);
      const data = await response.json();
      setSearchResults(data.docs);
    } catch (error) {
      console.error('Error fetching search results:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-dark text-white min-vh-100 d-flex flex-column align-items-center">
      {isLoading && <Spinner />}
      <main className="flex-grow-1 w-100">
        {!isSearching ? (
          <BookGrid books={topBooks} title="Top 10 Books" />
        ) : (
          <BookGrid books={searchResults} title="Search Results" />
        )}
      </main>
    </div>
  );
}

export default Home;
