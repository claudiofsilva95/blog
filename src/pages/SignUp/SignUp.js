import { useState, useContext  } from 'react';
import '../SignIn/signin.css';

import { AuthContext } from '../../contexts/auth';

const SignUp = () => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { signUp, loadingAuth } = useContext(AuthContext);

  async function handleSubmit(e){
    e.preventDefault();

    if(name !== '' && email !== '' && password !== ''){
     await signUp(email, password, name);
    }

  }

  return(
    <div className="container-center">
      <div className="login">
        <div className="login-area">          
        </div>

        <form className='form-cad' onSubmit={handleSubmit}>
          <h1>Nova conta</h1>
          <input 
            type="text" 
            placeholder="Seu nome"
            value={name}
            onChange={ (e) => setName(e.target.value) }
          />

          <input 
            type="text" 
            placeholder="email@email.com"
            value={email}
            onChange={ (e) => setEmail(e.target.value) }
          />

          <input 
            type="password" 
            placeholder="********"
            value={password}
            onChange={ (e) => setPassword(e.target.value) }
          />

          <button type="submit">
            {loadingAuth ? 'Carregando...' : 'Cadastrar'}
          </button>
        </form>        

      </div>
    </div>
  )
}

export default SignUp;