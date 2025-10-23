import styles from '../css/Header.module.css'
import Imagem from '../assets/img/Imagem.jpg'

const Header = () => {
  // Função trocar cor 
  const trocarCor = (cor) =>{
    document.body.style.background=cor;
  }
  return (
    <header>
      <img src={Imagem} alt="logo" className={styles.logo}/>
      <nav>
        <a href='#'>Home</a>
        <a href='#'>Sobre</a>
        <a href='#'>Contato</a>
      </nav>
      <div className={styles.mudarCor}>
        <input
        type="buttom"
        className={`${styles.cor} ${styles.cor1}`}
        onClick={()=> trocarCor("#fda8d0")}
        />

         <input
        type="buttom"
        className={`${styles.cor} ${styles.cor2}`}
        onClick={()=> trocarCor("#ee62c4")}
        />

         <input
        type="buttom"
        className={`${styles.cor} ${styles.cor3}`}
        onClick={()=> trocarCor("#f03cb4")}
        />

      </div>

    </header>
  )
}

export default Header