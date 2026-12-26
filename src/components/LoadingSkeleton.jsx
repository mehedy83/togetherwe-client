export default function LoadingSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="card bg-base-100 shadow-xl p-4 space-y-4">
          <div className="skeleton h-48 w-full" />
          <div className="skeleton h-4 w-24" />
          <div className="skeleton h-6 w-3/4" />
          <div className="skeleton h-4 w-1/2" />
          <div className="skeleton h-10 w-32 ml-auto" />
        </div>
      ))}
    </div>
  );
}
