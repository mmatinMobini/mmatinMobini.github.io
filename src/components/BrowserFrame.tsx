interface BrowserFrameProps {
  url: string;
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

/** A real screenshot presented inside a quiet browser chrome. */
export function BrowserFrame({
  url,
  src,
  alt,
  className,
  loading = 'lazy',
  fetchPriority = 'auto',
}: BrowserFrameProps) {
  return (
    <div className={`browser${className ? ` ${className}` : ''}`}>
      <div className="browser__bar" aria-hidden="true">
        <span className="browser__dots">
          <span />
          <span />
          <span />
        </span>
        <span className="browser__url">{url}</span>
        <span className="browser__spacer" />
      </div>
      <div className="browser__media">
        <img
          src={src}
          alt={alt}
          width={1440}
          height={900}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
        />
      </div>
    </div>
  );
}
