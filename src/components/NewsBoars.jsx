
import {useEffect, useState } from "react"
import NewsItem from "./NewsItem"

const NewsBoars = ({category}) => {

  const [articles,setArticles]=useState([])

  useEffect(()=>{
    let url =`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`
 console.log("API KEY:", import.meta.env.VITE_API_KEY);

fetch(url).then(response=> response.json()).then(data=> setArticles(data.articles));
  },[category])

  return (
    <div className="bg-dark">
      <h2 className='text-center text-light'>Latest <span className='badge bg-danger text-light fs-4'>News</span></h2>
     {Array.isArray(articles) && articles.map((news, index) => (
  <NewsItem
    key={index}
    title={news.title}
    description={news.description}
    src={news.urlToImage}
    url={news.url}
  />
))}
      </div>
  )
}

export default NewsBoars;