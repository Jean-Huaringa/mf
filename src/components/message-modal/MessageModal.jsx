import "./message-modal-style.css";

export function MessageModal({ isOpen, message, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="message-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Mensaje desbloqueado</h2>

        <p>{message}</p>

        <div className="buttons">
          <button onClick={onClose}>Cerrar</button>
        </div>
      </div>
    </div>
  );
}