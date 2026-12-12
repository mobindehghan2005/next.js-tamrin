import Link from "next/link";

export default async function Home() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  const posts = await res.json();

  return (
    <main>
      <h1>My Blog</h1>

      {posts.slice(0, 5).map((post) => (
        <article key={post.id}>
          <h2>
            <Link href={`/posts/${post.id}`}>
              {post.title}
            </Link>
          </h2>

          <p>{post.body.slice(0, 100)}...</p>
          <hr />
        </article>
      ))}
    </main>
  );
}