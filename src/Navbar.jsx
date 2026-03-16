import { Link } from "react-router-dom"

const Navbar = () => {
    return(
        <div>
            <ul>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/">Home</Link></li>
            </ul>
        </div>
    )
}

export default Navbar