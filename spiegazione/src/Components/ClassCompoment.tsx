import { Component } from "react"

// devo andare a tipizzare l'oggetto delle props di questo class compoment
// vado a creare una INTERFACE

interface ClassCompomentProps {
  compoment: string
  title: string
  num?: number
  //   num ha il punto di domanda perché è un props opzionale e possiamo montare ClassCompoment anche senza
}

class ClassCompoment extends Component<ClassCompomentProps> {
  // in quest'ultima revisione di TS non c'è più bisogno di tipizzare a mano l'oggetto state
  // in quanto grazie alla miracolosa type inference TS capisce in autonomia 1a forma di questo oggetto
  // senza bisogno di specificarla a mano tramite interfaccia; in caso andrebbe inserita come SECONDO
  // generic di Component
  state = {
    name: "Gian",
  }

  render() {
    return (
      <div>
        <h3>{this.props.title}</h3>
        <p>{this.props.compoment}</p>
        <p>{this.props.num! * 3 || 0}</p>
      </div>
    )
  }
}
export default ClassCompoment
