import { useState } from 'react';
import { BookOpen, Hash } from 'lucide-react';
import SignModal from '../components/SignModal';
import { alphabetSigns, numberSigns } from '../data/signLanguageData';
import type { SignData } from '../data/signLanguageData';

const LearningMode = () => {
  const [selectedSign, setSelectedSign] = useState<SignData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'alphabet' | 'numbers'>('alphabet');

  const handleSignClick = (sign: SignData) => {
    setSelectedSign(sign);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 flex items-center justify-center">
            <BookOpen className="w-12 h-12 mr-4" />
            Learning Mode
          </h1>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Master American Sign Language (ASL) by learning alphabets and numbers. 
            Click on any card to see detailed instructions, examples, and tips!
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8 space-x-4">
          <button
            onClick={() => setActiveTab('alphabet')}
            className={`flex items-center space-x-2 px-8 py-4 rounded-xl font-semibold text-lg transition-all ${
              activeTab === 'alphabet'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-white bg-opacity-20 text-purple-200 hover:bg-opacity-30'
            }`}
          >
            <BookOpen className="w-6 h-6" />
            <span>Alphabets (A-Z)</span>
          </button>
          <button
            onClick={() => setActiveTab('numbers')}
            className={`flex items-center space-x-2 px-8 py-4 rounded-xl font-semibold text-lg transition-all ${
              activeTab === 'numbers'
                ? 'bg-purple-600 text-white shadow-lg scale-105'
                : 'bg-white bg-opacity-20 text-purple-200 hover:bg-opacity-30'
            }`}
          >
            <Hash className="w-6 h-6" />
            <span>Numbers (0-9)</span>
          </button>
        </div>

        {/* Alphabet Section */}
        {activeTab === 'alphabet' && (
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">
              ASL Alphabet Cards
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
              {alphabetSigns.map((sign) => (
                <div
                  key={sign.id}
                  onClick={() => handleSignClick(sign)}
                  className="group cursor-pointer bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-4 hover:bg-opacity-20 transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-purple-400"
                >
                  <div className="aspect-square bg-gray-800 rounded-lg overflow-hidden mb-3 relative">
                    <img
                      src={sign.image}
                      alt={`ASL ${sign.id}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/Dataset_sample/A-samples/0.jpg';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white group-hover:text-purple-300 transition-colors">
                      {sign.id}
                    </h3>
                    <p className="text-sm text-purple-200 mt-1">Click to learn</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Numbers Section */}
        {activeTab === 'numbers' && (
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">
              ASL Number Cards
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
              {numberSigns.map((sign) => (
                <div
                  key={sign.id}
                  onClick={() => handleSignClick(sign)}
                  className="group cursor-pointer bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 hover:bg-opacity-20 transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-purple-400"
                >
                  <div className="aspect-square bg-gray-800 rounded-lg overflow-hidden mb-4 relative">
                    <img
                      src={sign.image}
                      alt={`ASL ${sign.id}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/Dataset_sample/0/zero_1.jpg';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-3xl font-bold text-white group-hover:text-purple-300 transition-colors">
                      {sign.id}
                    </h3>
                    <p className="text-sm text-purple-200 mt-1">Click to learn</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Info Box */}
        <div className="mt-12 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-center max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-white mb-4">Learning Tips</h3>
          <ul className="text-left text-white space-y-2 max-w-2xl mx-auto">
            <li className="flex items-start">
              <span className="text-yellow-300 mr-2">✓</span>
              Practice each sign multiple times until it feels natural
            </li>
            <li className="flex items-start">
              <span className="text-yellow-300 mr-2">✓</span>
              Pay attention to hand shape, position, and orientation
            </li>
            <li className="flex items-start">
              <span className="text-yellow-300 mr-2">✓</span>
              Use a mirror to check your signs
            </li>
            <li className="flex items-start">
              <span className="text-yellow-300 mr-2">✓</span>
              Start slow and focus on accuracy before speed
            </li>
            <li className="flex items-start">
              <span className="text-yellow-300 mr-2">✓</span>
              Practice fingerspelling words using the alphabet
            </li>
          </ul>
        </div>
      </div>

      {/* Modal */}
      {selectedSign && (
        <SignModal
          sign={selectedSign}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          currentCategory={activeTab}
        />
      )}
    </div>
  );
};

export default LearningMode;
