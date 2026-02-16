import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
    return (
        <div>
            <nav className="navbar">
                <Link to="/">Home</Link>
                <Link to="/my-content">My content</Link>
                <Link to="/marketplace">Marketplace</Link>
                <Link to="/my-purchases">My pyrchases</Link>
                <Link to="admin">Admin</Link>
                <Link to="<back">Back</Link>
            </nav>
            
        </div>

    )
}

export default Navbar
