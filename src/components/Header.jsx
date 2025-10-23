import styles from '../css/Header.module.css'
import imagem from '../assets/img/imagem.jpg'

const Header = () => {
  // Função trocar cor 
  const trocarCor = (cor) =>{
    document.body.style.background=cor;
  }
  return (
    <header>
      <img src={imagem} alt="logo" className={styles.logo}/>
      <nav>
        <a href='#'>Home</a>
        <a href='#'>Sobre</a>
        <a href='#'>Contato</a>
      </nav>
      <div className={styles.mudarCor}>
        <input
        type="buttom"
        className={`${styles.cor} ${styles.cor1}`}
        onClick={()=> trocarCor("#fff")}
        />

         <input
        type="buttom"
        className={`${styles.cor} ${styles.cor2}`}
        onClick={()=> trocarCor("#fff")}
        />

         <input
        type="buttom"
        className={`${styles.cor} ${styles.cor3}`}
        onClick={()=> trocarCor("#fff")}
        />

      </div>

    </header>
  )
}

export default Header