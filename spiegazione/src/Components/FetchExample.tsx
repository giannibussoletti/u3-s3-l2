import { useEffect, useState } from "react"
import { Container, Row } from "react-bootstrap"
import PkCard from "./PkCard"
import type { IPokemonObject } from "../interfaces/Pokemon"

const FetchExample = () => {
  const [pokemon, setPokemon] = useState<IPokemonObject[]>([])

  const getPokemon = () => {
    fetch("https://pokeapi.co/api/v2/pokedex/kanto")
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error(response.status.toString())
        }
      })
      .then((data) => {
        setPokemon(data.pokemon_entries)
      })
      .catch((err) => console.log(err))
  }

  useEffect(() => {
    getPokemon()
  }, [])

  return (
    <Container>
      <Row xs={1} md={2} lg={4}>
        {pokemon.map((pk) => {
          return <PkCard pk={pk} />
        })}
      </Row>
    </Container>
  )
}
export default FetchExample
