import axios from "axios"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
const SignIn = () => {
    // hooks
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState("")

    const navigate = useNavigate();//useNavigate is fr redirection

    const signin = async (e) => {
        e.preventDefault()
        setLoading("please wait as we log you in...")
        try {
            const data = new FormData()
            data.append('username', username)
            data.append('password', password)

            const response = await axios.posth('', data)
            // After successfull log in,clear the setloading hook
            setLoading("")
            //   check if response has a user
            if (response.data.user) {
                // if user found,store the details in local storage
                localStorage.setItem("user", JSON.stringify(response))
                navigate("/")
            }
            else {
                setError(response.data.message)
            }

        } catch (error) {
            setLoading("")
            setError(error.response.data.message)
        }
    }
    return (
        <div className="row d-flex justify-content-center mt-4">
            <div className="col-md-6 card shadow bg-light">
                <h1 className="disply-4 fw-bold text-center"><i>Sign In</i></h1>
                {loading}
                {error}
                <form onSubmit={signin}>
                    <fieldset>
                    <input type="text" placeholder="Username" className="form-control" required value={username}
                    onChange={(e) => setUsername(e.target.value)} /><br /><br />
                        {username}
                    <input type="password" placeholder="Password" className="form-control" required value={password} onChange={(e) => setPassword(e.target.value)} /><br /><br />
                        {password}
                    </fieldset>
                    <div className="justify-content-center d-flex">
                        <button type="submit" className="btn btn-success text-center">Sign In</button>
                    </div><br /><br />
                </form>
                <p className="text-center"><b>Don't have an account,,,Sign Up now...</b></p>
                <Link to="/signup" className="text-center">Sign Up</Link>
            </div>
        </div>
    )
}
export default SignIn