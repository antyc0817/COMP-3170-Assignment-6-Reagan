import React from "react";
import "./LoanedBooksList.css";

const LoanedBooksList = ({ loans, books }) => {
    // Format date for display
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
        });
    };

    if (loans.length === 0) {
        return (
            <div className='loaned-books-container'>
                <h2>Loaned Books</h2>
                <p className='no-loans-message'>
                    No books are currently on loan.
                </p>
            </div>
        );
    }

    // Filter out loans for books that no longer exist in the catalog
    const validLoans = loans.filter((loan) =>
        books.some((book) => book.id == loan.bookId)
    );

    if (validLoans.length === 0) {
        return (
            <div className='loaned-books-container'>
                <h2>Loaned Books</h2>
                <p className='no-loans-message'>
                    No books are currently on loan.
                </p>
            </div>
        );
    }

    return (
        <div className='loaned-books-container'>
            <h2>Loaned Books</h2>
            <div className='loaned-books-list'>
                {validLoans.map((loan) => {
                    const book = books.find((b) => b.id == loan.bookId);
                    return (
                        <div
                            key={loan.id}
                            className='loaned-book-item'>
                            <div className='loaned-book-info'>
                                <div className='loaned-book-field'>
                                    <span className='field-label'>
                                        Borrower Name:
                                    </span>
                                    <span className='field-value'>
                                        {loan.borrowerName}
                                    </span>
                                </div>
                                <div className='loaned-book-field'>
                                    <span className='field-label'>
                                        Book Title:
                                    </span>
                                    <span className='field-value'>
                                        {book ? book.title : "Unknown Book"}
                                    </span>
                                </div>
                                <div className='loaned-book-field'>
                                    <span className='field-label'>
                                        Due Date:
                                    </span>
                                    <span className='field-value due-date'>
                                        {formatDate(loan.dueDate)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default LoanedBooksList;
