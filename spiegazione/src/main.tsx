import { createRoot } from "react-dom/client"
import App from "./App.tsx"

createRoot(document.getElementById("root")!).render(<App />)

// L'operatore ! in TS si chiama non-null assertion operator; serve a
// confermare a TS la non nullità di un metodo, in modo da non evidenziare con un errore
// una riga potenzialmente problematica. In questo caso stiamo confermando a typescript che
// l'elemento con ID root esiste e  non rischieremo un problema della pagina in fase di avvio
