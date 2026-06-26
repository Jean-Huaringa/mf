import "./password-modal-style.css";
import { useState } from "react";

export function PasswordModal({ isOpen, password, onClose, onSuccess }) {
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
    <div className="overlay">
      <div className="modal">
        <div className="info">
          <h2>Ingrese contraseña</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam recusandae aliquid ullam quas reiciendis mollitia temporibus nihil non veritatis, corporis dolore, delectus nemo numquam fugiat adipisci quod odio amet quaerat?</p>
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
          <button onClick={verifyPassword}>Aceptar</button>
          <button onClick={handleClose}>Cancelar</button>
        </div>
      </div>
    </div>
  );
}