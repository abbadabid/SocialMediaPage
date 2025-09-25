import React, { useEffect, useMemo, useState } from "react";
import CommentInput from "./CommentInput";
import ReplyItem from "./ReplyItem";

const STORAGE_KEY = "post_data_v1";

const defaultPost = {
    id: "post-1",
    author: "Name Surname",
    content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    createdAt: new Date().toISOString(),
    likes: 12,
    liked: false,
    replies: [
        {
            id: "r-1",
            author: "Name Surname",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
            likes: 2,
            liked: false,
        },
        {
            id: "Name Surname",
            author: "Bob",
            content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
            likes: 1,
            liked: false,
        },
    ],
};

function hydrate() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch (e) {
    }
    return defaultPost;
}

export default function Post() {
    const [post, setPost] = useState(() => hydrate());
    const [isSubmitting, setIsSubmitting] = useState(false);


    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(post));
        } catch (e) {
            console.warn("Failed to persist post:", e);
        }
    }, [post]);


    function togglePostLike() {
        setPost((p) => ({
            ...p,
            liked: !p.liked,
            likes: p.liked ? Math.max(0, p.likes - 1) : p.likes + 1,
        }));
    }


    function addReply(content) {
        if (!content || !content.trim()) return;
        setIsSubmitting(true);

        const newReply = {
            id: `r-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            author: "You",
            content: content.trim(),
            createdAt: new Date().toISOString(),
            likes: 0,
            liked: false,
        };


        setTimeout(() => {
            setPost((p) => ({
                ...p,
                replies: [newReply, ...p.replies],
            }));
            setIsSubmitting(false);
        }, 700);
    }

    function toggleReplyLike(replyId) {
        setPost((p) => ({
            ...p,
            replies: p.replies.map((r) =>
                r.id === replyId
                    ? { ...r, liked: !r.liked, likes: r.liked ? Math.max(0, r.likes - 1) : r.likes + 1 }
                    : r
            ),
        }));
    }





    const sortedReplies = useMemo(() => {
        const arr = [...post.replies];
        if (post.settings.sortMode === "top") {
            return arr.sort((a, b) => b.likes - a.likes || new Date(b.createdAt) - new Date(a.createdAt));
        }

        return arr.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }, [post.replies, post.settings.sortMode]);


    function handleViewData() {
        const toLog = {
            post: {
                id: post.id,
                author: post.author,
                content: post.content,
                createdAt: post.createdAt,
            },
            replies: post.replies,
            likesCount: post.likes,
            commentsCount: post.replies.length,
            settings: post.settings,
        };
        console.log("POST STATE (inspection):", toLog);

    }

    return (
        <article className="card">
            <div className="card-header">
                <div className="avatar" aria-hidden />
                <div className="meta">
                    <strong>{post.author}</strong>
                    <time className="muted" dateTime={post.createdAt}>
                        {new Date(post.createdAt).toLocaleString()}
                    </time>
                </div>

                <div className="header-actions">
                    <button
                        className="icon-btn"
                        aria-label="View data"
                        onClick={handleViewData}
                        title="View Data (logs state)"
                    >
                    </button>
                </div>
            </div>

            <p className="post-content">{post.content}</p>

            <div className="image-placeholder" aria-hidden>
            </div>

            <div className="controls-row">



                <div className="reply-info">
                    <span className="muted">{sortedReplies.length} replies</span>
                </div>
            </div>

            <CommentInput onSubmit={addReply} disabled={isSubmitting} />

            {isSubmitting && (
                <div className="loading-row" aria-live="polite">
                    <div className="skeleton-reply" />
                </div>
            )}

            <div className="replies-list" role="list" aria-label="Replies">
                {sortedReplies.map((r) => (
                    <ReplyItem
                        key={r.id}
                        reply={r}
                    />
                ))}
            </div>
        </article>
    );
}
