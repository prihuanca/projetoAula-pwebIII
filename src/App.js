import React, { Component, useState } from 'react';

import './App.css';
import NovoConteudo from './NovoConteudo.js';
import NovoConteudoDois from "./NovoConteudoDois.js";

function App()
{
  const [str,setStr] = useState('Oi mundo');

   function handleClick(){
     setStr('Olá mundo que foi carregado.')
   }
   function voltar(){
    setStr('Oi mundo')
   }
  

  return(
    <div className="App"> 
         <h1>{str}</h1>
         <NovoConteudo valor="TEXTO ADICIONAL">
          
         </NovoConteudo>
         <NovoConteudoDois></NovoConteudoDois>
         <button onClick={()=>handleClick()}>
            Clique para mudar</button>
            
          <button onClick={()=>voltar()}> Clique aqui para voltar a mensagem incial </button>
    </div>
  )

}

class Form extends Component {
  state = {
    name: ''
  }

  handleSumit = (e) => {
    e.preventDefault()
    const { name } = this.state // Destructuring directly
    console.log('funcionou', name)
  }

  handleInputChange = (e) => {
    this.setState({
      name: e.target.value
    })
  }

  render() {
    const { name } = this.state
    return (
      <section>
        <form onSubmit={this.handleSumit}>
          <label>
            nome:
            <input onChange={this.handleInputChange} type='text' placeholder='Nome' value={name} />
          </label>
          <button type='submit'>Enviar</button>
        </form>
        <h3>{ name } </h3>
      </section>
    )
  }
}

export default Form