import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";

export default function BlogPage() {
  const blogDir = path.join(process.cwd(), "content/blog");
  const files = fs.readdirSync(blogDir);

  const posts = files.map((fileName) => {
    const filePath = path.join(blogDir, fileName);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(fileContent);

    return {
      title: data.title,
      date: data.date,
      slug: fileName.replace(".md", ""),
    };
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>Blog</h1>
      {posts.map((post) => (
        <div key={post.slug} style={{ margin: "10px 0" }}>
          <Link href={`/blog/${post.slug}`}>
            {post.title}
          </Link>
          <p>{post.date}</p>
        </div>
      ))}
    </div>
  );
}
