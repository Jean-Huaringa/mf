import { useState } from "react";
import "./form-login-style.css";

export function Formlogin({ onLogin }) {
  const USER = "admin";
  const PASSWORD = "123456";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = () => {
    if (username === USER && password === PASSWORD) {
      setError("");
      onLogin();
    } else {
      setError("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="form-login">
      <h2>Iniciar Sesión</h2>

      <div className="body">
        <div className="cont-input">
          <label>Usuario</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="cont-input">
          <label>Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </div>

      <button onClick={login}>Iniciar Sesión</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}