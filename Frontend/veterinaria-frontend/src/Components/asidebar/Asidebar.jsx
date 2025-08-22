
import { Link } from "react-router-dom";
import styles from "./Asidebar.module.css";

export default function Asidebar() {
    return (
        <aside className={styles.sidebar}>
        <h2 className={styles.title}>Menú</h2>
        <nav className={styles.nav}>
            <Link to="/" className={styles.link}>Home</Link>
            <Link to="/personas" className={styles.link}>Personas</Link>
            <Link to="/usuarios" className={styles.link}>Usuarios</Link>
            <Link to="/tipos" className={styles.link}>Tipos</Link>
        </nav>
        </aside>
    );
}
