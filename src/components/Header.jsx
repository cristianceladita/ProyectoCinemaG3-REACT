import Logo from "../images/logocinema.png";
import { Link } from 'react-router-dom'



const Header = () => {
  return (
    <header className="container-fluid bg-dark-3 header-menu">
      <div  id="menu" className="container d-flex justify-content-between  ">
        <div className="logo py-2">
          <Link to='/'>
            <img className="logo-img " src={Logo}></img>
          </Link>
        </div>
        <div className="login d-flex flex-column gap-3 ">
          <nav className="nav-login d-flex justify-content-end ">
            <button
              className="btn btn-dark btn-login-a"
              data-bs-toggle="modal"
              data-bs-target="#loginmodal"
            >
              LOGIN
            </button>
            <button className="btn btn-dark btn-login" data-bs-toggle="modal"
            data-bs-target="#registromodal"
            >REGISTRARTE</button>
          </nav>
          <nav className="nav-menu text-light">
            <ul className="text-decoration-none d-flex align-items-stretch">
              <li className="text-light">
                < Link className={(isActive) => ( isActive ? 'active-menu' : '') } to='/' >HOME</Link></li>
              <li> < Link to='/peliculas' >PELICULAS</Link></li>
              <li> < Link to='/salas' >SALAS</Link></li>
              <li> < Link to='/promociones' >PROMOCIONES</Link></li>
            </ul>
          </nav>
        </div>
      </div>
      {/* MODALES */}

     
    </header>
  );
};

export default Header;
