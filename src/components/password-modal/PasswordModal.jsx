import "./password-modal-style.css";
import { useState } from "react";

export function PasswordModal({ isOpen, password, description, onClose, onSuccess }) {
  const [inputPassword, setInputPassword] = useState("");

  if (!isOpen) return null;

  function verifyPassword() {
    if (inputPassword === password) {
      setInputPassword("");
      onSuccess();
    } else {
      alert("Contraseña incorrecta");
    }
  }

  function handleClose() {
    setInputPassword("");
    onClose();
  }

  return (
    <div className="overlay" onClick={handleClose}>
      <div
        className="password-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="info">
          <h2>Ingrese contraseña</h2>
          <p>{description}</p>
        </div>

        <input
          id="password"
          name="password"
          type="password"
          placeholder="Ingresa la contraseña"
          value={inputPassword}
          onChange={(e) => setInputPassword(e.target.value)}
        />

        <div className="buttons">
          <button onClick={handleClose}>Cancelar</button>
          <button onClick={verifyPassword}>Aceptar</button>
        </div>
      </div>
    </div>
  );
}