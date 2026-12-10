import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate, formatReadTime } from '../../utils/blogSeo.js';

function getInitials(name = '') {
  return name
    .split(' ')
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function BlogAuthorSplitCard({ author, publishDate, readTime }) {
  if (!author) return null;

  return (
    <div className="nd-exp-author-panel">
      {author.bio && <p className="nd-exp-author-bio">{author.bio}</p>}
      <div className="nd-exp-author-divider" aria-hidden="true" />
      <div className="nd-exp-author-row">
        <div className="nd-exp-author-avatar">
          {author.avatar ? (
            <img src={author.avatar} alt={author.name} loading="eager" />
          ) : (
            <span>{getInitials(author.name)}</span>
          )}
        </div>
        <div className="nd-exp-author-meta">
          <div className="nd-exp-author-name">{author.name}</div>
          {author.role && <div className="nd-exp-author-role">{author.role}</div>}
          <div className="nd-exp-author-stats">
            {publishDate && (
              <time dateTime={publishDate}>{formatDate(publishDate)}</time>
            )}
            {publishDate && readTime ? <span aria-hidden="true">·</span> : null}
            {readTime ? <span>{formatReadTime(readTime)}</span> : null}
          </div>
          <Link to="/blog" className="nd-exp-author-link">
            See other posts →
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * BlogHero — Experion-inspired dark royal-blue editorial hero for single blog posts.
 */
export function BlogHero({ blog }) {
  return (
    <header className="nd-exp-hero">
      <div className="nd-exp-glow" aria-hidden="true" />
      <div className="nd-exp-container">
        <Link to="/blog" className="nd-exp-back">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          <span>Back</span>
        </Link>

        <h1 className="nd-exp-title">{blog.title}</h1>

        <div className="nd-exp-hero-grid">
          <div className="nd-exp-cover-wrap">
            {blog.coverImage ? (
              <img
                src={blog.coverImage}
                alt={blog.title}
                loading="eager"
                decoding="async"
                className="nd-exp-cover-img"
              />
            ) : (
              <div className="nd-exp-cover-fallback">
                <span>{blog.category || 'NovaDesk Blog'}</span>
              </div>
            )}
            <span className="nd-exp-cover-badge">{blog.category || 'Blog'}</span>
          </div>

          <div className="nd-exp-hero-author-desktop">
            <BlogAuthorSplitCard
              author={blog.author}
              publishDate={blog.publishDate}
              readTime={blog.readTime}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default BlogHero;
