import style from './foother.module.css';
export default function Footer() {
    return (
        <footer className={style.footer}>
        <p>© {new Date().getFullYear()} Mi Sitio Web. Todos los derechos reservados.</p>
        </footer>
    );
}
