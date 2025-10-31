
import React from 'react';

interface VideoModalProps {
  videoId: string;
  onClose: () => void;
}

const VideoModal: React.FC<VideoModalProps> = ({ videoId, onClose }) => {
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-black rounded-lg overflow-hidden shadow-2xl mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-2 right-3">
          <button
            onClick={onClose}
            className="text-white text-3xl hover:text-gray-300 transition-colors"
            aria-label="Close"
          >
            &times;
          </button>
        </div>
        <div className="aspect-w-16 aspect-h-9">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
