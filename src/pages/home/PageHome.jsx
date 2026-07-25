import { useState } from "react";
import { Card } from "../../components/card/Card";
import { PasswordModal } from "../../components/password-modal/PasswordModal";
import { MessageModal } from "../../components/message-modal/MessageModal";
import "./page-home.css";

const initialCards = [
  {
    id: 1,
    isActive: false,
    password: "1111",
    description: "descripcion 1111",
    message: "Mensaje de la card 1",
  },
  {
    id: 2,
    isActive: false,
    password: "2222",
    description: "descripcion 2222",
    message: "Mensaje de la card 2",
  },
  {
    id: 3,
    isActive: false,
    password: "3333",
    description: "descripcion 3333",
    message: "Mensaje de la card 3",
  },
  {
    id: 4,
    isActive: false,
    password: "4444",
    description: "descripcion 4444",
    message: "Mensaje de la card 4",
  },
  {
    id: 5,
    isActive: false,
    password: "5555",
    description: "descripcion 5555",
    message: "Mensaje de la card 5",
  },
  {
    id: 6,
    isActive: false,
    password: "6666",
    description: "descripcion 6666",
    message: "Mensaje de la card 6",
  },
  {
    id: 7,
    isActive: false,
    password: "7777",
    description: "descripcion 7777",
    message: "Mensaje de la card 7",
  },
  {
    id: 8,
    isActive: false,
    password: "8888",
    description: "descripcion 8888",
    message: "Mensaje de la card 8",
  },
  {
    id: 9,
    isActive: false,
    password: "9999",
    description: "descripcion 9999",
    message: "Mensaje de la card 9",
  },
  {
    id: 10,
    isActive: false,
    password: "1010",
    description: "descripcion 1010",
    message: "Mensaje de la card 10",
  },
  {
    id: 11,
    isActive: false,
    password: "2020",
    description: "descripcion 2020",
    message: "Mensaje de la card 11",
  },
  {
    id: 12,
    isActive: false,
    password: "3030",
    description: "descripcion 3030",
    message: "Mensaje de la card 12",
  },
  {
    id: 13,
    isActive: false,
    password: "4040",
    description: "descripcion 4040",
    message: "Mensaje de la card 13",
  },
];

export function PageHome({ onLogout }) {
  const [cards, setCards] = useState(() => {
    const unlockedCardIds = JSON.parse(
      localStorage.getItem("unlockedCards") || "[]"
    );

    return initialCards.map((card) => ({
      ...card,
      isActive: unlockedCardIds.includes(card.id),
    }));
  });

  const [selectedCardIndex, setSelectedCardIndex] = useState(null);
  const [modalType, setModalType] = useState(null);

  const allCardsUnlocked = cards.every((card) => card.isActive);

  function openModal(index) {
    setSelectedCardIndex(index);

    if (cards[index].isActive) {
      setModalType("message");
    } else {
      setModalType("password");
    }
  }

  function closeModal() {
    setSelectedCardIndex(null);
    setModalType(null);
  }

  function unlockCard() {
    setCards((prevCards) => {
      const updatedCards = prevCards.map((card, index) =>
        index === selectedCardIndex
          ? { ...card, isActive: true }
          : card
      );

      const unlockedCardIds = updatedCards
        .filter((card) => card.isActive)
        .map((card) => card.id);

      localStorage.setItem(
        "unlockedCards",
        JSON.stringify(unlockedCardIds)
      );

      return updatedCards;
    });

    setModalType("message");
  }

  /*
  function resetProgress() {
    localStorage.removeItem("unlockedCards");
    setCards(initialCards);
    closeModal();
  }
    */

  const selectedCard =
    selectedCardIndex !== null ? cards[selectedCardIndex] : null;

  return (
    <>
      <div className="home-actions">
        <button className="logout-btn" onClick={onLogout}>
          <i class="bi bi-box-arrow-left"></i>
        </button>
        {/**
        <button onClick={resetProgress}>
          Reiniciar paneles
        </button>
         */}
      </div>

      {allCardsUnlocked ? (
        <div className="final-panel">
          <h2>¡Todos los paneles fueron desbloqueados!</h2>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente laborum dolore at dolores quasi exercitationem voluptatum accusantium velit odio quod. Omnis, explicabo deleniti eos soluta ipsa saepe corporis dolorem cumque.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente laborum dolore at dolores quasi exercitationem voluptatum accusantium velit odio quod. Omnis, explicabo deleniti eos soluta ipsa saepe corporis dolorem cumque.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente laborum dolore at dolores quasi exercitationem voluptatum accusantium velit odio quod. Omnis, explicabo deleniti eos soluta ipsa saepe corporis dolorem cumque.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente laborum dolore at dolores quasi exercitationem voluptatum accusantium velit odio quod. Omnis, explicabo deleniti eos soluta ipsa saepe corporis dolorem cumque.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente laborum dolore at dolores quasi exercitationem voluptatum accusantium velit odio quod. Omnis, explicabo deleniti eos soluta ipsa saepe corporis dolorem cumque.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Sapiente laborum dolore at dolores quasi exercitationem voluptatum accusantium velit odio quod. Omnis, explicabo deleniti eos soluta ipsa saepe corporis dolorem cumque.
          </p>
        </div>
      ) : (
        <div className="celdas">
          {cards.map((card, index) => (
            <Card
              key={card.id}
              isActive={card.isActive}
              onClick={() => openModal(index)}
            />
          ))}
        </div>
      )}

      <PasswordModal
        isOpen={modalType === "password"}
        password={selectedCard?.password}
        description={selectedCard?.description}
        onClose={closeModal}
        onSuccess={unlockCard}
      />

      <MessageModal
        isOpen={modalType === "message"}
        message={selectedCard?.message}
        onClose={closeModal}
      />
    </>
  );
}