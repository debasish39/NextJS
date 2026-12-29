// app/page.jsx

async function getData() {
  const res = await fetch("http://localhost:3000/api/blog/posts", {
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store", // important for dev
  });

  const posts = await res.json();
  console.log(posts)
  return posts;
}

export default async function Home() {
  const allPosts = await getData();

  return (
    <main>
      <h1>Thanks God</h1>

      {allPosts.Data.map((post) => (
        <div key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      ))}
    </main>
  );
}
