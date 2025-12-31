import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { SignData } from '../data/signLanguageData';
import { getAllSigns } from '../data/signLanguageData';

interface SignModalProps {
  sign: SignData;
  isOpen: boolean;
  onClose: () => void;
  currentCategory?: 'alphabet' | 'numbers';
}

const SignModal = ({ sign, isOpen, onClose, currentCategory }: SignModalProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const allSigns = getAllSigns();
  
  // Filter signs based on current category
  const filteredSigns = currentCategory 
    ? allSigns.filter(s => s.category === (currentCategory === 'alphabet' ? 'alphabet' : 'number'))
    : allSigns;

  // Get current sign from filtered list
  const currentSign = filteredSigns[currentIndex] || sign;

  // Multiple images for demonstration (using dataset images)
  const getMultipleImages = (signData: SignData) => {
    const baseFolder = signData.category === 'number' 
      ? `/Dataset_sample/${signData.id}/`
      : `/Dataset_sample/${signData.id}-samples/`;
    
    // Return 5 sample images
    return Array.from({ length: 5 }, (_, i) => {
      if (signData.category === 'number') {
        const prefix = signData.id === '0' ? 'zero' : 
                      signData.id === '1' ? 'one' :
                      signData.id === '2' ? 'two' :
                      signData.id === '3' ? 'three' :
                      signData.id === '4' ? 'four' :
                      signData.id === '5' ? 'five' :
                      signData.id === '6' ? 'six' :
                      signData.id === '7' ? 'seven' :
                      signData.id === '8' ? 'eight' : 'nine';
        return `${baseFolder}${prefix}_${i + 1}.jpg`;
      }
      return `${baseFolder}${i}.jpg`;
    });
  };

  // Recalculate images whenever currentSign changes
  const images = getMultipleImages(currentSign);

  useEffect(() => {
    const idx = filteredSigns.findIndex(s => s.id === sign.id);
    if (idx !== -1) {
      setCurrentIndex(idx);
      setCurrentImageIndex(0);
    }
  }, [sign.id, filteredSigns]);

  // Reset image index when navigating between signs
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [currentIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrevious();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex]);

  const handleNext = () => {
    if (currentIndex < filteredSigns.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCurrentImageIndex(0);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setCurrentImageIndex(0);
    }
  };

  const handleImageNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const handleImagePrevious = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 border-purple-400">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-purple-800 to-indigo-800 p-6 flex justify-between items-center border-b-2 border-purple-400 z-10">
          <h2 className="text-3xl font-bold text-white">{currentSign.title}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-all"
            aria-label="Close modal"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Image Gallery Section */}
          <div className="relative bg-white bg-opacity-10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={handleImagePrevious}
                className="p-2 bg-purple-600 hover:bg-purple-500 rounded-full transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              
              <div className="relative w-80 h-80 bg-gray-800 rounded-lg overflow-hidden shadow-lg">
                <img
                  src={images[currentImageIndex]}
                  alt={`${currentSign.title} - Example ${currentImageIndex + 1}`}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = currentSign.image;
                  }}
                />
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-3 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {images.length}
                </div>
              </div>

              <button
                onClick={handleImageNext}
                className="p-2 bg-purple-600 hover:bg-purple-500 rounded-full transition-all"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Description - Enhanced visibility */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 backdrop-blur-sm border-2 border-purple-300 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
              <span className="mr-2">📝</span> विवरण (Description)
            </h3>
            <p className="text-white text-xl leading-relaxed font-medium">{currentSign.description}</p>
          </div>

          {/* How to Perform */}
          <div className="bg-white bg-opacity-10 rounded-xl p-5 backdrop-blur-sm">
            <h3 className="text-xl font-semibold text-purple-200 mb-3">How to Perform</h3>
            <ol className="space-y-2">
              {currentSign.steps.map((step, index) => (
                <li key={index} className="flex items-start">
                  <span className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold mr-3">
                    {index + 1}
                  </span>
                  <span className="text-white text-lg pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Tips */}
          {currentSign.tips && (
            <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-xl p-5 backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-white mb-2 flex items-center">
                <span className="mr-2">💡</span> Tips
              </h3>
              <p className="text-white text-lg">{currentSign.tips}</p>
            </div>
          )}

          {/* Examples */}
          {currentSign.examples && currentSign.examples.length > 0 && (
            <div className="bg-white bg-opacity-10 rounded-xl p-5 backdrop-blur-sm">
              <h3 className="text-xl font-semibold text-purple-200 mb-3">Example Usage</h3>
              <ul className="space-y-2">
                {currentSign.examples.map((example, index) => (
                  <li key={index} className="flex items-center text-white text-lg">
                    <span className="text-purple-400 mr-3">•</span>
                    {example}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Navigation Footer */}
        <div className="sticky bottom-0 bg-gradient-to-r from-purple-800 to-indigo-800 p-6 flex justify-between items-center border-t-2 border-purple-400">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              currentIndex === 0
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg hover:shadow-xl'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          <div className="text-white font-semibold text-lg">
            {currentSign.category === 'alphabet' ? 'Letter' : 'Number'}: {currentSign.id}
          </div>

          <button
            onClick={handleNext}
            disabled={currentIndex === filteredSigns.length - 1}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              currentIndex === filteredSigns.length - 1
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg hover:shadow-xl'
            }`}
          >
            <span>Next</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignModal;
