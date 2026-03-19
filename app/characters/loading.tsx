import { SkeletonGrid } from "@/components/SkeletonCard";

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="h-9 w-48 skeleton rounded-lg" />
      <div className="flex gap-4">
        <div className="flex-1 max-w-xl h-11 skeleton rounded-lg" />
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-16 h-8 skeleton rounded-full" />
          ))}
        </div>
      </div>
      <SkeletonGrid count={20} />
    </div>
  );
}
