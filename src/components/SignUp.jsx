import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";

const SignUp = () => {
    // hooks
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [phone, setPhone] = useState("")
    // 
    const [loading,setLoading] = useState("") //show a message when loading load
    const [success,setSuccess] = useState("") //successfully signed up
    const [error,setError] = useState("")  // incase we get an error
    // function to handle submit
    const submit  =async (e) =>{
        e.preventDefault()//prevent refreshing the browser//update the loading hook with a message
        setLoading("Please wait as we upload your data")
        try{
            // putthe updated hooks data into variables
            const data = new FormData()
            data.append('username',username)
            data.append('email',email)
            data.append('password',password)
            data.append('phone',phone)
            // post data to backend API
            const response = await axios.post("https://collinsswala.alwaysdata.net/api/signup",data)
            // sfter data has been posted succesfully set loading hook variable to be empty
            setLoading("")
            // update success hook with a message
            setSuccess(response.data.success)
            //clear the form fields
            setUsername("")
            setEmail("")
            setPassword("")
            setPhone("")
        }catch (error) {
            setLoading('') // we are updating our hook to be empty
            setError(error.message)
        }

    }

    return (
        <div className="d-flex justify-content-center row text-center">
            <div className="col-md-6 p-2 mt-4 card shadow">
                <h1 className="display-4 text-center">SignUp</h1>
                {success className=""}
                {loading}
                {error}
                <form onSubmit={submit}>
                    <input type="text" className="form-control" placeholder="Enter your username" required value={username} onChange={(e) => setUsername(e.target.value)} /><br />
                    {username}
                    <input type="email" className="form-control" placeholder="Enter your email address" required
                     value={email}
                      onChange={(e) => setEmail(e.target.value)}/> <br />
                    {email}
                    <input type="password" className="form-control" placeholder="Enter your password" required value={password} onChange={(e) => setPassword(e.target.value)} /><br />
                    {password}
                    <input type="text" placeholder="Enter your phone number" className="form-control" required value={phone} onChange={(e) => setPhone(e.target.value)} /><br />
                    {phone}
                    <div className="d-flex justify-content-center">
                    <button type="submit" className="btn btn-primary">SignUp</button>
                    </div>
                    <p className="text-center">Already have an account ? <Link to="/.signin">SignIn</Link></p>
                </form>

            </div>
        </div>
    )
}
    export default SignUp;