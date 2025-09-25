import React, { useState } from "react";

export default function CommentInput({ onSubmit, disabled = false }) {
    const [text, setText] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        const trimmed = text.trim();
        if (!trimmed) {
            setError("Please write a comment before submitting.");
            return;
        }
        if (trimmed.length > 500) {
            setError("Comment is too long (max 500 characters).");
            return;
        }
        setError("");
        onSubmit(trimmed);
        setText("");
    }

    return (
        <form className="comment-row" onSubmit={handleSubmit}>
            <input
                className="comment-input"
                placeholder="Write a comment..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                disabled={disabled}
                aria-label="Write a comment"
            />
            <button className="primary-btn" type="submit" disabled={disabled}>
                Comment
            </button>
            {error && <div className="field-error" role="alert">{error}</div>}
        </form>
    );
}
