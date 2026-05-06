import Image from "next/image";
import SimilarBlogCard from "./SimilarBlogCard";

const BlogDetails = ({ blog, similarBlogTerms }) => {
  const blogInfo = blog.data[0];

  const thumbnailSrc =
    blogInfo.thumbnail === false ||
    blogInfo.thumbnail === "false" ||
    !blogInfo.thumbnail
      ? "/images/placeholder.jpg"
      : blogInfo.thumbnail;

  // Function to shuffle the array randomly
  const shuffleArray = (array) => {
    return array.sort(() => Math.random() - 0.5);
  };

  // Get a shuffled array of similar blogs, and slice to get only the first 4
  const similarBlogs = shuffleArray(similarBlogTerms.data)
    .slice(0, 4)
    .map((post) => ({
      key: post.permalink,
      permalink: post.permalink,
      thumbnail: post.thumbnail,
      title: post.title,
      content: post.content,
      date: post.date,
      cat_name: post.category[0].cat_name,
      term_id: post.category[0].term_id,
    }));

  return (
    <section className="min-w-[320px] max-w-[1440px] mx-auto px-[1rem] sm:px-[5rem] py-8 font-outfit">
      <article className="w-full h-auto px-[1rem] sm:px-[4rem] lg:px-[8rem] py-8 flex flex-col justify-center items-center gap-4">
        <h1 className="text-3xl md:text-4xl font-bold">{blogInfo.title}</h1>
        <div className="flex justify-center items-center gap-8 w-full">
          <p className="text-xs text-gray-500 ">Posted {blogInfo.date}</p>
          <span className="text-xs px-2 py-1  bg-gray-100 rounded-full whitespace-nowrap">
            {blogInfo.category[0].cat_name}
          </span>
        </div>
        {/*   <div className="w-[300px] h-[300px] relative "> */}
        <div className="w-full h-[300px] lg:h-[400px] relative ">
          <Image
            src={thumbnailSrc}
            alt={blogInfo.title}
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            sizes="(min-width: 360px) 100vw"
          />
        </div>

        <div
          dangerouslySetInnerHTML={{ __html: blogInfo.content }}
          className="w-full h-auto blog-img"
        />
      </article>

      <aside className="border-t border-gray-200 pt-8">
        <div className="flex justify-between items-center mb-6 px-2">
          <h2 className="text-2xl font-bold">Similar blogs</h2>
        </div>
      </aside>

      <article className="grid grid-cols-[repeat(auto-fit,_minmax(280px,_1fr))] xl:grid-cols-[repeat(auto-fit,_minmax(500px,_1fr))] 1xl:grid-cols-[repeat(auto-fit,_minmax(600px,_1fr))] gap-6 w-full">
        {similarBlogs.map((blog) => (
          <SimilarBlogCard key={blog.id} {...blog} />
        ))}
      </article>
    </section>
  );
};

export default BlogDetails;
