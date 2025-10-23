import Header from "./components/Header"
import Footer from "./components/Footer"
import Inicio from "./components/Inicio"
import { useEffect } from "react"


function App() {

  useEffect(() =>{
    const script =document.createElement("script")
      script.src='./assets/js/script.js'
      script.async=true;
      document.body.appendChild(script);
      return ()=>{
        document.body.removeChild(script)
      }
    
  })

  return (
    <>
    <Header/>
    <Footer/>
    <Inicio/>
    </>
  )
}

export default App
