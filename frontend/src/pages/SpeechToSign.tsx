import { useState, useEffect, useRef } from 'react';
import { Mic, Square, Volume2, Languages } from 'lucide-react';
import { getSignById } from '../data/signLanguageData';

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

const SpeechToSign = () => {
  const [isListening, setIsListening] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [currentWord, setCurrentWord] = useState('');
  const [signImages, setSignImages] = useState<string[]>([]);
  const [language, setLanguage] = useState<'en-US' | 'hi-IN'>('en-US');
  const [interimText, setInterimText] = useState('');
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize Speech Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = language;

      recognition.onresult = (event: any) => {
        let interim = '';
        let final = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            final += transcript + ' ';
          } else {
            interim += transcript;
          }
        }

        if (final) {
          setRecognizedText((prev) => prev + final);
          processTextToSigns(final.trim());
        }
        
        setInterimText(interim);
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'no-speech') {
          setIsListening(false);
        }
      };

      recognition.onend = () => {
        if (isListening) {
          recognition.start();
        }
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [language, isListening]);

  const processTextToSigns = (text: string) => {
    const words = text.toUpperCase().split(' ');
    const images: string[] = [];

    words.forEach((word) => {
      // Convert each letter to sign language
      for (const char of word) {
        if (/[A-Z]/.test(char)) {
          const sign = getSignById(char);
          if (sign) {
            images.push(sign.image);
          }
        } else if (/[0-9]/.test(char)) {
          const sign = getSignById(char);
          if (sign) {
            images.push(sign.image);
          }
        }
      }
      // Add space indicator (you could use a special image here)
      if (word !== words[words.length - 1]) {
        images.push(''); // Empty string for space
      }
    });

    setSignImages(images);
  };

  const startListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.lang = language;
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      setInterimText('');
    }
  };

  const clearAll = () => {
    setRecognizedText('');
    setSignImages([]);
    setInterimText('');
    setCurrentWord('');
  };

  const speakText = () => {
    if ('speechSynthesis' in window && recognizedText) {
      const utterance = new SpeechSynthesisUtterance(recognizedText);
      utterance.lang = language;
      window.speechSynthesis.speak(utterance);
    }
  };

  const convertTextManually = () => {
    if (currentWord) {
      setRecognizedText((prev) => prev + (prev ? ' ' : '') + currentWord);
      processTextToSigns(currentWord);
      setCurrentWord('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 flex items-center justify-center">
            <Mic className="w-12 h-12 mr-4" />
            Speech to Sign Language
          </h1>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Speak into your microphone and see the corresponding sign language gestures displayed as images.
          </p>
        </div>

        {/* Language Selection */}
        <div className="flex justify-center mb-8">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-2 flex space-x-2">
            <button
              onClick={() => setLanguage('en-US')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                language === 'en-US'
                  ? 'bg-purple-600 text-white'
                  : 'text-purple-200 hover:bg-white hover:bg-opacity-10'
              }`}
            >
              <Languages className="w-5 h-5" />
              <span>English</span>
            </button>
            <button
              onClick={() => setLanguage('hi-IN')}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                language === 'hi-IN'
                  ? 'bg-purple-600 text-white'
                  : 'text-purple-200 hover:bg-white hover:bg-opacity-10'
              }`}
            >
              <Languages className="w-5 h-5" />
              <span>हिंदी</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Speech Input Section */}
          <div className="space-y-4">
            {/* Microphone Control */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 border-2 border-purple-400 text-center">
              <div className="mb-6">
                <div
                  className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center transition-all ${
                    isListening
                      ? 'bg-red-600 animate-pulse shadow-lg shadow-red-500'
                      : 'bg-purple-600'
                  }`}
                >
                  <Mic className="w-16 h-16 text-white" />
                </div>
              </div>

              <p className="text-2xl font-semibold text-white mb-6">
                {isListening ? 'Listening...' : 'Click to Start Speaking'}
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                {!isListening ? (
                  <button
                    onClick={startListening}
                    className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 rounded-xl font-semibold text-white shadow-lg transition-all hover:scale-105"
                  >
                    <Mic className="w-6 h-6" />
                    <span>Start Listening</span>
                  </button>
                ) : (
                  <button
                    onClick={stopListening}
                    className="flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 rounded-xl font-semibold text-white shadow-lg transition-all hover:scale-105"
                  >
                    <Square className="w-6 h-6" />
                    <span>Stop Listening</span>
                  </button>
                )}

                <button
                  onClick={speakText}
                  disabled={!recognizedText}
                  className={`flex items-center space-x-2 px-8 py-4 rounded-xl font-semibold shadow-lg transition-all ${
                    recognizedText
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white hover:scale-105'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <Volume2 className="w-6 h-6" />
                  <span>Speak Text</span>
                </button>
              </div>
            </div>

            {/* Manual Text Input */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-400">
              <h3 className="text-xl font-semibold text-white mb-4">Manual Text Input</h3>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={currentWord}
                  onChange={(e) => setCurrentWord(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && convertTextManually()}
                  placeholder="Type text here..."
                  className="flex-1 px-4 py-3 bg-gray-900 text-white rounded-lg border-2 border-purple-400 focus:outline-none focus:border-purple-300"
                />
                <button
                  onClick={convertTextManually}
                  className="px-6 py-3 bg-purple-600 hover:bg-purple-500 rounded-lg font-semibold text-white transition-all"
                >
                  Convert
                </button>
              </div>
            </div>

            {/* Recognized Text Display */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-400">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-white">Recognized Text</h3>
                <button
                  onClick={clearAll}
                  className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-lg font-semibold text-white transition-all"
                >
                  Clear
                </button>
              </div>
              <div className="bg-gray-900 rounded-lg p-6 min-h-[150px]">
                <p className="text-white text-xl leading-relaxed">
                  {recognizedText}
                  {interimText && (
                    <span className="text-purple-400 italic"> {interimText}</span>
                  )}
                  {!recognizedText && !interimText && (
                    <span className="text-gray-500">Your speech will be converted to text here...</span>
                  )}
                </p>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">How to Use</h3>
              <ul className="space-y-2 text-white">
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-2">1.</span>
                  Select your preferred language (English or Hindi)
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-2">2.</span>
                  Click "Start Listening" and speak clearly
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-2">3.</span>
                  Your speech will be converted to text automatically
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-2">4.</span>
                  Each letter will be displayed as a sign language gesture
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-2">5.</span>
                  Use manual input for typing specific words
                </li>
              </ul>
            </div>
          </div>

          {/* Sign Language Display Section */}
          <div className="space-y-4">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-400">
              <h3 className="text-2xl font-semibold text-white mb-6">Sign Language Display</h3>
              
              {signImages.length > 0 ? (
                <div className="bg-gray-900 rounded-lg p-6 min-h-[500px] max-h-[600px] overflow-y-auto">
                  <div className="flex flex-wrap gap-4 justify-center">
                    {signImages.map((image, index) => (
                      <div key={index} className="group relative">
                        {image ? (
                          <div className="w-24 h-24 bg-gray-800 rounded-lg overflow-hidden border-2 border-purple-400 hover:border-purple-300 transition-all hover:scale-110">
                            <img
                              src={image}
                              alt={`Sign ${index}`}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = '/Dataset_sample/A-samples/0.jpg';
                              }}
                            />
                          </div>
                        ) : (
                          <div className="w-8 h-24 flex items-center justify-center">
                            <div className="w-2 h-16 bg-purple-400 rounded"></div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="bg-gray-900 rounded-lg p-6 min-h-[500px] flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🤟</div>
                    <p className="text-purple-200 text-lg">
                      Sign language gestures will appear here
                    </p>
                    <p className="text-purple-300 text-sm mt-2">
                      Start speaking or type text to see signs
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Tips */}
            <div className="bg-yellow-600 bg-opacity-20 backdrop-blur-sm rounded-xl p-6 border-2 border-yellow-400">
              <h3 className="text-xl font-semibold text-yellow-300 mb-3">💡 Tips</h3>
              <ul className="space-y-2 text-yellow-100">
                <li>• Speak clearly and at a moderate pace</li>
                <li>• Ensure your microphone is working properly</li>
                <li>• Allow microphone permissions in your browser</li>
                <li>• Use manual input for better accuracy</li>
                <li>• Each letter is displayed as an individual sign</li>
                <li>• Numbers (0-9) are also supported</li>
              </ul>
            </div>

            {/* Browser Support Notice */}
            <div className="bg-blue-600 bg-opacity-20 backdrop-blur-sm rounded-xl p-4 border-2 border-blue-400">
              <p className="text-blue-100 text-sm">
                <strong>Note:</strong> Speech recognition works best in Chrome, Edge, and Safari browsers.
                Make sure to allow microphone access when prompted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpeechToSign;
