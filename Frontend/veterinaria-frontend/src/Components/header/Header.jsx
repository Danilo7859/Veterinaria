// Header.jsx
import styles from "./Header.module.css";
import logo from "../../assets/logo.webp"; 

export default function Header() {
    return (
        <header className={styles.header}>
        <img src={logo} alt="Logo Garra" className={styles.logo} />
        <h1 className={styles.title}>Tienda para productos de mascotas Garra</h1>
        </header>
    );
}
