import './conteudo.css';
import Side from '../../Components/Side/Side';
import { db } from '../../services/fireStoreConnection';
import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { Link, useParams } from 'react-router-dom';

// Função para gerar slugs com substituição de caracteres especiais
const generateSlug = (title) => {
    return title
        .normalize('NFD') // Divide caracteres compostos
        .replace(/[\u0300-\u036f]/g, '') // Remove marcas de acentuação
        .toLowerCase() // Converte para letras minúsculas
        .replace(/\s+/g, '-') // Substitui espaços por hífens
        .replace(/[^\w-]+/g, ''); // Remove caracteres não alfanuméricos exceto hífens
};

const Conteudo = () => {
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { topico, conteudo } = useParams(); // 'conteudo' é o slug do post

    useEffect(() => {
        const fetchPostBySlug = async () => {
            try {
                const postsCollection = collection(db, topico);
                const postsSnapshot = await getDocs(postsCollection);
                const postsList = postsSnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                const matchedPost = postsList.find(post => generateSlug(post.title) === conteudo);

                if (matchedPost) {
                    setPost(matchedPost);
                } else {
                    setError("Documento não encontrado");
                }
            } catch (err) {
                setError("Ocorreu um erro ao carregar o conteúdo");
            } finally {
                setLoading(false);
            }
        };

        fetchPostBySlug();
    }, [topico, conteudo]);

    if (loading) {
        return (
            <div className="loader">
                <p>Carregando...</p>
            </div>
        );
    }

    return (
        <main className='main-conteudo'>
            <div className="main-container">
                <div className="post">
                    {error || !post ? (
                        <>
                            <p>
                                O Post não foi encontrado ou ocorreu um erro ao carregar o conteúdo.
                            </p>
                            <Link className='link-voltar' to={`/${topico}/`}>
                                Clique aqui para voltar para o tópico
                            </Link>
                        </>
                    ) : (
                        <>
                            <h1>{post.title}</h1>
                            {post.content.map((item, index) => {
                                switch (item.type) {
                                    case "subtitle":
                                        return <h2 key={index}>{item.value}</h2>;
                                    case "paragraph":
                                        return <p key={index} dangerouslySetInnerHTML={{ __html: item.value }} />;
                                    case "image":
                                        return (
                                            <div className='img-div' key={index}>
                                                <img className='img' src={item.value} alt={`Post ${index}`} />
                                            </div>
                                        );
                                    default:
                                        return null;
                                }
                            })}
                        </>
                    )}
                </div>
            </div>

            <Side />
        </main>
    );
};

export default Conteudo;
