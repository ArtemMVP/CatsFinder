
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/auth.store'
import styles from './Navbar.module.css'

export default function Navbar(){
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  function onLogout(){ signOut(); navigate('/'); }

  return (
    <div className="navbar">
      <div className="nav-inner container">
        <Link to="/" className="brand">
          <span className="brand-badge" />
          Cats Finder
        </Link>
        <nav className={styles.nav}>
          <NavLink to="/" className={({isActive})=> isActive ? styles.active : styles.link}>Главная</NavLink>
          <NavLink to="/breeds-guide" className={({isActive})=> isActive ? styles.active : styles.link}>Справочник пород</NavLink>
          <NavLink to="/about" className={({isActive})=> isActive ? styles.active : styles.link}>О проекте</NavLink>
          {user && <NavLink to="/dashboard" className={({isActive})=> isActive ? styles.active : styles.link}>Кабинет</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin" className={({isActive})=> isActive ? styles.active : styles.link}>Админка</NavLink>}
        </nav>
        <div className="actions">
          {!user ? (
            <>
              <Link to="/login"><button>Войти</button></Link>
              <Link to="/register"><button className={styles.ghost}>Регистрация</button></Link>
            </>
          ) : (
            <>
              <span className="tag">Привет, {user.name}{user.role==='admin'?' (admin)':''}</span>
              <button onClick={onLogout}>Выйти</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}


