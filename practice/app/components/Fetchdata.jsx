// app/products/page.jsx (Server Component)

import axios from "axios";

export default async function ProductsPage() {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/posts"
  );

  const products = response.data;

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <section className="mx-auto max-w-6xl">
        <h1 className="mb-10 text-center text-4xl font-bold text-gray-800">
          Products
        </h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article
              key={p.id}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
            >
              <span className="mb-2 inline-block text-sm font-semibold text-indigo-600">
                Product #{p.id}
              </span>

              <h2 className="text-lg font-medium text-gray-800 line-clamp-2">
                {p.title}
              </h2>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
