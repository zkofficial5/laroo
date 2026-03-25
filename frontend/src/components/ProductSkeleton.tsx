export const ProductSkeleton = () => {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-card border border-border/50">
      {/* Image Skeleton */}
      <div className="aspect-[4/5] bg-secondary/50 animate-shimmer" />
      
      {/* Content Skeleton */}
      <div className="p-4 space-y-3">
        {/* Rating */}
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-3.5 h-3.5 rounded bg-secondary/50 animate-shimmer" />
          ))}
        </div>
        
        {/* Title */}
        <div className="space-y-2">
          <div className="h-4 bg-secondary/50 rounded animate-shimmer w-3/4" />
          <div className="h-4 bg-secondary/50 rounded animate-shimmer w-1/2" />
        </div>
        
        {/* Price */}
        <div className="h-6 bg-secondary/50 rounded animate-shimmer w-1/3" />
      </div>
    </div>
  );
};
