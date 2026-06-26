import "./card-style.css";

export function Card({ isActive, onClick }) {
  return (
    <div
      className={`card ${isActive ? "active" : "inactive"}`}
      onClick={onClick}
    >
      <i className={`bi ${isActive ? "bi-unlock" : "bi-lock"}`}></i>
    </div>
  );
}