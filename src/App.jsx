// src/App.jsx
import Navbar from './assets/Navbar';
import Card from './assets/Card';
import './general.css';

function App() {
  return (
    <div>
      <Navbar />
      <h1 className="titulo-principal">Tienda de Ropa Online</h1>

      <div className="contenedor-tarjetas">
        <Card
          titulo="Remera básica negra"
          descripcion="Remera de algodón 100% suave y cómoda."
          precio="$4500"
          imagen={
            'https://acdn-us.mitiendanube.com/stores/102/708/products/negro-chapa-21-ba35dce9a9f687199216617440927199-640-0.jpg'
          }
          link="#"
        />
        <Card
          titulo="Buzo oversize gris"
          descripcion="Buzo de friza ideal para invierno."
          precio="$12000"
          imagen="https://picsum.photos/200/200?random=2"
          link="#"
        />
        <Card
          titulo="Campera deportiva"
          descripcion="Campera liviana para entrenar o salir."
          precio="$18500"
          imagen="https://picsum.photos/200/200?random=3"
          link="#"
        />
        <Card
          titulo="Jean azul clásico"
          descripcion="Jean recto, corte clásico para toda ocasión."
          precio="$15500"
          imagen="https://picsum.photos/200/200?random=4"
          link="#"
        />
        <Card
          titulo="Camisa blanca slim fit"
          descripcion="Camisa elegante para salir o trabajar."
          precio="$9800"
          imagen="https://picsum.photos/200/200?random=5"
          link="#"
        />
        <Card
          titulo="Zapatillas urbanas"
          descripcion="Zapatillas cómodas con estilo casual."
          precio="$25000"
          imagen="https://picsum.photos/200/200?random=6"
          link=""
        />
        <Card
          titulo="Gorra deportiva"
          descripcion="Gorra ajustable para todos los días."
          precio="$3500"
          imagen="https://picsum.photos/200/200?random=7"
          link="#"
        />
      </div>
    </div>
  );
}

export default App;
