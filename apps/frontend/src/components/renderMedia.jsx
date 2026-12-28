import React, { useEffect, useRef, useState } from 'react';

const VIDEO_EXTS = ['.mp4', '.webm', '.mov'];
const PROD_ORIGIN = 'https://promogames.in';
const PROD_HOSTS = new Set(['promogames.in', 'www.promogames.in']);

export function isVideoUrl(url) {
  if (!url) return false;
  const lower = String(url).split('?')[0].toLowerCase();
  return VIDEO_EXTS.some((ext) => lower.endsWith(ext));
}

// Uploaded media is stored as a relative "/uploads/..." path, which only
// resolves on promogames.in itself. On any other host (preview / staging /
// local) that path 404s, so point it at production instead. Absolute URLs,
// data:/blob: URLs and non-upload relative paths are left untouched.
export function normalizeMediaUrl(url) {
  if (!url || typeof url !== 'string') return url;
  const trimmed = url.trim();
  if (!trimmed) return trimmed;
  if (/^(data|blob):/i.test(trimmed)) return trimmed;

  // Absolute production URL over http -> https (avoids mixed-content blocks).
  const absProd = trimmed.match(/^http:\/\/(www\.)?promogames\.in(\/.*)?$/i);
  if (absProd) return `${PROD_ORIGIN}${absProd[2] || ''}`;
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('//')) return trimmed;

  const path = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  if (!path.startsWith('/uploads/')) return trimmed;

  const host = typeof window !== 'undefined' ? window.location.hostname : '';
  if (PROD_HOSTS.has(host)) return path;
  return `${PROD_ORIGIN}${path}`;
}

function MediaImage({ src, style, imgProps }) {
  const [failed, setFailed] = useState(false);
  const loadedNotified = useRef(null);
  useEffect(() => { setFailed(false); }, [src]);
  if (failed) return null; // hide gracefully: no broken-image icon / grey box

  const { onError, onLoad, fetchPriority, loading, ...rest } = imgProps || {};
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      loading={loading || 'lazy'}
      decoding="async"
      ref={(el) => {
        if (!el) return;
        if (fetchPriority) el.setAttribute('fetchpriority', fetchPriority);
        // Already-cached image may finish before onLoad is attached.
        if (el.complete && el.naturalWidth > 0 && onLoad && loadedNotified.current !== src) {
          loadedNotified.current = src;
          onLoad();
        }
      }}
      onLoad={onLoad}
      onError={(e) => { setFailed(true); if (onError) onError(e); }}
      style={{ background: 'transparent', color: 'transparent', ...style }}
      {...rest}
    />
  );
}

function MediaVideo({ src, style, videoProps }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => { setFailed(false); }, [src]);
  if (failed) return null;

  const { onError, ...rest } = videoProps || {};
  return (
    <video
      src={src}
      autoPlay
      muted
      loop
      playsInline
      controls={false}
      preload="metadata"
      poster="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
      onError={(e) => { setFailed(true); if (onError) onError(e); }}
      style={{ display: 'block', fontSize: 0, lineHeight: 0, background: 'transparent', ...style }}
      {...rest}
    />
  );
}

// Renders an <img> for images/gifs and a <video> for mp4/webm/mov.
// Video plays muted+looped+auto for background-style UX (unmute handled by caller if needed).
// Third arg is passed through to the underlying element: for images it can
// carry loading/fetchPriority/onLoad/onError, for videos preload/onError/etc.
// Broken media renders nothing instead of a grey broken-image box.
export function renderMedia(url, style = {}, mediaProps = {}) {
  if (!url) return null;
  const src = normalizeMediaUrl(url);
  if (isVideoUrl(src)) {
    return <MediaVideo src={src} style={style} videoProps={mediaProps} />;
  }
  return <MediaImage src={src} style={style} imgProps={mediaProps} />;
}

export default renderMedia;
