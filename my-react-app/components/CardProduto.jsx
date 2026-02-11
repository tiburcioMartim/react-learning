export default function CardProduto( {product, price, variations} ) {
    return (
        <div>
            <h2>{product}</h2>
            <p className="card-price">{price}</p>
            <p className="card-variation">{variations}</p>
        </div>
    );
}