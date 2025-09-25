import React from "react";

export default function ReplyItem({ reply, onToggleLike, onDelete }) {
    return (
        <div className="reply" role="listitem">
            <div className="reply-left">
                <div className="avatar avatar-sm" aria-hidden />
            </div>
            <div className="reply-body">
                <div className="reply-meta">
                    <strong>{reply.author}</strong>
                    <time className="muted" dateTime={reply.createdAt}>
                        {new Date(reply.createdAt).toLocaleString()}
                    </time>
                </div>
                <div className="reply-content">{reply.content}</div>
            </div>
        </div>
    );
}
