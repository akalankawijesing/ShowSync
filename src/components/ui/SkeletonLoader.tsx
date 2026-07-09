'use client';

export function CardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--warm-white)', boxShadow: 'var(--shadow-card)' }}>
      {/* Image placeholder */}
      <div className="h-44 shimmer" />
      <div className="p-4 space-y-3">
        {/* Badge */}
        <div className="h-5 w-20 rounded-full shimmer" />
        {/* Title */}
        <div className="h-5 w-3/4 rounded-lg shimmer" />
        {/* Subtitle */}
        <div className="h-4 w-1/2 rounded-lg shimmer" />
        {/* Description */}
        <div className="space-y-1.5">
          <div className="h-3.5 w-full rounded shimmer" />
          <div className="h-3.5 w-5/6 rounded shimmer" />
        </div>
        {/* Button */}
        <div className="h-10 w-full rounded-xl shimmer mt-2" />
      </div>
    </div>
  );
}

export function HighlightSkeleton() {
  return (
    <div className="masonry-item">
      <div
        className="rounded-2xl overflow-hidden shimmer"
        style={{ height: `${Math.floor(Math.random() * 80) + 160}px` }}
      />
    </div>
  );
}

export function EventListSkeleton() {
  return (
    <div className="space-y-4 px-4 py-2">
      {[0, 1, 2].map((i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export function HighlightGridSkeleton() {
  return (
    <div className="masonry-grid px-4">
      {[140, 200, 160, 220, 180, 150].map((h, i) => (
        <div key={i} className="masonry-item">
          <div
            className="rounded-2xl shimmer"
            style={{ height: `${h}px` }}
          />
        </div>
      ))}
    </div>
  );
}
