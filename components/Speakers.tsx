
import React from 'react';
import { Speaker } from '../types';

interface SpeakersProps {
  onPlayVideo: (videoId: string) => void;
}

const speakers: Speaker[] = [
  {
    name: 'Helena Torres',
    role: 'Terapéut',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
    videoId: 'dQw4w9WgXcQ', // Placeholder Video ID
    bgColor: 'bg-orange-300',
  },
  {
    name: 'Laura Gómez',
    role: 'A adicción',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
    videoId: '3JZ_D3ELwOQ', // Placeholder Video ID
    bgColor: 'bg-fuchsia-500',
  },
  {
    name: 'Olivia Ruiz',
    role: 'Con rebosir',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
    videoId: 'L_LUpnjgPso', // Placeholder Video ID
    bgColor: 'bg-cyan-400',
  },
];

const Speakers: React.FC<SpeakersProps> = ({ onPlayVideo }) => {
  return (
    <section className="py-20 px-4 bg-white relative">
        {/* Decorative shapes */}
        <div className="absolute top-16 left-10 w-0 h-0 border-l-[15px] border-l-transparent border-b-[25px] border-b-fuchsia-400 border-r-[15px] border-r-transparent"></div>
        <div className="absolute top-24 right-10 w-0 h-0 border-l-[12px] border-l-transparent border-t-[20px] border-t-red-500 border-r-[12px] border-r-transparent transform -rotate-45"></div>
        <div className="absolute bottom-1/2 left-1/4 w-0 h-0 border-l-[10px] border-l-transparent border-b-[18px] border-b-yellow-400 border-r-[10px] border-r-transparent transform rotate-12"></div>
        <div className="absolute bottom-1/4 right-1/4 w-0 h-0 border-l-[12px] border-l-transparent border-t-[20px] border-t-cyan-400 border-r-[12px] border-r-transparent"></div>


      <div className="max-w-4xl mx-auto text-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {speakers.map((speaker) => (
            <div
              key={speaker.name}
              className="flex flex-col items-center cursor-pointer group"
              onClick={() => onPlayVideo(speaker.videoId)}
            >
              <div className="relative">
                <div className={`p-1.5 rounded-full ${speaker.bgColor}`}>
                    <img
                      src={speaker.image}
                      alt={speaker.name}
                      className="w-36 h-36 rounded-full object-cover shadow-lg border-4 border-white"
                    />
                </div>
                 <div className="absolute inset-0 rounded-full bg-black bg-opacity-0 group-hover:bg-opacity-40 flex items-center justify-center transition-all duration-300">
                    <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                </div>
              </div>
              <h3 className="mt-5 text-xl font-bold text-gray-800">{speaker.name}</h3>
              <p className="text-gray-600 font-semibold">{speaker.role}</p>
            </div>
          ))}
        </div>
        <h2 className="mt-20 text-4xl font-bold text-gray-800 leading-tight">
          Jesús transforma vidas y puede <br /> transformar la tuya también.
        </h2>
      </div>
    </section>
  );
};

export default Speakers;