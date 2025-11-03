import React from "react";
import "./Book.css";

function Book({ image, title, author, selected, onSelect, isOnLoan }) {
    return (
        <div
            className={`book${selected ? " selected" : ""}${
                isOnLoan ? " on-loan" : ""
            }`}
            onClick={onSelect}>
            <img
                className='book__img'
                src={image}
                alt={title}
            />
            {isOnLoan && <div className='book__loan-badge'>ON LOAN</div>}
            <h2 className='book__title'>{title}</h2>
            <div className='book__by'>BY</div>
            <h3 className='book__author'>{author}</h3>
        </div>
    );
}

export default Book;
