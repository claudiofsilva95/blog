import './about.css';
import logoInsta from '../../assets/instagram.png';
import logoFace from '../../assets/facebook.png';
import logoTiktok from '../../assets/tiktok.png';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className='about-page'>
            <div className='sobre-nos'>
                <h1 className='title-about'>Sobre Nós</h1>

                <p>Bem-vindo ao Conversa Mundi, um espaço dedicado a transformar informações do cotidiano em <strong> leituras leves, interessantes e sempre atualizadas.</strong> Nosso propósito é compartilhar a melhor imersão possível sobre conteúdo do cotidiano </p>

                <p>Nosso compromisso é com a <strong> simplicidade, a clareza e a qualidade</strong>, para que você tenha a melhor experiência ao se aprofundar em temas que fazem parte do seu dia a dia. Aqui, acreditamos que aprender pode (e deve) ser prazeroso.</p>

                <p>Seja para descobrir algo novo ou refletir sobre o que já conhece, o Conversa Mundi é o lugar certo para quem busca informações relevantes e acessíveis.</p>

                <p><strong>Aproveite a leitura </strong> e mergulhe nessa jornada com a gente!</p>

            </div>

            <div className='redes-about-page'>
                <h2> Nos Sigam em nossas redes sociais:</h2>
                <div className='redes-about'>
                    <Link target='_blank' to='https://www.instagram.com/conversamundi/' > <p> Instagram: </p>  <img src={logoInsta} alt="logo do instagram" /> </Link>
                    <Link target='_blank' to='https://www.facebook.com/profile.php?id=61571887633196' > <p> Facebook: </p>  <img src={logoFace} alt="logo do facebook" /> </Link>
                    <Link target='_blank' to='https://www.tiktok.com/@conversamundi'> <p> TikTok: </p>  <img src={logoTiktok} alt="logo do tiktok" /> </Link>
                </div>
            </div>

        </div>
    );
};

export default About;