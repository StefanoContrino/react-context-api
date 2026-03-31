import axios from "axios"
import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"

function ProductsDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null)

    function getData() {

        let url = `https://fakestoreapi.com/products/${id}`

        axios.get(url).then((res) => {
            setProduct(res.data);
        }).catch(error => {
            console.error("Ops... Qualcosa è andato storto:", error.message);
        })
    }

    useEffect(getData, [id])

    if (product == null) {
        return <h1>Caricamento...</h1>
    } else {
        return <>

            <div className='container-flex wrap'>
                <div className='card container-flex'>
                    <div className='first-sec'>
                        <img className='p-img' src={product.image} onError={(e) => {
                            e.target.src = "https://sites.duke.edu/dek23/wp-content/themes/koji/assets/images/default-fallback-image.png";
                        }} />

                    </div>
                    <div className='second-sec'>
                        <a href="" className="p-link"><h3>{product.title}</h3></a>
                        <h4>{product.price}€</h4>
                        <p className='text-sec'>{product.description}</p>
                        <p>Rating: {product.rating.rate}</p>
                        <p>{product.category}</p>
                        <Link to={`/Products`} className="link">Torna ai prodotti</Link>
                        <Link to={`/ProductsDetails/${parseInt(id) + 1}`} className="link">Vai al prossimo prodotto</Link>
                        <Link to={`/ProductsDetails/${parseInt(id) - 1}`} className="link">Vai al prodotto precedente</Link>
                    </div>
                </div>
            </div>

        </>
    }
}

export default ProductsDetails