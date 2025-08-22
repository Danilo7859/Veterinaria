import { NavLink } from "react-router-dom";
import styles from "./TopNavbar.module.css";

export default function TopNavbar() {
    return (
        <nav className={styles.topNavbar}>
        <NavLink to="/" className={({ isActive }) => isActive ? styles.active : undefined}>
            Home
        </NavLink>
        <NavLink to="/personas" className={({ isActive }) => isActive ? styles.active : undefined}>
            Personas
        </NavLink>
        <NavLink to="/usuarios" className={({ isActive }) => isActive ? styles.active : undefined}>
            Usuarios
        </NavLink>
        <NavLink to="/tipos" className={({ isActive }) => isActive ? styles.active : undefined}>
            Tipos
        </NavLink>
        </nav>
    );
}
