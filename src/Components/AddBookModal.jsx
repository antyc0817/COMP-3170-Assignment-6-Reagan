import React, { useState, useEffect } from "react";
import "./AddBookModal.css";

const AddBookModal = ({ isOpen, onClose, onAddBook, bookToEdit }) => {
    if (!isOpen) return null;

    const [title, setTitle] = useState(bookToEdit?.title || "");
    const [author, setAuthor] = useState(bookToEdit?.author || "");
    const [publisher, setPublisher] = useState(bookToEdit?.publisher || "");
    const [year, setYear] = useState(bookToEdit?.year || "");
    const [language, setLanguage] = useState(bookToEdit?.language || "");
    const [pages, setPages] = useState(bookToEdit?.pages || "");
    const [url, setUrl] = useState(bookToEdit?.url || "");

    useEffect(() => {
        if (bookToEdit) {
            setTitle(bookToEdit.title || "");
            setAuthor(bookToEdit.author || "");
            setPublisher(bookToEdit.publisher || "");
            setYear(bookToEdit.year || "");
            setLanguage(bookToEdit.language || "");
            setPages(bookToEdit.pages || "");
            setUrl(bookToEdit.url || "");
        }
    }, [bookToEdit]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const newBook = {
            id: bookToEdit ? bookToEdit.id : Date.now(),
            title,
            author,
            publisher,
            year,
            language,
            pages,
            url,
            selected: false,
        };
        onAddBook(newBook);
        setTitle("");
        setAuthor("");
        setPublisher("");
        setYear("");
        setLanguage("");
        setPages("");
        setUrl("");
        onClose();
    };

    return (
        <div
            className='modal-overlay'
            onClick={onClose}>
            <div
                className='modal-wrapper'
                onClick={(e) => e.stopPropagation()}>
                <div className='modal-content'>
                    <button
                        className='close-button'
                        onClick={onClose}>
                        ✖
                    </button>
                    <h2>Enter the book information</h2>
                    <form onSubmit={handleSubmit}>
                        <div>
                            <label>Title:</label>
                            <input
                                type='text'
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder='Title'
                            />
                        </div>
                        <div>
                            <label>Author:</label>
                            <input
                                type='text'
                                value={author}
                                onChange={(e) => setAuthor(e.target.value)}
                                placeholder='Author'
                            />
                        </div>
                        <div>
                            <label>Publisher:</label>
                            <input
                                type='text'
                                value={publisher}
                                onChange={(e) => setPublisher(e.target.value)}
                                placeholder='Publisher'
                            />
                        </div>
                        <div>
                            <label>Publication Year:</label>
                            <input
                                type='text'
                                value={year}
                                onChange={(e) => setYear(e.target.value)}
                                placeholder='Publication Year'
                            />
                        </div>
                        <div>
                            <label>Language:</label>
                            <input
                                type='text'
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                                placeholder='Language'
                            />
                        </div>
                        <div>
                            <label>Pages:</label>
                            <input
                                type='text'
                                value={pages}
                                onChange={(e) => setPages(e.target.value)}
                                placeholder='Pages'
                            />
                        </div>
                        <div>
                            <label>URL (Book Cover):</label>
                            <input
                                type='text'
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                placeholder='Book Cover URL'
                            />
                        </div>
                        <button type='submit'>Submit</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddBookModal;
