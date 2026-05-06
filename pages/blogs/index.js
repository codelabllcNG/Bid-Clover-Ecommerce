import BlogsHome from "@/components/blogs/BlogsHome";

const BlogPage = ({ categories, blogPosts }) => {
  return (
    <>
      <BlogsHome blogPosts={blogPosts} categories={categories} />
    </>
  );
};

export default BlogPage;

export async function getServerSideProps() {
  const resB = await fetch(`${process.env.NEXT_PUBLIC_OLD_API_BASE}/get-blog`);
  const resC = await fetch(
    `${process.env.NEXT_PUBLIC_OLD_API_BASE}/get-blog-category`
  );
  const categories = await resC.json();
  const blogPosts = await resB.json();
  return { props: { categories, blogPosts } };
}
