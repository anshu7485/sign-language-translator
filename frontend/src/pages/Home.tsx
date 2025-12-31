import { Link } from 'react-router-dom';
import { Camera, Mic, BookOpen, Users, Target, Sparkles } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/api/placeholder/1920/1080')] opacity-10 bg-cover bg-center" />
        <div className="relative max-w-7xl mx-auto px-4 py-20">
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-4">
                <Sparkles className="w-16 h-16 text-yellow-300" />
              </div>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
              Real-Time Sign Language
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-400">
                Translator
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-purple-200 max-w-3xl mx-auto leading-relaxed">
              Breaking communication barriers with AI-powered sign language translation.
              Empowering the deaf-mute community through innovative technology.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-6">
              <Link
                to="/sign-to-text"
                className="group px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 rounded-xl font-semibold text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Get Started
              </Link>
              <Link
                to="/learning"
                className="px-8 py-4 bg-white bg-opacity-20 hover:bg-opacity-30 backdrop-blur-sm rounded-xl font-semibold text-white border-2 border-white border-opacity-30 transition-all duration-300 hover:scale-105"
              >
                Learn ASL
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Three Powerful Modes
          </h2>
          <p className="text-xl text-purple-200">
            Choose the mode that fits your communication needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Sign to Text */}
          <Link to="/sign-to-text">
            <div className="group bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 hover:bg-opacity-20 transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-purple-400 cursor-pointer h-full">
              <div className="bg-gradient-to-br from-purple-600 to-indigo-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Sign Language to Text
              </h3>
              <p className="text-purple-200 leading-relaxed mb-4">
                Use your webcam or upload a video to translate sign language gestures into text in real-time.
                Powered by MediaPipe and TensorFlow.
              </p>
              <ul className="space-y-2 text-purple-100">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  Real-time gesture recognition
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  High accuracy with ML
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  Video recording option
                </li>
              </ul>
            </div>
          </Link>

          {/* Speech to Sign */}
          <Link to="/speech-to-sign">
            <div className="group bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 hover:bg-opacity-20 transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-purple-400 cursor-pointer h-full">
              <div className="bg-gradient-to-br from-pink-600 to-purple-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Mic className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Speech to Sign Language
              </h3>
              <p className="text-purple-200 leading-relaxed mb-4">
                Speak into your microphone and see the corresponding sign language gestures displayed as images or avatars.
              </p>
              <ul className="space-y-2 text-purple-100">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  Voice recognition
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  Visual sign display
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  Multi-language support
                </li>
              </ul>
            </div>
          </Link>

          {/* Learning Mode */}
          <Link to="/learning">
            <div className="group bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-8 hover:bg-opacity-20 transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-purple-400 cursor-pointer h-full">
              <div className="bg-gradient-to-br from-yellow-600 to-orange-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Learning Mode
              </h3>
              <p className="text-purple-200 leading-relaxed mb-4">
                Interactive learning platform to master ASL alphabets (A-Z) and numbers (0-9) with detailed instructions.
              </p>
              <ul className="space-y-2 text-purple-100">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  Alphabet & number cards
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  Step-by-step guides
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">✓</span>
                  Practice examples
                </li>
              </ul>
            </div>
          </Link>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-white bg-opacity-10 backdrop-blur-sm py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About the Project
            </h2>
            <p className="text-xl text-purple-200">
              Bridging the communication gap with technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-purple-100 leading-relaxed">
                In today's interconnected world, effective communication is essential. For the deaf and mute community,
                communicating with people who don't understand sign language is a significant challenge.
              </p>
              <p className="text-lg text-purple-100 leading-relaxed">
                Our web-based system uses <span className="text-yellow-300 font-semibold">TensorFlow</span> and 
                advanced <span className="text-yellow-300 font-semibold">image processing</span> to translate sign 
                language into spoken/written language and vice versa, enabling real-time two-way communication.
              </p>
              <p className="text-lg text-purple-100 leading-relaxed">
                This innovative solution promotes <span className="text-yellow-300 font-semibold">inclusivity</span> and 
                empowers meaningful interaction between the deaf-mute community and the general population.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-6">
                <div className="flex items-center mb-3">
                  <Target className="w-8 h-8 text-white mr-3" />
                  <h3 className="text-xl font-bold text-white">Our Mission</h3>
                </div>
                <p className="text-white">
                  To break down communication barriers and create an inclusive society where everyone can actively 
                  interact regardless of their communication style.
                </p>
              </div>

              <div className="bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl p-6">
                <div className="flex items-center mb-3">
                  <Users className="w-8 h-8 text-white mr-3" />
                  <h3 className="text-xl font-bold text-white">Community Impact</h3>
                </div>
                <p className="text-white">
                  Research conducted at Mukbadhir Shala (Pandharpur) helped us understand real-world challenges 
                  and requirements for effective sign language translation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Powered By Advanced Technology
          </h2>
          <p className="text-xl text-purple-200">
            State-of-the-art machine learning and computer vision
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'TensorFlow.js', desc: 'Deep Learning' },
            { name: 'MediaPipe', desc: 'Hand Tracking' },
            { name: 'React', desc: 'User Interface' },
            { name: 'Web Speech API', desc: 'Voice Recognition' }
          ].map((tech, index) => (
            <div
              key={index}
              className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-opacity-20 transition-all hover:scale-105"
            >
              <h3 className="text-xl font-bold text-white mb-2">{tech.name}</h3>
              <p className="text-purple-200">{tech.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Start Communicating Today
          </h2>
          <p className="text-xl text-white mb-8">
            Join us in creating a more inclusive world through technology
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/sign-to-text"
              className="px-8 py-4 bg-white text-purple-600 rounded-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              Try Sign to Text
            </Link>
            <Link
              to="/speech-to-sign"
              className="px-8 py-4 bg-white bg-opacity-20 backdrop-blur-sm text-white rounded-xl font-semibold border-2 border-white transition-all duration-300 hover:scale-105"
            >
              Try Speech to Sign
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
