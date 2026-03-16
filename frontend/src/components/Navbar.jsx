import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="bg-black text-white p-4 flex justify-between">

      <h1 className="text-xl font-bold">
        MERN Shop
      </h1>

      <div className="space-x-4">

        <Link to="/">Home</Link>

        <Link to="/login">Login</Link>

        <Link to="/signup">Signup</Link>

      </div>

    </nav>
  )
}

export default Navbar