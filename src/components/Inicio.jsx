import styles from '../css/Inicio.module.css'
import { useState, useEffect } from 'react'
import Imagem from '../assets/img/Imagem.jpg'

const Inicio = () => {

  const [isVisible, setIsVisible] = useState(true);
  useEffect(()=>{
    const timer = setTimeout(()=>{
      setIsVisible(false)
    },3000)
    return () => clearTimeout(timer)
  },[])

  return isVisible ?(
    <div id="inicio" className={styles.inicio}>
      <h1 id="titulo" className={styles.titulo}>Bem vindo sistema</h1>
      <p id='texto' className={styles.texto}>Com grandes codigos vem grandes bugs</p>
      <img src={Imagem} alt='Imagem'/>

    </div>
  ): null;
}

export default Inicio