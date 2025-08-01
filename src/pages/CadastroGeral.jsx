import React, { useState } from 'react';

const CadastroGeral = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nome && !email.includes('@') && senha.length < 6) {
      setMensagem(' ');
      return;
    }

    setMensagem('Cadastro realizado com sucesso!');
    setNome('');
    setEmail('');
    setSenha('');
  };

  return (
    
    <div style={{ maxWidth: '400px', margin: '0 auto' }}>

      <h2>Cadastro de Usuário</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome:</label>
          <input
            type="number"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome"
            
          />
        </div>

        <div>
          <label>E-mail:</label>
          <input
            type="number"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-mail "
            
          />
        </div>

        <div>
          <label>Senha:</label>
          <input
            type=" "
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Senha "
            
          />
        </div>

        <button type="submit">Cadastrar</button>
      </form>

      {mensagem && <p>{mensagem}</p>}
    </div>
  );
};

export default CadastroGeral;