// app/products/page.jsx  (Server Component by default)

import axios from "axios";

export default async function ProductsPage() {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/posts"
  );

  const products = response.data;

  return (
    <>
      <h1>Thanks God</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </>
  );
}
