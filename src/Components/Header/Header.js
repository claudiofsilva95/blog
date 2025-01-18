import { Link } from 'react-router-dom';
import './header.css';
import logoInsta from '../../assets/instagram.png';
import logoFace from '../../assets/facebook.png';
import logoTiktok from '../../assets/tiktok.png';

const Header = ({ ativo, isAtivo }) => {

    return (
        <header className='header'>
            <div className='header-container'>
                <div className='div-img-logo'>
                    <h1>
                        <Link to='/' >
                            Conversa Mundi
                        </Link>
                    </h1>
                </div>

                <nav className='redes-nav'>
                    <div className='redes-header'>
                        <Link to='https://www.instagram.com/conversamundi/' target='_blank' > <img src={logoInsta} alt="logo do insta" /> </Link>
                        <Link to='https://www.facebook.com/profile.php?id=61571887633196' target='_blank' > <img src={logoFace} alt="logo do facebook" /> </Link>
                        <Link to='https://www.tiktok.com/@conversamundi' target='_blank' > <img src={logoTiktok} alt="logo do tiktok" /> </Link>
                        {/* <Link> <img src={logoYoutube} alt="" /> </Link> */}
                    </div>
                </nav>

                <div className='menu-div'>
                    <h2 onClick={isAtivo}>
                        {ativo ? 'X' : 'Menu'}
                    </h2>
                </div>
            </div>
        </header>
    )
}


export default Header;