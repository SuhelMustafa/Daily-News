import { use } from "react";
import { Link, useNavigate } from "react-router"
import { AuthContext } from "../../provider/AuthContext";

function Register() {
    const {createUser, setUser, updateUser} = use(AuthContext);

    const navigate = useNavigate();

    const handleRegister = (event) =>{
        event.preventDefault();
        const name = event.target.name.value;
        const photo = event.target.photo.value;
        const email = event.target.email.value;
        const password = event.target.password.value;
        console.log(name, photo, email, password)

        createUser(email, password)
        .then(result =>{
           const user = result.user;
           updateUser({displayName: name, photoURL: photo}).then(()=>{

               setUser({...user, displayName: name, photoURL: photo})
               navigate("/")
           })
           .catch(error =>{
            console.log(error.message)
            setUser(user)
           })
        })
        .catch(error =>{
            console.log(error.message)
        })
        
    }

  return (
    <div>
       <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center">Register Your Account</h2>
      <form onSubmit={handleRegister} className="card-body">
        <fieldset className="fieldset">

          {/* Name */}
          <label className="label">Your Name</label>
          <input type="text" className="input" placeholder="Name" name="name" required/>

          {/* PhotoURl */}
          <label className="label">Photo URL</label>
          <input type="text" className="input" placeholder="Photo url" name="photo" required/>

          {/* email */}
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" name="email" required/>

          {/* password */}
          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" name="password" required/>

          
          <button type="submit" className="btn btn-neutral mt-4">Register</button>

          <p> Already have an account?
            <Link className="text-secondary" to="/auth/login"> Login</Link>
          </p>
          
        </fieldset>
      </form>
    </div>

    </div>
    </div>
  )
}

export default Register