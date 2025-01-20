import './footer.css'
import { Link } from 'react-router-dom';
import logoInsta from '../../assets/instagram.png';
import logoFace from '../../assets/facebook.png';
import logoTiktok from '../../assets/tiktok.png';


const Footer = () => {
    return (
        <footer className='footer'>

            <div className='redes-container'>
                <div className='rede-esquerdo'>
                    <p> </p>
                </div>

                <div className='redes'>
                    <p>nossas redes: </p>
                    <Link target='_blank' to='https://www.instagram.com/conversamundi/' > <img src={logoInsta} alt="logo do insta" /> </Link>
                    <Link target='_blank' to='https://www.facebook.com/profile.php?id=61571887633196'> <img src={logoFace} alt="logo do facebook" /> </Link>
                    <Link target='_blank' to='https://www.tiktok.com/@conversamundi'> <img src={logoTiktok} alt="logo do tiktok" /> </Link>                    
                    {/* <Link> <img src={logoYoutube} alt="" /> </Link> */}
                </div>
            </div>

            <div className='footer-container'>

                <p className='copy'>
                    &copy; conversa mundi
                </p>

                <ul className='contato-list'>
                    <li> <Link to='/contato' > Contato </Link> </li>
                    <li> <Link to='/sobre'> Sobre </Link> </li>
                    <li> <Link to='/politica-de-privacidade' > Politica de Privacidade </Link>  </li>
                </ul>

            </div>
        </footer>
    )
}

export default Footer;