import { useState } from "react";
import "./App.css";
import { Card } from "./components/card/Card";
import { PasswordModal } from "./components/password-modal/PasswordModal";

const initialCards = [
  { isActive: false, password: "1111" },
  { isActive: false, password: "2222" },
  { isActive: false, password: "3333" },
  { isActive: false, password: "4444" },
  { isActive: false, password: "5555" },
  { isActive: false, password: "6666" },
  { isActive: false, password: "7777" },
  { isActive: false, password: "8888" },
  { isActive: false, password: "9999" },
  { isActive: false, password: "1010" },
  { isActive: false, password: "2020" },
  { isActive: false, password: "3030" },
  { isActive: false, password: "4040" },
];

function App() {
  const [cards, setCards] = useState(initialCards);
  const [selectedCardIndex, setSelectedCardIndex] = useState(null);

  function openModal(index) {
    if (cards[index].isActive) return;
    setSelectedCardIndex(index);
  }

  function closeModal() {
    setSelectedCardIndex(null);
  }

  function unlockCard() {
    setCards((prevCards) =>
      prevCards.map((card, index) =>
        index === selectedCardIndex
          ? { ...card, isActive: !card.isActive }
          : card
      )
    );

    closeModal();
  }

  const selectedCard =
    selectedCardIndex !== null ? cards[selectedCardIndex] : null;

  return (
    <>
      <div className="celdas">
        {cards.map((card, index) => (
          <Card
            key={index}
            isActive={card.isActive}
            onClick={() => openModal(index)}
          />
        ))}
      </div>

      <PasswordModal
        isOpen={selectedCardIndex !== null}
        password={selectedCard?.password}
        onClose={closeModal}
        onSuccess={unlockCard}
      />
    </>
  );
}

export default App;