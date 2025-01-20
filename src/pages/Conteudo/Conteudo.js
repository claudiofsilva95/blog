import './conteudo.css';
import Side from '../../Components/Side/Side';
import { db } from '../../services/fireStoreConnection';
import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { Link, useParams } from 'react-router-dom';

const Conteudo = () => {

    const [post, setPost] = useState(null);  // Armazena o post
    const [loading, setLoading] = useState(true); // Adiciona estado de carregamento
    const [error, setError] = useState(null); // Adiciona estado de erro
    const { topico, conteudo } = useParams();  // 'conteudo' é o ID do post

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const postRef = doc(db, topico, conteudo);  // Acessa o documento específico
                const postSnapshot = await getDoc(postRef);

                if (postSnapshot.exists()) {
                    setPost(postSnapshot.data());  // Define os dados do post
                } else {
                    setError("Documento não encontrado");  // Mensagem de erro se o documento não for encontrado
                }
            } catch (err) {
                setError("Ocorreu um erro ao carregar o conteúdo");  // Tratamento de erro
            } finally {
                setLoading(false);  // Define carregamento como falso
            }
        };

        fetchPost();
    }, [topico, conteudo]);  // Dependência: topico e conteudo

    if (loading) {
        return (
            <div className="loader">
                <p>Carregando...</p>
            </div>
        );
    }

    // Se houver erro
    // if (error) {
    //     return <p>{error}</p>
    // }

    // Se o post não for encontrado
    // if (!post) {
    //     return <p>Post não encontrado.</p>
    // }

    return (
        <main className='main-conteudo'>
            <div className="main-container">
                <div className="post">

                    {error || !post ? (
                        <>
                            <p>
                                O Post não foi encontrado ou ocorreu um erro ao carregar o conteúdo.
                            </p>
                            <Link className='link-voltar' to={`/categoria/${topico}`}>Clique aqui para voltar para o tópico</Link>
                        </>

                    ) : (
                        <>

                            <h1>{post.title}</h1>
                            {post.content.map((item, index) => {
                                switch (item.type) {
                                    case "subtitle":
                                        return <h2 key={index}>{item.value}</h2>
                                    case "paragraph":
                                        return <p key={index} dangerouslySetInnerHTML={{ __html: item.value }} />
                                    case "image":
                                        return (
                                            <div className='img-div' key={index}>
                                                <img className='img' src={item.value} alt={`Post ${index}`} />
                                            </div>
                                        );
                                    default:
                                        return null;
                                }
                            })
                            }

                        </>
                    )}




                </div>
            </div>



            <Side />

        </main>
    );
};

export default Conteudo;
