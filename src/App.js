import React, { useState, useEffect, useCallback } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import BookGrid from './components/BookGrid';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [topBooks, setTopBooks] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showProgress, setShowProgress] = useState(false);

  const fetchTopBooks = useCallback(async () => {
    simulateProgress();
    try {
      const response = await new Promise((resolve) =>
        setTimeout(() => resolve(fetch('https://openlibrary.org/search.json?subject=fiction')), 2000)
      );
      const data = await response.json();
      setTopBooks(data.docs.slice(0, 10));
    } catch (error) {
      console.error('Error fetching top books:', error);
    } finally {
      setProgress(100);
      setTimeout(() => setShowProgress(false), 500);
    }
  }, []);

  useEffect(() => {
    fetchTopBooks();
  }, [fetchTopBooks]);

  const simulateProgress = () => {
    setShowProgress(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 5;
      });
    }, 300);
  };

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setIsSearching(false);
      setSearchResults([]);
      return;
    }
    setIsSearching(true);
    simulateProgress();
    try {
      const response = await fetch(`https://openlibrary.org/search.json?q=${query}`);
      const data = await response.json();
      setSearchResults(data.docs);
    } catch (error) {
      console.error('Error fetching data:', error);
      setProgress(0);
      setShowProgress(false);
    } finally {
      setProgress(100);
      setTimeout(() => {
        setProgress(0);
        setShowProgress(false);
      }, 1000);
    }
  };

  return (
    <div className="bg-dark text-white min-vh-100 d-flex flex-column">
      {showProgress && (
        <div className="progress fixed-top">
          <div
            className="progress-bar bg-info"
            role="progressbar"
            style={{ width: `${progress}%` }}
            aria-valuenow={progress}
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
        </div>
      )}
      <Header onSearch={handleSearch} />
      <main className="flex-grow-1 mt-5">
        {isSearching ? (
          <BookGrid books={searchResults} title="Search Results" />
        ) : (
          <BookGrid books={topBooks} title="Top 10 Books" />
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
