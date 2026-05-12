import { Col, Container, Image, Row } from "react-bootstrap"
import { Link, useParams } from "react-router"

import { useEffect, useState } from "react"

interface IDetailsPage {
  id: number
  title: string
  authors: Author[]
  url: string
  image_url: string
  news_site: string
  summary: string
  published_at: Date
  updated_at: Date
  featured: boolean
  launches: Launch[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  events: any[]
}

export interface Author {
  name: string
  socials: null
}

export interface Launch {
  launch_id: string
  provider: string
}

const DetailsPage = function () {
  const [details, setDetails] = useState<IDetailsPage>(Object)
  const [isLoading, setIsLoading] = useState(true)
  const params = useParams()

  const fetchingDetails = () => {
    fetch("https://api.spaceflightnewsapi.net/v4/articles/" + params.id)
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error(response.status.toString())
        }
      })
      .then((details) => {
        setDetails(details)
        setIsLoading(false)
      })
      .catch((err) => console.log(err))
  }

  useEffect(() => fetchingDetails(), [])

  if (isLoading) {
    return <div>Caricamento</div>
  }

  return (
    <Container fluid className="mt-5">
      <Row>
        <Col>
          <h3>{details.title}</h3>
          <p>{details.summary}</p>

          <Image className="w-100" src={details.image_url} />
          <h5 className="fw-bold">
            {details.authors[0].name}{" "}
            <span className="fw-normal">- Source: {details.news_site}</span>
          </h5>
          <h6>
            {new Date(details.published_at).getDate()}/
            {new Date(details.published_at).getMonth() + 1}/
            {new Date(details.published_at).getFullYear()}
          </h6>
          <p>
            Go to the news:{" "}
            <a target="_blank" href={details.url}>
              {details.title.slice(0, 40)}...
            </a>
          </p>
        </Col>
      </Row>

      <Row>
        <Col>
          <Link to={"/"} className="btn btn-info">
            Torna all'homepage
          </Link>
        </Col>
      </Row>
    </Container>
  )
}
export default DetailsPage
