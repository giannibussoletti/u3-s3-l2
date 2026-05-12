import { useState } from "react"

interface FunctionalCompomentProps {
  content: string
}

const FunctionalCompoment = function (props: FunctionalCompomentProps) {
  const [name, setName] = useState("Gian")
  const [obj, setObj] = useState<null | { count: number; pets: boolean }>(null)
  // ogni tanto potrebbe capitare di dare un valore iniziale ad uno useState
  // che non necessariamente riflette il tipo di dato che quella variabile assumerà in futuro
  // per risolvere una situazione del genere possiamo assegnare alla variabile di stato, un tipo personalizzato
  // o anche una unione di tipi

  const handleClick = () => {
    setObj({
      count: 5,
      pets: true,
    })
    setName("Fabio")
  }
  return (
    <div className="text-center bg-warning px-2 py-4">
      <h3>Sono un FUNCTION COMPOMENT</h3>
      <p className="m-0">{props.content}</p>
      <p className="m-0">{name.toUpperCase()}</p>
      <p className="m-0" onClick={handleClick}>
        {" "}
        animale - {obj?.pets}
        numero -{obj?.count}
      </p>
    </div>
  )
}
export default FunctionalCompoment
