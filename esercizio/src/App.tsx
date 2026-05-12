import { useEffect, useState } from "react"
import type { IArticleSpace } from "./interface/interface"

import "bootstrap/dist/css/bootstrap.min.css"
import { BrowserRouter, Route, Routes } from "react-router"
import DetailsPage from "./components/DetailsPage"
import AccordionFunc from "./Accordion"

const App = function () {
  const [articles, setArticles] = useState<IArticleSpace[]>([])

  const fetchingNews = () => {
    fetch("https://api.spaceflightnewsapi.net/v4/articles")
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error(response.status.toString())
        }
      })
      .then((articles) => {
        setArticles(articles.results)
      })
      .catch((err) => console.log(err))
  }

  useEffect(() => fetchingNews(), [])

  return (
    <main>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AccordionFunc articles={articles} />} />

          <Route path="/details/:id" element={<DetailsPage />} />
        </Routes>
      </BrowserRouter>
    </main>
  )
}

export default App
