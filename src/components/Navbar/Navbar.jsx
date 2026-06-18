import { Link, NavLink } from "react-router"
import userIcon from '../../assets/user.png'
import { use } from "react"
import { AuthContext } from "../../provider/AuthContext"
function Navbar() {
  const {user, logOut} = use(AuthContext)

  const handleLogOut = () =>{
    logOut().then(() =>{
      alert("logout successful")
    }).catch(error =>{
      console.log(error.message)
    })
  }


  return (
    <div className="flex justify-between items-center">
      <div className="">{user && user.email}</div>
      <div className="nav flex gap-4 text-accent">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/carrer">Carrer</NavLink>
      </div>
      <div className="login-btn flex gap-3">
        <img className="w-10 rounded-full" src={`${user ? user.photoURL : userIcon}`} alt="" />
        {
          user ? <button onClick={handleLogOut} className="btn btn-primary px-10">Logout</button> : <Link to="/auth/login" className="btn btn-primary px-10">Login</Link>
        }
        
      </div>
      
    </div>
  )
}

export default Navbar