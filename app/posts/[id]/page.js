import Link from "next/link";

export default async function PostDetails({ params }) {
  const { id } = await params;

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );

  const post = await res.json();

  return (
    <main>
      <h1>{post.title}</h1>

      <p>{post.body}</p>

      <Link href="/">Back to Home</Link>
    </main>
  );
}