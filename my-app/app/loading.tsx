// app/loading.tsx
export default function Loading() {
  return (
    <div className="p-6 animate-pulse">
      <div className="h-6 bg-gray-900 rounded w-1/3 mb-4" />
      <div className="h-4 bg-gray-900 rounded mb-2" />
      <div className="h-4 bg-gray-900 rounded mb-2" />
      <div className="h-4 bg-gray-900 rounded w-2/3" />
    </div>
  );
}
