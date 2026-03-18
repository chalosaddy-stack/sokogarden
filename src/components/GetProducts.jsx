import axios from "axios"
import React, { useEffect, useState } from "react"
import { Navigate, useNavigate } from "react-router-dom"
const GetProduct = () => {
    const [products, setproducts] = useState([]) // this is an empy array .. to handle the data from the backend
    const [loading, setLoading] = useState("")
    const [error, setError] = useState("")
    const image_URL = 'https://collinsswala.alwaysdata.net/static/images/'
    const navigate = useNavigate()//navigation from one component to another
    // function to get the products
    const getproduct = async () => {
        setLoading("Medi Kiasi..")
        try {
            //connect to our backend api
            const response = await axios.get("https://collinsswala.alwaysdata.net/api/get_product_details")
            console.log(response)
            setproducts (response.data) 
            setLoading("")

        } catch (error) {
            setLoading("")
            setError("something went wrong")
        }
    }
    useEffect(() => {
        getproduct()
    }, [])
    return (
        <div className="row">
            <h3 className="display-4 mt-3">Available Products</h3>

            {loading}
            {error}
            {products.map((product)=>(
                <div className="text-center col-md-3 mb-4">
                {/* card with equal size */}
                <div className="card shadow"></div>
                <img src={image_URL + product.product_photo} alt="product" className="product_img" />
                <div className=" card-body">
                    <h5 className="text-warning">{product.product_name}</h5>
                    <p className="text-muted">{product.product_description}</p>
                    <b className="text-warning">{product.product_cost}</b>
                    <button className="btn btn-dark mt-2 w-100" onClick={()=>navigate('/mpesa',{state:{product}})}>Buy Now</button>
                </div>
            </div>
            ))}
        </div>

    )
}
export default GetProduct