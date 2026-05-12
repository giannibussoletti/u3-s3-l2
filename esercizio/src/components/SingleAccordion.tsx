import { Accordion, Col, Container, Image, Row } from "react-bootstrap"
import { Link } from "react-router"
import type { IArticleSpace } from "../interface/interface"

interface IDetailsArticle {
  news: IArticleSpace
  i: number
}

const SingleAccordion = function (props: IDetailsArticle) {
  return (
    <Accordion.Item eventKey={props.i.toString()}>
      <Accordion.Header>{props.news.title}</Accordion.Header>
      <Accordion.Body>
        <Container fluid>
          <Row>
            <Col xs={12} md={6}>
              <Image className="w-100" src={props.news.image_url} />
            </Col>
            <Col xs={12} md={6}>
              <h3>{props.news.title}</h3>
              <p>{props.news.summary}</p>
              <Link to={"/details/" + props.news.id} className="btn btn-success mb-3">
                Details
              </Link>
              <h5 className="fw-bold">
                {props.news.authors[0].name}{" "}
                <span className="fw-normal">- Source: {props.news.news_site}</span>
              </h5>
              <h6>
                {new Date(props.news.published_at).getDate()}/
                {new Date(props.news.published_at).getMonth() + 1}/
                {new Date(props.news.published_at).getFullYear()}
              </h6>
              <p>
                Go to the news:{" "}
                <a target="_blank" href={props.news.url}>
                  {props.news.title.slice(0, 40)}...
                </a>
              </p>
            </Col>
          </Row>
        </Container>
      </Accordion.Body>
    </Accordion.Item>
  )
}

export default SingleAccordion
