import React, { useState } from 'react'

const Animal = ({ animal }) => {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="bg-[#8FA31E] text-[#FFE797] border-2 border-sky-500 rounded-xl shadow-md p-4 w-64 flex flex-col items-center hover:scale-110">
      
      {/* Resim */}
      {animal.img ? (
        <img
          className="w-32 h-32 object-cover rounded-full mb-4"
          src={`/images/${animal.img}`}
          alt={animal.Ad}
        />
      ) : (
        <div className="w-32 h-32 bg-gray-200 flex items-center justify-center rounded-full mb-4">
          🐾
        </div>
      )}

      {/* Bilgiler */}
      <div className="text-center">
        <h2 className="text-xl font-bold mb-1">{animal.Ad}</h2>
        <p className="mb-1">Tür: {animal.tür}</p>
        <p className="mb-1">Irk: {animal.ırk}</p>
        <p className="mb-2">Yaş: {animal.yas}</p>
      </div>

      {/* Sahiplen Butonu */}
      <button
        onClick={() => setShowModal(true)}
        className="bg-sky-500 text-white p-2 rounded-2xl hover:bg-sky-600 transition-colors"
      >
        Sahiplen
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed  bg-[#8FA31E] bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-80 text-center relative text-black">
            <h2 className="text-2xl font-bold mb-4">İletişim Bilgileri</h2>
            <p className="mb-2">📞 {animal.telefon}</p>
            <p className="mb-4">📧 {animal.eposta}</p>
            <button
              onClick={() => setShowModal(false)}
              className="bg-sky-500 text-white p-2 rounded-2xl hover:bg-sky-600 transition-colors"
            >
              Kapat
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Animal
