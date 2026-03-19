export default function Loading() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="h-4 w-36 skeleton rounded mb-8" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image skeleton */}
        <div className="aspect-square skeleton rounded-2xl" />

        {/* Details skeleton */}
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="h-10 w-3/4 skeleton rounded-lg" />
            <div className="h-5 w-24 skeleton rounded" />
          </div>
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex gap-4">
                <div className="h-4 w-32 skeleton rounded" />
                <div className="h-4 w-40 skeleton rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
