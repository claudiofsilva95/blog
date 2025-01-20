import './contato.css';
import Side from '../../Components/Side/Side';
import emailjs from 'emailjs-com';
import { useEffect } from 'react';

const Contato = () => {
    useEffect(() => {

        // Carregar o reCAPTCHA
        const script = document.createElement('script');
        script.src = 'https://www.google.com/recaptcha/api.js';
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    const enviarContato = (e) => {
        e.preventDefault();

        // Obter o token do reCAPTCHA
        const recaptchaToken = document.querySelector('.g-recaptcha-response').value;

        if (!recaptchaToken) {
            alert('Por favor, complete o reCAPTCHA antes de enviar.');
            return;
        }

        // Enviar o formulário
        emailjs
            .sendForm(
                'service_r3y547d', // Service ID
                'template_eguiiw8', // Template ID
                e.target,
                'jurA0k06wcHFQlLyp' // Public Key
            )
            .then(
                (result) => {
                    console.log(result.text);
                    alert('Mensagem enviada com sucesso!');

                    // Resetar o reCAPTCHA
                    window.grecaptcha.reset();
                },
                (error) => {
                    console.error(error.text);
                    alert('Ocorreu um erro ao enviar a mensagem.');
                }
            );

        // Limpar o formulário
        e.target.reset();
    };

    return (
        <main className="contato">
            <form onSubmit={enviarContato} className="form-contato">
                <h1>Contate-nos</h1>

                <label>Nome:</label>
                <input name="name" required={true} type="text" />

                <label>Email:</label>
                <input name="email" required={true} type="email" />

                <label>Assunto:</label>
                <input name="subject" required={true} type="text" />

                <label>Mensagem:</label>
                <textarea name="message" required={true} rows="5"></textarea>

                {/* reCAPTCHA */}                
                <div
                    className="g-recaptcha"
                    data-sitekey="6LcGr7sqAAAAALMdvwZlt5x38SQkqH3TpFd-9sn1"
                ></div>

                <button type="submit">Enviar mensagem</button>
            </form>
                        
        </main>
    );
};

export default Contato;
