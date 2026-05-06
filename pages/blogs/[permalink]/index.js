import BlogDetails from "@/components/blogs/permalink/BlogDetails";

const BlogDetailsPage = ({ blog, similarBlogTerms }) => {
  return (
    <>
      <BlogDetails blog={blog} similarBlogTerms={similarBlogTerms} />
    </>
  );
};

export default BlogDetailsPage;

export async function getServerSideProps(context) {
  const { permalink } = context.params;
  const { term_id } = context.query;
  console.log("term_id in getServerSideProps:", term_id);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_OLD_API_BASE}/get-blog?slug=${permalink}`
  );
  const resTerm = await fetch(
    `${process.env.NEXT_PUBLIC_OLD_API_BASE}/get-blog?category_id=${term_id}`
  );
  const blog = await res.json();
  const similarBlogTerms = await resTerm.json();
  return { props: { blog, similarBlogTerms } };
}
