import { useState, useRef, useMemo } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import BlogCard from "./BlogCard";
import Pagination from "./Pagination";

const BlogsHome = ({ categories, blogPosts }) => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const scrollRef = useRef();
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 20;

  const filters = [
    "All",
    ...categories.data.map((category) => category.cat_name),
  ];

  const scroll = (direction) => {
    const scrollAmount = 100;
    scrollRef.current.scrollLeft += direction * scrollAmount;
  };

  const blogPostData = blogPosts.data.map((post) => ({
    key: post.permalink,
    permalink: post.permalink,
    thumbnail: post.thumbnail,
    title: post.title,
    content: post.content,
    date: post.date,
    cat_name: post.category[0].cat_name,
    term_id: post.category[0].term_id,
  }));

  const filteredBlogs =
    selectedFilter === "All"
      ? blogPostData
      : blogPostData.filter((blog) => blog.cat_name === selectedFilter);

  const paginatedBlogs = useMemo(() => {
    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    return filteredBlogs.slice(indexOfFirstPost, indexOfLastPost);
  }, [filteredBlogs, currentPage]);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <section className="min-w-[320px] max-w-[1440px] w-full h-full mx-auto px-[1rem] sm:px-[5rem] py-8 bg-white font-outfit">
      <h1 className="text-3xl font-bold text-center mb-8">Blogs</h1>

      <div className="relative md:static">
        <button
          onClick={() => scroll(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-1 md:hidden bg-white rounded-full p-1 shadow-md"
          aria-label="Scroll left"
        >
          <FaChevronLeft className="w-5 h-5 text-gray-600" />
        </button>

        <button
          onClick={() => scroll(1)}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-1 md:hidden bg-white rounded-full p-1 shadow-md"
          aria-label="Scroll right"
        >
          <FaChevronRight className="w-5 h-5 text-gray-600" />
        </button>

        <aside
          ref={scrollRef}
          className="flex gap-2 mb-8 overflow-x-auto scrollbar-none md:flex-wrap md:justify-center px-8 md:px-1 py-2"
          style={{
            scrollBehavior: "smooth",
            WebkitOverflowScrolling: "touch",
            scrollSnapType: "x mandatory",
          }}
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                setSelectedFilter(filter);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap flex-shrink-0 scroll-snap-align-start ${
                filter === selectedFilter
                  ? "bg-[#487354] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </aside>
      </div>

      <article className="grid grid-cols-[repeat(auto-fit,_minmax(280px,_1fr))] xl:grid-cols-[repeat(auto-fit,_minmax(500px,_1fr))] 1xl:grid-cols-[repeat(auto-fit,_minmax(600px,_1fr))] gap-6 w-full">
        {paginatedBlogs.map((blogPostData) => (
          <BlogCard
            key={blogPostData.permalink}
            permalink={blogPostData.permalink}
            thumbnail={blogPostData.thumbnail}
            title={blogPostData.title}
            content={blogPostData.content}
            date={blogPostData.date}
            cat_name={blogPostData.cat_name}
            term_id={blogPostData.term_id}
          />
        ))}
      </article>

      <div className="mt-8 flex justify-center">
        <Pagination
          postsPerPage={postsPerPage}
          totalPosts={filteredBlogs.length}
          paginate={paginate}
          currentPage={currentPage}
        />
      </div>
    </section>
  );
};

export default BlogsHome;
