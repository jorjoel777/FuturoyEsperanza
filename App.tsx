
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Speakers from './components/Speakers';
import EventInfo from './components/EventInfo';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';

const App: React.FC = () => {
  const [modalState, setModalState] = useState<{ isOpen: boolean; videoId: string }>({
    isOpen: false,
    videoId: '',
  });

  const openModal = (videoId: string) => {
    setModalState({ isOpen: true, videoId });
  };

  const closeModal = () => {
    setModalState({ isOpen: false, videoId: '' });
  };

  return (
    <div className="bg-white min-h-screen">
      <Header />
      <main className="max-w-5xl mx-auto">
        <Hero />
        <Speakers onPlayVideo={openModal} />
        <EventInfo />
        <RegistrationForm />
      </main>
      <Footer />
      {modalState.isOpen && (
        <VideoModal videoId={modalState.videoId} onClose={closeModal} />
      )}
    </div>
  );
};

export default App;