import './App.css'
import CardProduto from '../components/CardProduto.jsx';

export default function App() {
  return (
    <>
      <CardProduto product={'Camisa Polo'} price={15.5} variations={'Azul, Vermelho'}/>
    </>
  );
}