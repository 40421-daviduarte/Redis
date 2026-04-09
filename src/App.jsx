import { useState } from 'react'
import './App.css'
import RedisUso from './assets/redis-uso.webp'
import RedisLogo from './assets/logo.webp'
import { UsersRound } from 'lucide-react';

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main>
        <h1>
        Redis
        </h1>
        <div className="imagem">
          {/* <img src={RedisUso} alt="" /> */}
        </div>
        <p>
          O Redis é um sistema de armazenamento de dados em memória (RAM) que mantém as informações imediatamente disponíveis para leitura, sem necessidade de acessar o disco. Ele funciona como um servidor remoto que guarda dados no formato chave-valor e é amplamente conhecido por sua altíssima velocidade de processamento.

        </p>
        <div className="logo">
          <div className="g1">
            <img src={RedisLogo} alt="" />
            <a href="https://redis.io/" target='_blank'>Acesse-o-site-da-Redis</a>
          </div>
          <div className="g2">
            <p>Adriel; Bruno Amaral; Beatriz; Davi; Melissa</p>
            <UsersRound id='pessoa'/>
          </div>
         
          
        </div>
      </main>
    </>
  )
}
