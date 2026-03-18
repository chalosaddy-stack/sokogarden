import React, { useState } from "react";
import { Link } from "react-router-dom";

const SignUp = () => {
    // hooks
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [phone, setPhone] = useState("")
    
    const handleSubmit = (evt) => {
        evt.preventDefault();
        // For now just log values; replace with API call as needed
        console.log({ username, email, password, phone });
    }
    return (
        <div className="d-flex justify-content-center row">
            <div className="col-md-6 p-2 mt-4 card shadow">
                <form onSubmit={handleSubmit}>
                    <input type="text" className="form-control" placeholder="Enter your username" required value={username} onChange={(e) => setUsername(e.target.value)} /><br />
                    {username}
                    <input type="email" className="form-control" placeholder="Enter your email address" required
                     value={email}
                      onChange={(e) => setEmail(e.target.value)}/> <br />
                    {email}
                    <input type="password" className="form-control" placeholder="Enter your password" required value={password} onChange={(e) => setPassword(e.target.value)} /><br />
                    <input type="text" placeholder="Enter your phone number" className="form-control" required value={phone} onChange={(e) => setPhone(e.target.value)} /><br />
                    <button type="submit" className="btn btn-primary">SignUp</button>
                    <p className="text-center">Already have an account ? <Link to="/signin">SignIn</Link></p>
                </form>

            </div>
        </div>
    )
}
export default SignUp;