"use client";

import { useState } from "react";

export default function Forum() {
  const [nama, setNama] = useState("");
  const [pesan, setPesan] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const handleSubmit = () => {
    if (nama && pesan) {
      setShowAlert(true);
      setNama("");
      setPesan("");
      setTimeout(() => setShowAlert(false), 3000);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 min-h-screen bg-[#faf9f6] flex justify-center items-center">
      <div className="bg-[#F8F3D9] p-6 sm:p-8 rounded-lg shadow-lg w-full max-w-sm sm:max-w-md lg:max-w-lg">
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 text-center text-[#B17F59]">
          Kirim Pesan Kamu ke Idol !!!
        </h1>

        <input
          type="text"
          placeholder="Nama Kamu"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          className="w-full mb-4 p-2 sm:p-3 border border-gray-300 rounded 
                   focus:outline-none focus:border-[#A27B5C] focus:ring-2 focus:ring-[#B59F78] text-sm sm:text-base"
        />

        <textarea
          placeholder="Tulis pesanmu di sini..."
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          rows={5}
          className="w-full mb-6 p-2 sm:p-3 border border-gray-300 rounded 
                   focus:outline-none focus:border-[#A27B5C] focus:ring-2 focus:ring-[#B59F78] resize-none text-sm sm:text-base"
        />

        {/* Alert */}
        {showAlert && (
          <div
            className="p-3 sm:p-4 mb-4 text-xs sm:text-sm text-green-700 bg-green-100 rounded-lg shadow text-center"
            role="alert"
          >
            Pesanmu sudah terkirim ke idol!
          </div>
        )}

        <button
          onClick={handleSubmit}
          className="w-full px-3 sm:px-4 py-2 bg-blue-500 text-white rounded-lg 
                 hover:bg-blue-600 
                 focus:outline-none focus:ring-2 focus:ring-blue-300
                 disabled:bg-gray-400 disabled:cursor-not-allowed 
                 transition duration-300 font-medium text-sm sm:text-base"
          disabled={!nama || !pesan}
        >
          Kirim Pesan
        </button>
      </div>
    </div>
  );
}
