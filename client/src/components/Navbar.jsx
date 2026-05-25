import { Link } from "react-router-dom"

function Navbar() {
  return (
    <div className="bg-black text-white p-4 flex gap-6 justify-center">
      
      <Link to="/">Login</Link>

      <Link to="/signup">Signup</Link>

      <Link to="/dashboard">Dashboard</Link>

    </div>
  )
}

export default Navbar