import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "./NewsCard";

const CategoryNews = () => {
  const [categoryNews, setCategoryNews] = useState([]);
  const { id } = useParams(); //string value
  // console.log(id);
  const data = useLoaderData();
  // console.log(id, data);

  useEffect(() => {
    if (id == "0") {
      setCategoryNews(data);
      return;
    } else if (id == "1") {
      const filteredNews = data.filter(
        (news) => news.others.is_today_pick == true
      );
      setCategoryNews(filteredNews);
    } else {
      const filteredNews = data.filter((news) => news.category_id == id);
      setCategoryNews(filteredNews);

      // console.log(filteredNews);
    }
  }, [data, id]);
  return (
    <div>
      <p className="font-bold text-lg">
        Total: {categoryNews.length} News Found
      </p>

      <div className="grid grid-cols-1 gap-5 mt-8">
     
         {
          categoryNews.map(news => 
          <NewsCard key={news.id} news={news}></NewsCard>)
         }
       
      </div>
    </div>
  );
};

export default CategoryNews;
