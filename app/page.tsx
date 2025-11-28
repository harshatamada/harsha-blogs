import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

export default async function HomePage() {
  const filePath = path.join(process.cwd(), "content/blog/first-post.md");
  const fileContent = fs.readFileSync(filePath, "utf-8");

  const { data, content } = matter(fileContent);
  const processedContent = await remark().use(html).process(content);
  const htmlContent = processedContent.toString();

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f5f7fa",
      padding: "40px"
    }}>
      <article style={{
        width: "100%",
        maxWidth: "850px",
        background: "#fff",
        padding: "40px",
        borderRadius: "16px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        fontFamily: "system-ui, sans-serif",
        lineHeight: "1.7"
      }}>
        <h1
  style={{
    fontSize: "40px",
    marginBottom: "16px",
    fontWeight: "900",
    background: "linear-gradient(90deg, #0070f3, #7928ca)",
    WebkitBackgroundClip: "text",
    color: "transparent",
    letterSpacing: "-1px",
  }}
>
  {data.title}
</h1>


        <p style={{
          fontSize: "14px",
          color: "#777",
          marginBottom: "25px"
        }}>
          {data.date}
        </p>

        <div
          style={{
            fontSize: "19px",
            color: "#333"
          }}
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </article>
    </main>
  );
}
