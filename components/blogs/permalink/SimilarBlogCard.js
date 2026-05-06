import Image from "next/image";
import Link from "next/link";

const SimilarBlogCard = ({
  permalink,
  thumbnail,
  title,
  content,
  date,
  cat_name,
  term_id,
}) => {
  const thumbnailSrc =
    thumbnail === false || thumbnail === "false" || !thumbnail
      ? "/images/placeholder.jpg"
      : thumbnail;
  return (
    <>
      <Link
        href={{
          pathname: `/blogs/${permalink}`,
          query: {
            term_id: term_id,
          },
        }}
        className="font-outfit bg-white hover:bg-gray-200 shadow-sm border border-gray-300 rounded-lg cursor-pointer w-[280px] xl:w-[500px] 1xl:w-[600px] h-[373px] xl:h-[213px] flex flex-col xl:flex-row justify-around items-center xl:gap-x-4 justify-self-center p-4"
      >
        <div className="w-full xl:w-[180px] h-[180px] relative overflow-hidden">
          <Image
            src={thumbnailSrc}
            alt={title}
            fill
            style={{ objectFit: "cover" }}
            sizes="(min-width: 360px) 100vw"
          />
        </div>

        <aside className="w-full xl:w-[calc(100%-180px)] h-full flex flex-col justify-between items-start">
          <h2 className="text-lg font-semibold text-gray-900 line-clamp-1">
            {title}
          </h2>

          <div
            className="text-sm text-gray-600 w-auto h-[140px] xl:h-[100px] overflow-hidden"
            dangerouslySetInnerHTML={{
              __html:
                content.length > 220
                  ? content.substring(0, 220) + "..."
                  : content,
            }}
          />

          <div className="flex justify-between w-full h-[25px]">
            <p className="text-xs text-gray-500 overflow-hidden">
              Posted {date}
            </p>
            <span className="text-xs px-2 py-1 bg-gray-100 rounded-full whitespace-nowrap">
              {cat_name}
            </span>
          </div>
        </aside>
      </Link>
    </>
  );
};

export default SimilarBlogCard;
