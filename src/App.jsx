import { Routes, Route, NavLink } from 'react-router-dom'
import { Products } from './pages/Products'
import { Single } from './pages/Single'
import { New } from './pages/New'
import { Mod } from './pages/Mod'
import { Del } from './pages/Del'

import './App.css'

export const App = () => {

  return (
    <>
      <nav className="navbar navbar-expand-sm navbar-light bg-light">
       <div className="container-fluid">
    <NavLink className="navbar-brand" to="/"> Egy majdnem jó feladat</NavLink>

    {/*kene ha vona*/}
    <button 
      className="navbar-toggler" 
      type="button" 
      data-bs-toggle="collapse" 
      data-bs-target="#navbarNav" 
      aria-controls="navbarNav" 
      aria-expanded="false" 
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav">
          <li className="nav-item">
            <NavLink to={'/'} className={({isActive}) => 
            "nav-link" + (isActive ? " active" : "")}>
            <span className="nav-link"><i className="bi bi-text-paragraph"></i>FelhasználóK</span>
            </NavLink>
          </li>
                    <li className="nav-item">
            <NavLink to={'/product-new'} className={({isActive}) => 
            "nav-link" + (isActive ? " active" : "")}>
            <span className="nav-link"><i className="bi bi-pencil-square"></i>Új felhasználók</span>
            </NavLink>
          </li>
                    <li className="nav-item">
            <NavLink to={'/product-mod/:productId'} className={({isActive}) => 
            "nav-link" + (isActive ? " active" : "")}>
            <span className="nav-link"><i className="bi bi-text-paragraph"></i>Módosítás</span>
            </NavLink>
          </li>
            <li className="nav-item">
            <NavLink to={'/product/:productId'} className={({isActive}) => 
            "nav-link" + (isActive ? " active" : "")}>
            <span className="nav-link"><i className="bi bi-text-paragraph"></i>Felhasználók Id</span>
            </NavLink>
          </li>
           <li className="nav-item">
            <NavLink to={'/product-del/:productId'} className={({isActive}) => 
            "nav-link" + (isActive ? " active" : "")}>
            <span className="nav-link"><i className="bi bi-text-paragraph"></i>Törlés</span>
            </NavLink>
          </li>
        </ul>
      </div>
      </div>
    </nav>

      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/product-new" element={<New />} />
        <Route path="/product-mod/:productId" element={<Mod />} />
        <Route path="/product/:productId" element={<Single />} />
        <Route path="/product-del/:productId" element={<Del />} />
      </Routes>
    </>
  )
}

export default App
