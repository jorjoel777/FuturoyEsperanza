
import React from 'react';
import CalendarIcon from './icons-redesigned/CalendarIcon';
import ClockIcon from './icons-redesigned/ClockIcon';
import LocationPinIcon from './icons-redesigned/LocationPinIcon';
import ChatBubbleIcon from './icons-redesigned/ChatBubbleIcon';
import CityscapeSmall from './icons-redesigned/CityscapeSmall';

const EventInfo: React.FC = () => {
  return (
    <section className="py-20 px-4 relative">
        {/* Decorative shapes */}
        <div className="absolute top-16 left-1/4 w-0 h-0 border-l-[12px] border-l-transparent border-t-[20px] border-t-yellow-400 border-r-[12px] border-r-transparent transform -rotate-45"></div>
        <div className="absolute top-1/2 right-1/4 w-0 h-0 border-l-[15px] border-l-transparent border-b-[25px] border-b-cyan-300 border-r-[15px] border-r-transparent"></div>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="flex items-center space-x-4">
            <LocationPinIcon className="w-8 h-8 text-blue-600 flex-shrink-0" />
            <span className="text-3xl font-bold text-gray-800">21 de marzo</span>
          </div>
          <div className="flex items-center space-x-4">
            <ClockIcon className="w-8 h-8 text-blue-600 flex-shrink-0" />
            <span className="text-3xl font-bold text-gray-800">Desde las 18:00 h</span>
          </div>
          <div className="flex items-center space-x-4">
            <CalendarIcon className="w-8 h-8 text-blue-600 flex-shrink-0" />
            <span className="text-3xl font-bold text-gray-800">Fira de Manresa</span>
          </div>
        </div>
        <div className="relative">
          <div className="flex items-center mb-4">
            <ChatBubbleIcon className="w-8 h-8 text-yellow-400 mr-2 flex-shrink-0" />
            <h3 className="text-2xl font-bold text-gray-800">Un evento que puede cambiar tu vida</h3>
          </div>

          <div className="text-gray-600 space-y-4">
            <p>
              Sin importar lo que estes pasando en este momento de tu vida.. un divorcio, la pérdida de un trabajo, la falta de un ser querido o quien un extrañas o quizas una adicción que no puedes dejar.
            </p>
            <p>
              Te invitamos a un evento que puede cambiar tu vida a mejor.
            </p>
          </div>
          <div className="mt-6 text-gray-300">
            <CityscapeSmall />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventInfo;