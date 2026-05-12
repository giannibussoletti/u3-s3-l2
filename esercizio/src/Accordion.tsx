import { Accordion } from "react-bootstrap"
import SingleAccordion from "./components/SingleAccordion"
import type { IArticleSpace } from "./interface/interface"
interface IAccordion {
  articles: IArticleSpace[]
}

const AccordionFunc = function (props: IAccordion) {
  return (
    <Accordion defaultActiveKey="0">
      {props.articles.map((news, i) => {
        return <SingleAccordion news={news} i={i} />
      })}
    </Accordion>
  )
}
export default AccordionFunc
