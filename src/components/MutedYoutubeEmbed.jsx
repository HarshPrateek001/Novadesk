import React, { useEffect, useRef, useState } from 'react';

let ytApiPromise = null;

function loadYoutubeIframeApi() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const existingScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    const prevReady = window.onYouTubeIframeAPIReady;

    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      resolve(window.YT);
    };

    if (!existingScript) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

export function getMutedYoutubeEmbedUrl(youtubeId) {
  return `https://www.youtube.com/embed/${youtubeId}?si=RGFJMRFsg_LxY3F3&controls=0&mute=1&autoplay=1&playsinline=1&rel=0&enablejsapi=1`;
}

/**
 * Renders a strictly muted, autoplaying YouTube embed that loops seamlessly via the
 * YouTube IFrame Player API, deferred via IntersectionObserver until near viewport
 * so initial page load & Total Blocking Time stay fast.
 */
export default function MutedYoutubeEmbed({
  youtubeId,
  title,
  posterImage,
  posterFit = 'cover',
  loading = 'lazy',
  className,
  style,
}) {
  const hostRef = useRef(null);
  const iframeRef = useRef(null);
  const playerRef = useRef(null);
  const [inView, setInView] = useState(loading === 'eager');

  useEffect(() => {
    if (inView) return undefined;
    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [inView]);

  useEffect(() => {
    if (!inView) return undefined;
    let active = true;

    loadYoutubeIframeApi().then((YT) => {
      if (!active || !YT || !YT.Player || !iframeRef.current) return;
      try {
        playerRef.current = new YT.Player(iframeRef.current, {
          events: {
            onReady: (event) => {
              event.target.mute();
              event.target.playVideo();
            },
            onStateChange: (event) => {
              if (event.data === YT.PlayerState.ENDED) {
                event.target.seekTo(0, true);
                event.target.mute();
                event.target.playVideo();
              }
            },
          },
        });
      } catch {
        // Fallback: native iframe src already has mute=1&autoplay=1&controls=0
      }
    });

    return () => {
      active = false;
      if (playerRef.current && typeof playerRef.current.destroy === 'function') {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore cleanup errors on unmount
        }
      }
      playerRef.current = null;
    };
  }, [youtubeId, inView]);

  if (!inView) {
    return (
      <div
        ref={hostRef}
        className={className}
        style={{ width: '100%', height: '100%', background: '#070B22', ...style }}
        aria-label={title}
      >
        {posterImage ? (
          <img
            src={posterImage}
            alt={title}
            loading="lazy"
            decoding="async"
            style={{ width: '100%', height: '100%', objectFit: posterFit, display: 'block' }}
          />
        ) : null}
      </div>
    );
  }

  return (
    <iframe
      ref={iframeRef}
      src={getMutedYoutubeEmbedUrl(youtubeId)}
      title={title}
      loading={loading}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      className={className}
      style={style}
    />
  );
}
