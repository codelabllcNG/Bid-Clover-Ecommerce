import AllCtx from "@/util-functions/allCtx";
import { useCartStore } from "@/a-store/zustandStore/cartStore";
import React, { useEffect, useRef, useState } from "react";
import { FaAngleDown, FaAngleLeft, FaAngleRight } from "react-icons/fa";
import secureLocalStorage from "react-secure-storage";

function Categories({ productsArray }) {
  const {
    setShowPlaceBidOverlay,
    catID,
    setShareBidOverlay,
    notificationOverlay,
    setNotificationOverlay,
    ongoingBids,
    showPlaceBidOverlay,
    buyNow,
    setTrendingBids,
    duplicatedTrendingBids,
    setOngoingBids,
    setSelectedBid,
    selectedBid,
    updateSelectedBid,
    setShowBuyNowOverlay,
    setCategories,
    categories,
    duplicatedOngoingBids,
    setDuplicatedOngoingBids,
    setBidType,
    setDuplicatedCategories,
    filterByCategory,
    triggerAlert,
    selectedCategory,
    updateCountdownOngoingBids,
    setSelectedCategory,
    setSelectedAuctionTab,
    updateOngoingBids,
    fetchingOngoingBids,
    setFetchingOngoingBids,
    user,
    setFilteredProducts,
  } = AllCtx();

  const scrollRef = useRef();

  const { categories: cats } = useCartStore((state) => state);

  console.log(cats);

  function scroll(value) {
    scrollRef.current.scrollLeft += value;
  }

  // //>Fetch categories
  useEffect(() => {
    async function fetchData() {
      try {
        // setLoginResponse("Please wait...");
        setFetchingCategories(true);
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_NEW_API_BASE}/get-category`,
          {
            headers: {
              "Content-Type": "application/json",
              usertoken: secureLocalStorage.getItem("userToken"),
              useremail: secureLocalStorage.getItem("user")?.email,
            },
          }
        );

        const data = await response.json();

        if (data.status === "fail") {
          // setLoginResponse(data.message);
          // console.log(data);
          console.log("An error occurred.");
          setFetchingCategories(false);
          return;
        }

        if (!response.ok) {
          // setLoginResponse("Something went wrong, retry!");
          // console.log(data);
          console.log("Response not OK");
          // console.log(data);
          setFetchingCategories(false);
          return;
        }
        // console.log(data);

        // return;

        setCategories(data.categories);
        setDuplicatedCategories(data.categories);

        setFetchingCategories(false);
      } catch (error) {
        // console.log(error);
        console.log("An error occurred.");
        // setLoginResponse("An error occurred, retry.");
        setFetchingCategories(false);
      }
    }
    fetchData();

    const intervalId = setInterval(() => {
      fetchData();
      // console.log("This code runs in an interval");
    }, 60000); // 10,000 milliseconds = 10 secs

    // Clear the interval when the component is unmounted
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  const [openCategory, setOpenCategory] = useState(false);
  // const [fetching, setFetching] = useState(false);
  const [fetchingCategories, setFetchingCategories] = useState(false);

  return (
    <div id="categories" className="mt-8 scroll-mt-56 w-full">
      <h3 className="font-bold sm:mb-5">Categories</h3>

      {/* //>   Mobile categories */}
      {/* <div className="mt-3 border border-pry-color rounded-md bg-[#eafff0] select-none  p-3  sm:hidden">
        <div
          onClick={() => {
            setOpenCategory(!openCategory);
            setSelectedCategory("All");
            filterByCategory({
              arrayToFilter: productsArray.slice(3),
              categoryName: "All",
              setArrayToFilter: setFilteredProducts,
            });
          }}
          className=" rounded-md flex justify-between items-center cursor-pointer "
        >
          {selectedCategory} <FaAngleDown className="w-6 h-6" />{" "}
        </div>
      </div> */}

      {/* horizontal design */}
      <div className="flex gap-4 overflow-x-auto py-4 rounded-lg shadow-md scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
        {/* All button */}
        <div
          onClick={() => {
            setSelectedCategory("All");
            filterByCategory({
              arrayToFilter: productsArray,
              categoryName: "All",
              setArrayToFilter: setFilteredProducts,
            });
          }}
          className="bg-pry-color text-[0.7rem] text-white h-20 min-w-28 grid place-items-center rounded-md shadow-lg cursor-pointer hover:bg-gray-700 transition duration-300"
        >
          All
        </div>
        {cats?.map((category) => (
          <div
            key={category.term_id}
            onClick={() => {
              setSelectedCategory(category.name);
              setOpenCategory(false);
              filterByCategory({
                arrayToFilter: productsArray,
                categoryName: category.name,
                setArrayToFilter: setFilteredProducts,
              });
            }}
            className="relative text-[0.7rem] text-white h-20 min-w-28 grid place-items-center rounded-md shadow-lg cursor-pointer hover:bg-gray-700 transition duration-300"
            style={{
              backgroundImage: `url(${category.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Gray overlay */}
            <div className="absolute inset-0 bg-gray-900 bg-opacity-50 rounded-md"></div>
            {/* Category name */}
            <span className="relative z-10">{category.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;
