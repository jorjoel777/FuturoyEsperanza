
import React, { useState, FormEvent } from 'react';
import WhatsappIcon from './icons-redesigned/WhatsappIcon';

const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { name, email, phone } = formData;
    const mailtoLink = `mailto:jorbre@gmail.com?subject=Registro Evento Futuro y Esperanza&body=Nombre: ${name}%0D%0AEmail: ${email}%0D%0ATeléfono: ${phone}`;
    window.location.href = mailtoLink;
    setFormData({ name: '', email: '', phone: '' });
  };
  
  const whatsappNumber = '34691430251';
  const whatsappMessage = encodeURIComponent("Hola, me gustaría recibir oración y ayuda.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section className="px-4 py-20 relative bg-white">
        <div 
        className="absolute bottom-10 left-0 right-0 h-20 bg-repeat-x opacity-10"
        style={{ backgroundImage: "url('https://raw.githubusercontent.com/Vtrois/innovate-dev/main/src/assets/city-skyline-buildings.svg')", backgroundSize: 'contain' }}
      ></div>
      <div className="max-w-4xl mx-auto rounded-xl shadow-2xl flex flex-col md:flex-row overflow-hidden relative z-10">
        
        {/* Decorative triangles */}
        <div className="absolute top-8 left-1/2 -ml-12 w-0 h-0 border-l-[18px] border-l-transparent border-b-[28px] border-b-fuchsia-500 border-r-[18px] border-r-transparent transform -rotate-45 z-20"></div>
        <div className="absolute bottom-12 left-8 w-0 h-0 border-l-[12px] border-l-transparent border-t-[20px] border-t-cyan-400 border-r-[12px] border-r-transparent z-20"></div>

        {/* Left Part */}
        <div className="bg-blue-600 text-white p-8 md:p-10 md:w-[45%] flex flex-col justify-between">
          <div className="mb-8">
            <h3 className="text-3xl font-bold">Fira de Marcsea <span className="font-black">21 marzo</span></h3>
            <p className="text-xl font-semibold mt-1">A partir de las 18:00</p>
          </div>
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full mt-6 flex items-center justify-center space-x-3 bg-blue-500 hover:bg-blue-400 text-white font-semibold py-3 px-6 rounded-full transition-colors duration-300"
          >
            <WhatsappIcon className="w-6 h-6" />
            <span>Motivos de oración y ayuda</span>
          </a>
        </div>

        {/* Right Part (Form) */}
        <div className="bg-white p-8 md:p-10 md:w-[55%] flex flex-col">
          <form onSubmit={handleSubmit} className="flex flex-col h-full">
            <div className="space-y-6 flex-grow">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Nombre"
                required
                className="w-full py-2 bg-transparent border-0 border-b-2 border-gray-200 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-0 focus:border-blue-500 transition-colors"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                required
                className="w-full py-2 bg-transparent border-0 border-b-2 border-gray-200 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-0 focus:border-blue-500 transition-colors"
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Telefono"
                required
                className="w-full py-2 bg-transparent border-0 border-b-2 border-gray-200 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-0 focus:border-blue-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full mt-8 bg-yellow-400 text-blue-800 font-bold text-xl py-3 rounded-md hover:bg-yellow-300 transition-colors duration-300 shadow-lg"
            >
              REGÍSTRATE
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;