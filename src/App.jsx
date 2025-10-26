import { useState } from 'react';
import Modal from './Modal';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="app">
      <button onClick={openModal} className="login-button">
        Login
      </button>
      {isModalOpen && <Modal onClose={closeModal} />}
    </div>
  );
}

export default App;
