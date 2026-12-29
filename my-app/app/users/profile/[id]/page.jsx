import Link from "next/link";

export default function OurProfile({ params }) {
  // const { id } = params;
  const id = 3;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-md">
        <h1 className="text-2xl font-semibold text-gray-800 mb-4">
          This is our profile
        </h1>

        <p className="text-gray-600 mb-6">
          User ID: <span className="font-medium text-gray-800">{id}</span>
        </p>

        <div className="flex gap-3">
          <Link
            href="/users"
            className="flex-1 text-center rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
          >
            Back to Users
          </Link>

          <Link
            href={`/users/profile/${id}`}
            className="flex-1 text-center rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
