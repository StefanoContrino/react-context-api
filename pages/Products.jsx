import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { useBudgetMode } from "../contexts/BudgetContext"

function Products() {

    const [product, setProduct] = useState(null)

    const { preferences } = useBudgetMode()

    function getData() {

        let url = `https://fakestoreapi.com/products`

        axios.get(url).then((res) => {
            setProduct(res.data);
        }).catch(error => {
            console.error("Ops... Qualcosa è andato storto:", error.message);
        })
    }

    useEffect((getData), [])

    let filteredProducts = product

    if (product == null) {
        return <h1>Caricamento...</h1>
    }

    if (preferences.budgetMode) {
        filteredProducts = product.filter(p => p.price <= 30)
    }

    return <>

        <div className='container-flex wrap'>
            {filteredProducts.map(p => {
                return <div className='card container-flex'>
                    <div className='first-sec'>
                        <img className='p-img' src={p.image} onError={(e) => {
                            e.target.src = "https://sites.duke.edu/dek23/wp-content/themes/koji/assets/images/default-fallback-image.png";
                        }} />

                    </div>
                    <div className='second-sec'>
                        <h3>{p.title}</h3>
                        <h4>{p.price}€</h4>
                        <Link to={`/ProductsDetails/${p.id}`} className="link">Vai ai dettagli</Link>
                    </div>
                </div>
            })

            }
        </div>

    </>
}

export default Products