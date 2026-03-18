import React from "react";
import { useState } from "react"
import axios from "axios"

const AddProducts = () => {
    const [Productname, setProductname] = useState("");
    const [Productdescription, setProductdescription] = useState("");
    const [Productcost, setProductcost] = useState("");
    const [Productphoto, setProductphoto] = useState("");
    
    const [ loading,setLoading] = useState("");
    const [success,setSuccess] = useState("");
    const [error,seterror] = useState("")

    
       const submit = async (e) => {
            e.preventDefault()
            setLoading("please wait as we upload your product...")
            try {
                const data = new FormData()
                data.append('Productname', Productname)
                data.append('Productcost', Productcost)
                data.append('ProductDescription', Productdescription)
                data.append('productphoto',Productphoto)

                const response = await axios.post('/api/products', data)
                setLoading("")
                setSuccess("Product uploaded successfully!")
            } catch (error) {
                setLoading("")
                seterror("Product upload unsuccessful")
            }
        }

    return (
        <div className="d-flex justify-content-center row">
            <div className="col-md-6 p-2 mt-4 card shadow">
                {loading}
                {error}
                {success}
                <h1 className="display-4 text-center text-bold">Upload Products</h1>
                <form onSubmit={submit}>
                    <input type="text" className="form-control" placeholder="Enter your Product Name" required value={Productname} onChange={(e) => setProductname(e.target.value)} /><br />{Productname}
                     <textarea type="text" className="form-control" placeholder="Describe your product" required value={Productdescription} onChange={(e) => setProductdescription(e.target.value)} /><br/>{Productdescription}
                    <input type="number" className="form-control" placeholder="Enter Product Cost" required value={Productcost}  onChange={(e) => setProductcost(e.target.value)}/><br/>{Productcost}
                    <input type="file" className="form-control" accept="image"required accepted="image/*" onChange={(e) => setProductphoto(e.target.files[0])}/><br/>
                    <button type="submit" className="btn btn-primary">Upload Product</button>
                </form>
            </div>
        </div>
    )
}
export default AddProducts;