import axios from "axios";
import { useLocation } from "react-router-dom";
import { useState } from "react";
const MpesaPayment=()=>{
    const[phone,setphone] = useState("")
    const{product} =useLocation().state || {}  
    const[message,setMessage] = useState("")
    const img_url = "https://collinsswala.alwaysdata.net/static/images/"

    const submit = async (e)=>{
        e.preventDefault ()
        setMessage("Medi Kiasi")
        try{
            //craete form data
            const data = new FormData()
            //get the customer phone
            data.append('phone',phone)//state variable
            data.append('amount',product.product_cost)//the amount is coming from the product sent from the home componenet
            //post data to the backend api
            const response = await axios.post("http://collinsswala.alwaysdata.net/api/mpesa_payment",data)
            //update yr hook with a amessage from the backend
            setMessage(response.data.message)
        }catch (error) {
            setMessage(error.message)
        }

    }
    return(
        <div className="row">
           <h3 className="display-4 mt-3"> Lipa Na Mpepe</h3>
           <div className="container col-md-6 mt-5">
            <div className="card p-3 mx-auto">
                <img src={img_url + product.product_photo} alt="product" className="img-fluid mb-2"/>
                <div className="card-body">
                    <h5 className="mb-1"><strong>Product:</strong>{product.product_name}</h5><br/>
                    <p className="mb-2"><strong>Price:</strong>Ksh.{product.product_cost}</p><br/>
                    <form onSubmit={submit}>
                    <input type="text" placeholder="Enter your phone number" className="form-control mb-2 " required value={phone} onChange={ (e)=> setphone (e.target.value)}/><br/>{phone}
                    <button type="submit" className="btn btn-success w-100">Pay Now</button>
                    <p className="text-center mt-2">{message}</p>
                    </form>
                </div>
            </div>
            </div> 
        </div>
    )
}
export default MpesaPayment;