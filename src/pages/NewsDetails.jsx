import { useLoaderData, useParams } from "react-router"
import Header from "../components/Header/Header"
import RightAside from "../components/HomeLayout/RightAside"
import NewsDetailsCard from "../components/NewsCard/NewsDetailsCard"
import { useEffect, useState } from "react"

function NewsDetails() {
    const [news, setNews] = useState({});
    const data = useLoaderData();
    const {id} = useParams();
    
    useEffect(() =>{
        const newsDetails = data.find(singleNews => singleNews.id == id);
        setNews(newsDetails)
    }, [data, id])
  return (
    <div>
      <header className="py-3">
        <Header></Header>
      </header>
      <main className="w-11/12 mx-auto grid grid-cols-12 gap-4 py-5">
      <section className="col-span-9">
        <h2 className="font-bold mb-5">News Details</h2>
        <NewsDetailsCard news={news}></NewsDetailsCard>
      </section>
      <aside className="col-span-3">
        <RightAside></RightAside>
      </aside>
      </main>
    </div>
  )
}

export default NewsDetails