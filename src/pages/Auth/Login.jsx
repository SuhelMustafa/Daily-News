import { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router"
import { AuthContext } from "../../provider/AuthContext";

function Login() {
    const [error, setError] = useState("");

    const {singIn} = use(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const handleLogIn = (event) =>{
        event.preventDefault();
        const email = event.target.email.value;
        const password = event.target.password.value;
        singIn(email, password)
        .then(result =>{
            console.log(result.user)
            navigate(`${location.state ? location.state : "/"}`)
        })
        .catch(error =>{
            console.log(error.message)
            setError(error.message)
        })
    }
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center">Login Your Account</h2>
      <form onSubmit={handleLogIn} className="card-body">
        <fieldset className="fieldset">
            {/* email */}
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" name="email"/>
          {/* password */}
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" name="password"/>
          
          <div><a className="link link-hover">Forgot password?</a></div>
          {
            error && <p className="text-red-500">{error}</p>
          }
          <button type="submit" className="btn btn-neutral mt-4">Login</button>
          <p> Don't have an account?
            <Link className="text-secondary" to="/auth/register"> Register</Link>
          </p>
        </fieldset>
      </form>
    </div>

    </div>
  )
}

export default Login