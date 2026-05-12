import { Button, Card, Col } from "react-bootstrap"
import type { IPokemonObject } from "../interfaces/Pokemon"
interface PokemonCard {
  pk: IPokemonObject
}
const PkCard = function (props: PokemonCard) {
  return (
    <Col key={props.pk.pokemon_species.name} className="mb-5">
      <Card>
        <Card.Img
          variant="top"
          src={`https://assets.pokemon.com/assets/cms2/img/pokedex/detail/${props.pk.entry_number.toString().padStart(3, "0")}.png`}
        />
        <Card.Body>
          <Card.Title>
            {props.pk.pokemon_species.name.slice(0, 1).toUpperCase() +
              props.pk.pokemon_species.name.slice(1)}
          </Card.Title>
          <Card.Subtitle>{props.pk.pokemon_species.url}</Card.Subtitle>
          <Card.Text>{props.pk.entry_number}</Card.Text>
          <Button variant="primary">Go somewhere</Button>
        </Card.Body>
      </Card>
    </Col>
  )
}

export default PkCard
