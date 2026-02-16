import { Route, Routes } from 'react-router-dom'
import { Link } from 'react-router-dom'
import './App.css'
import Navbar from './Navbar/Navbar'

function App() {
    return (
        <div>
            <div className='header'>
                <p>InterviewPrep Hub</p>
                <div>
                    <button className='whit'>Sign up</button>
                    <button className='blac'>Log in</button>
                </div>
            </div>


            <Routes>
                <Route path="/" element={<Navbar />} />
                <Route path="/my-content" element={<h1>My content</h1>} />
                <Route path="/marketplace" element={<h1>Marketplace</h1>} />
                <Route path="/my-pyrchases" element={<h1>My pyrchases</h1>} />
                <Route path="/admin" element={<h1>Admin</h1>} />
            </Routes>


            <div className="footer">

                <p>© 2026</p>
                <div className='footer-center'><Link to="/my-pyrchases">My pyrchases</Link>
                <Link to="./admin">Admin</Link>
                <Link to="/">Home</Link>
                <Link to="my-content">My content</Link>
                <Link to="/marketplace">Marketplace</Link></div>
                <p>InterviewPrep Hub</p>
            </div>
        </div>
    )
}

export default App
