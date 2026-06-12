import React, { useState } from 'react';
import './App.css';

function App() {
    const todosOsProdutos = [
        { id: 1, nome: 'Teclado Mecânico', categoria: 'Periféricos', preco: 250.0 },
        { id: 2, nome: 'Mouse Gamer', categoria: 'Periféricos', preco: 120.0 },
        { id: 3, nome: 'Monitor 24 polegadas', categoria: 'Telas', preco: 800.0 },
        { id: 4, nome: 'Headset Bluetooth', categoria: 'Áudio', preco: 180.0 },
        { id: 5, nome: 'Microfone Condensador', categoria: 'Áudio', preco: 300.0 },
    ];

    const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');

    const produtosFiltrados = todosOsProdutos.filter((produto) => {
        if (categoriaAtiva === 'Todos') {
            return true;
        }
        return produto.categoria === categoriaAtiva;
    });

    return (
        <div className="container">
            <h1>Catálogo Tech 🖥️</h1>

            <div className="botoesFiltro">
                <button
                    className={categoriaAtiva === 'Todos' ? 'botaoAtivo' : ''}
                    onClick={() => setCategoriaAtiva('Todos')}>
                    Todos
                </button>

                <button
                    className={categoriaAtiva === 'Periféricos' ? 'botaoAtivo' : ''}
                    onClick={() => setCategoriaAtiva('Periféricos')}>
                    Periféricos
                </button>

                <button
                    className={categoriaAtiva === 'Telas' ? 'botaoAtivo' : ''}
                    onClick={() => setCategoriaAtiva('Telas')}>
                    Telas
                </button>

                <button
                    className={categoriaAtiva === 'Áudio' ? 'botaoAtivo' : ''}
                    onClick={() => setCategoriaAtiva('Áudio')}>
                    Áudio
                </button>
            </div>

            <p className="avisoCategoria">
                Exibindo: <strong>{categoriaAtiva}</strong> ({produtosFiltrados.length} itens)
            </p>

            <div className="gradeProdutos">
                {produtosFiltrados.map((produto) => (
                    <div key={produto.id} className="card">
                        <h3>{produto.nome}</h3>
                        <span className="badge">{produto.categoria}</span>
                        <p className="preco">R$ {produto.preco.toFixed(2)}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
