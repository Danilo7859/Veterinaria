
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthService } from "../../api/service/AuthService";

export default function Login() {
    const navigate = useNavigate();

    const [credentials, setCredentials] = useState({
        usuario: "",
        pass: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await AuthService.login(credentials);

            if (response.data) {
                navigate("/"); 
            }
        } catch (err) {
            setError("Usuario o contraseña incorrectos");
        }
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>🔑 Inicia sesión</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="usuario"
                    placeholder="Usuario"
                    value={credentials.usuario}
                    onChange={handleChange}
                    required
                />
                <br />
                <input
                    type="password"
                    name="pass"
                    placeholder="Contraseña"
                    value={credentials.pass}
                    onChange={handleChange}
                    required
                />
                <br />
                <button type="submit">Entrar</button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}
