import './post.css';

import { useState, useRef } from "react";
import { addDoc, collection } from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { db, storage } from '../../services/fireStoreConnection';
import { options } from '../../Components/materia';

const Post = () => {
    const [titleInput, setTitleInput] = useState("");
    const [subtitleInput, setSubtitleInput] = useState('');
    const [paragraphInput, setParagraphInput] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [content, setContent] = useState([]);
    const imageInputRef = useRef(null);
    const [selectedOption, setSelectedOption] = useState("");
    const [descInput, setDescInput] = useState('');

    const handleChange = (e) => {
        setSelectedOption(e.target.value);
    };

    const addContent = (type, value, set) => {
        if (type === "option") {
            // Verificar se já existe uma opção no estado
            const hasOption = content.some((item) => item.type === "option");
            if (!hasOption) {
                setContent([...content, { type, value }]);
            } else {
                alert("Você já adicionou uma opção e não pode alterar.");
            }
        } else {
            setContent([...content, { type, value }]);
            set(''); // Reseta os outros inputs
        }
    };

    const uploadImage = (e) => {
        if (e.target.files[0]) {
            const image = e.target.files[0];

            if (image.type === "image/jpeg" || image.type === "image/png") {
                setImageFile(image);
            } else {
                alert("Formato da imagem inválido");
                setImageFile(null);
                return;
            }
        }
    };

    const salvarImage = async (e) => {
        e.preventDefault();
        if (!imageFile) {
            alert("Por favor, selecione uma imagem.");
            return;
        }

        const storageRef = ref(storage, `images/${Date.now()}_${imageFile.name}`);
        const uploadTask = uploadBytesResumable(storageRef, imageFile);

        uploadTask.on(
            "state_changed",
            (snapshot) => {
                const progress = Math.round(
                    (snapshot.bytesTransferred / snapshot.totalBytes) * 100
                );
                console.log(`Progresso do upload: ${progress}%`);
            },
            (error) => {
                console.error("Erro ao fazer upload:", error);
            },
            async () => {
                const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                setContent((prevContent) => [
                    ...prevContent,
                    { type: "image", value: downloadURL },
                ]);
                alert("Imagem adicionada com sucesso!");

                // Limpa o input de imagem
                setImageFile(null);
                if (imageInputRef.current) {
                    imageInputRef.current.value = "";
                }
            }
        );
    };

    const addPost = async (e) => {
        e.preventDefault();
        await addDoc(collection(db, `${selectedOption}`), {
            title: titleInput,
            desc: descInput,
            content,
            createdAt: new Date(),
        });

        alert("Post adicionado com sucesso!");
        setTitleInput("");
        setSelectedOption('');
        setDescInput('');
        setContent([]);
    };

    const hasOption = content.some((item) => item.type === "option");

    return (
        <main className='criar-post'>

            {/* Pré-visualização */}
            <div className="preview">

                <h2>Pré-visualização:</h2>

                <h1>{titleInput}</h1>

                {content.map((item, index) => (
                    <div key={index} className="preview-item">
                        {item.type === "subtitle" && <h3>{item.value}</h3>}

                        {item.type === "paragraph" && (
                            // Usando dangerouslySetInnerHTML para permitir HTML
                            <p dangerouslySetInnerHTML={{ __html: item.value }} />
                        )}

                        {item.type === "image" && <img src={item.value} alt="Preview" />}
                    </div>
                ))}
            </div>


            <form className='formulario' onSubmit={addPost}>
                <h2 >
                    Criar Post
                </h2>

                <input
                    required={true}
                    type="text"
                    placeholder="Título"
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                />

                <select
                    className='option'
                    id="options"
                    value={selectedOption}
                    onChange={handleChange}
                    disabled={hasOption}
                    required={true}
                >
                    <option value="">Adicione um tema...</option>

                    {
                        options.map((option) => {
                            return (
                                <option key={option[0]} value={option}>{option}</option>
                            )
                        })
                    }

                </select>

                <button
                    type="button"
                    onClick={() => addContent("option", selectedOption, setSelectedOption)}
                    disabled={!selectedOption || hasOption} // Desativa o botão se não houver opção ou se já foi adicionada
                >
                    Adicionar Tema
                </button>

                <input
                    type="text"
                    placeholder='Subtítulo'
                    value={subtitleInput}
                    onChange={e => setSubtitleInput(e.target.value)}
                />
                <button
                    type="button"
                    onClick={() => addContent("subtitle", subtitleInput, setSubtitleInput)}
                >
                    Adicionar Subtítulo
                </button>

                <textarea
                    type="text"
                    placeholder='Parágrafo'
                    value={paragraphInput}
                    onChange={e => setParagraphInput(e.target.value)}
                    style={{
                        resize: "none", // Se desejar, evita redimensionamento
                        overflow: "hidden", // Se desejar, oculta barra de rolagem
                    }}
                />
                <button
                    type="button"
                    onClick={() => addContent("paragraph", paragraphInput, setParagraphInput)}
                >
                    Adicionar Parágrafo
                </button>

                <input
                    type="file"
                    accept="image/*"
                    onChange={uploadImage}
                    ref={imageInputRef}
                />
                <button type="button" onClick={salvarImage}>
                    Adicionar Imagem
                </button>

                <input
                    required={true}
                    type="text"
                    placeholder="Desc"
                    value={descInput}
                    onChange={(e) => setDescInput(e.target.value)}
                />

                <button type="submit">Adicionar Post</button>
            </form>

        </main>
    );
};

export default Post;
