import React, { useState } from "react";
import "./LoanForm.css";

const LoanForm = ({ books, onCreateLoan }) => {
    const [borrower, setBorrower] = useState("");
    const [selectedBookId, setSelectedBookId] = useState("");
    const [loanPeriod, setLoanPeriod] = useState(1);

    // Get available books (not on loan) - ensures a book cannot be loaned to more than 1 person
    const availableBooks = books.filter((book) => !book.onLoan);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (
            borrower.trim() &&
            selectedBookId &&
            loanPeriod >= 1 &&
            loanPeriod <= 4
        ) {
            onCreateLoan({
                borrowerName: borrower.trim(),
                bookId: Number(selectedBookId),
                loanPeriod: parseInt(loanPeriod),
            });
            // Reset form
            setBorrower("");
            setSelectedBookId("");
            setLoanPeriod(1);
        }
    };

    // If all books are loaned, show message instead of form
    if (books.length === 0) {
        return (
            <div className='loan-form-container'>
                <h2>Create Book Loan</h2>
                <p className='all-books-loaned-message'>
                    No books available in the catalog. Please add books first.
                </p>
            </div>
        );
    }

    if (availableBooks.length === 0) {
        return (
            <div className='loan-form-container'>
                <h2>Create Book Loan</h2>
                <p className='all-books-loaned-message'>
                    All books are currently on loan. Please wait for a book to
                    be returned before creating a new loan.
                </p>
            </div>
        );
    }

    return (
        <div className='loan-form-container'>
            <h2>Create Book Loan</h2>
            <form
                onSubmit={handleSubmit}
                className='loan-form'>
                <div className='form-field'>
                    <label htmlFor='borrower'>Borrower Name:</label>
                    <input
                        type='text'
                        id='borrower'
                        value={borrower}
                        onChange={(e) => setBorrower(e.target.value)}
                        placeholder='Enter borrower name'
                        required
                    />
                </div>

                <div className='form-field'>
                    <label htmlFor='bookSelect'>Select Book:</label>
                    <select
                        id='bookSelect'
                        value={selectedBookId}
                        onChange={(e) => setSelectedBookId(e.target.value)}
                        required>
                        <option value=''>Choose a book...</option>
                        {availableBooks.map((book) => (
                            <option
                                key={book.id}
                                value={book.id}>
                                {book.title} by {book.author}
                            </option>
                        ))}
                    </select>
                </div>

                <div className='form-field'>
                    <label htmlFor='loanPeriod'>Loan Period (weeks):</label>
                    <input
                        type='number'
                        id='loanPeriod'
                        value={loanPeriod}
                        onChange={(e) => setLoanPeriod(e.target.value)}
                        min='1'
                        max='4'
                        required
                    />
                </div>

                <button
                    type='submit'
                    className='submit-loan-button'>
                    Create Loan
                </button>
            </form>
        </div>
    );
};

export default LoanForm;
