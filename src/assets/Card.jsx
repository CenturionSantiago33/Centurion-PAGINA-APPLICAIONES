// src/assets/Card.jsx

function Card({ titulo, descripcion, precio, imagen, link }) {
  return (
    <div className="card">
      <img src={imagen} alt={titulo} className="card-img" />
      <h2>{titulo}</h2>
      <p>{descripcion}</p>
      <p className="precio">{precio}</p>
      <a href={link} target="_blank" rel="noreferrer">
        <button className="btn">Comprar</button>
      </a>
    </div>
  );
}

export default Card;
