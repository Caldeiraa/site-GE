import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { FaWhatsapp } from "react-icons/fa";
import Logo from './img/logo.png'
const produtos = [
  {
    id: 1,
    nome: "Havaianas",
    descricao: "Sandália confortável",
    preco: 59.9,
    imagem: "https://via.placeholder.com/300x200",
    whatsapp: "5527997554125",
  },
  {
    id: 2,
    nome: "Fralda Pampers",
    descricao: "Pacote com 50 unidades",
    preco: 79.9,
    imagem: "https://via.placeholder.com/300x200",
    whatsapp: "5527997554125",
  },
  {
    id: 3,
    nome: "Batom Vermelho",
    descricao: "Batom matte de longa duração",
    preco: 29.9,
    imagem: "https://via.placeholder.com/300x200",
    whatsapp: "5527997554125",
  },
  {
    id: 4,
    nome: "Perfume Importado",
    descricao: "Fragrância sofisticada e duradoura",
    preco: 199.9,
    imagem: "https://via.placeholder.com/300x200",
    whatsapp: "5527997554125",
  },
  {
    id: 5,
    nome: "Creme Hidratante",
    descricao: "Mantém a pele macia e hidratada",
    preco: 49.9,
    imagem: "https://via.placeholder.com/300x200",
    whatsapp: "5527997554125",
  },
];

export default function App() {
  const [busca, setBusca] = useState("");

  const produtosFiltrados = produtos.filter((p) =>
    p.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="container py-4">
      {/* Cabeçalho */}
      <div className="text-center mb-5">
        <img
          src={Logo}
          alt="Logo da Loja"
          className="logo-loja"
        />
        <h1 className="titulo-loja">Loja G&E</h1>
        <p className="subtitulo-loja">Havaianas • Cosméticos • Fraldas</p>
      </div>

      {/* Campo de busca */}
      <div className="mb-5">
        <input
          type="text"
          className="form-control form-control-lg input-busca"
          placeholder="🔍 Buscar produto..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      {/* Produtos */}
      <div className="produtos-grid">
        {produtosFiltrados.length === 0 ? (
          <p className="text-center mt-5 mensagem-vazio">
            Nenhum produto encontrado.
          </p>
        ) : (
          produtosFiltrados.map((produto) => (
            <div className="card card-produto" key={produto.id}>
              <img
                src={produto.imagem}
                className="card-img-top img-produto"
                alt={produto.nome}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{produto.nome}</h5>
                <p className="descricao-produto">{produto.descricao}</p>
                <p className="preco-produto">R$ {produto.preco.toFixed(2)}</p>
                <a
                  href={`https://wa.me/${produto.whatsapp}?text=Ol%C3%A1!%20Gostaria%20de%20comprar%20o%20produto%20${produto.nome}`}
                  className="btn btn-whatsapp mt-auto"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp />
                  Comprar via WhatsApp
                </a>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
