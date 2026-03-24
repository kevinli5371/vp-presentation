import { NavLink } from 'react-router-dom'
import csaLogo from '../assets/csa-logo.png'
import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <NavLink to="/" className={styles.logo}>
        <img src={csaLogo} alt="CSA Logo" className={styles.logoImg} />
        <span>Kevin for <strong>VP Prod!</strong></span>
      </NavLink>

      <ul className={styles.links}>
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) => isActive ? styles.active : undefined}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/experience"
            className={({ isActive }) => isActive ? styles.active : undefined}
          >
            Experience
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/vision"
            className={({ isActive }) => isActive ? styles.active : undefined}
          >
            Vision
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}
