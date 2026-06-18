import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router"
import NewsCard from "../../components/NewsCard/NewsCard";

function CategoryNews() {
    const [categoryNews, setCategoryNews] = useState([]);
    const {id} = useParams();
    const data = useLoaderData()
    // console.log(data)
    useEffect(() =>{
        if(id == "0"){
            setCategoryNews(data);
            return;
        } else if(id == "1"){
            const filteredNews = data.filter(news => news.others.is_today_pick == true);
            setCategoryNews(filteredNews)
        } else {

            const filteredNews = data.filter(news => news.category_id == id);
            // console.log(filteredNews)
            setCategoryNews(filteredNews);
        }

    }, [data, id]);

  return (
    <div className="">
      <h1 className="font-semibold mb-5">Total <span className="text-secondary">{categoryNews.length}</span> News Found</h1>

      <div className="grid grid-cols-1 gap-5">
        {
            categoryNews.map(news => <NewsCard key={news.id} news={news}></NewsCard>)
        }
      </div>
    </div>
  )
}

export default CategoryNews