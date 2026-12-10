import React from 'react';
import { Link } from 'react-router-dom';

/**
 * RelatedPosts — Experion-inspired "More Blogs" full-bleed dark-overlay card grid.
 */
export function RelatedPosts({ posts = [], title = 'More Blogs' }) {
  if (!posts.length) return null;

  return (
    <section className="nd-exp-related" aria-label="More blogs">
      <div className="nd-exp-container">
        <div className="nd-exp-related-head">
          <h2 className="nd-exp-related-title">{title}</h2>
          <Link to="/blog" className="nd-exp-related-all">
            View all posts →
          </Link>
        </div>

        <div className="nd-exp-related-grid">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="nd-exp-related-card"
            >
              {post.coverImage && (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                  className="nd-exp-related-img"
                />
              )}
              <div className="nd-exp-related-overlay" aria-hidden="true" />
              <div className="nd-exp-related-content">
                <h3 className="nd-exp-related-card-title">{post.title}</h3>
                <div className="nd-exp-related-card-foot">
                  <span className="nd-exp-related-pill">
                    {post.category || 'Blog'}
                  </span>
                  <span className="nd-exp-related-arrow" aria-hidden="true">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RelatedPosts;
