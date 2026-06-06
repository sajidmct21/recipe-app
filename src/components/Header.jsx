import './Header.css';
import { GiSpoon } from 'react-icons/gi';
import { BiSolidUserCircle } from 'react-icons/bi'
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';

const Header = () => {
    const navigate = useNavigate();
    return (
        <div className="header-container header">
            <Link to={'/'}>
                    <img className="logo" src={logo} alt="Logo" width="100px" height="30px"/>
            </Link>
            {/* <BiSolidUserCircle className='user-img' /> */}
                <button onClick={() => {
                    localStorage.removeItem("isLoggedIn");
                    localStorage.removeItem("currentUser");
                    navigate("/login");
                }}>Logout</button>
        </div>
    )
}

export default Header;