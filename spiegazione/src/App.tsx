import "bootstrap/dist/css/bootstrap.min.css"
import { Col, Container, Row } from "react-bootstrap"
import ClassCompoment from "./Components/ClassCompoment"
import FunctionalCompoment from "./Components/FunctionalCompoment"
import Bootstrap from "./Components/Bootstrap"
import { BrowserRouter, Route, Routes } from "react-router"
import FetchExample from "./Components/FetchExample"
const App = function () {
  return (
    <BrowserRouter>
      <Container>
        <Routes>
          <Route
            path="/"
            element={
              <Row>
                <Col xs={12} className="text-center">
                  <ClassCompoment
                    compoment="Benvenuto in un compomente a classe"
                    title="Esempio di componente"
                    num={5}
                  />

                  <ClassCompoment
                    compoment="Benvenuto in un compomente a classe"
                    title="Esempio di componente"
                  />
                  {/* Dobbiamo rendere in grado Class Compomento di PREVEDERE ed ACCETTARE la nostra Propr */}
                </Col>
              </Row>
            }
          />

          <Route
            path="/function"
            element={
              <Row>
                <Col>
                  <FunctionalCompoment content="Passo grazie ad un interfaccia" />
                </Col>
              </Row>
            }
          />
          <Route
            path="/boostrap"
            element={
              <Row>
                <Col className="m-4 text-center">
                  <Bootstrap />
                </Col>
              </Row>
            }
          />
          <Route path="/fetch" />
        </Routes>
      </Container>
      <FetchExample />
    </BrowserRouter>
  )
}

export default App
