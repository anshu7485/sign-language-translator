# Real-Time Sign Language Translator

![Sign Language AI](https://img.shields.io/badge/AI-Powered-blue)
![TensorFlow](https://img.shields.io/badge/TensorFlow.js-Enabled-orange)
![React](https://img.shields.io/badge/React-19.1-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)

## 🌟 Overview

An innovative web-based application that breaks communication barriers between the deaf-mute community and the general population through AI-powered real-time sign language translation. This project uses advanced machine learning, computer vision, and speech recognition to enable seamless two-way communication.

## 🎯 Features

### Three Powerful Modes

#### 1. **Sign Language to Text** 📹
- Real-time webcam gesture recognition
- MediaPipe hand tracking technology
- TensorFlow.js powered ML model
- Video recording capability
- High accuracy gesture detection (86%+ with Adam optimizer)

#### 2. **Speech to Sign Language** 🎤
- Voice recognition in multiple languages (English, Hindi)
- Real-time speech-to-text conversion
- Automatic sign language display
- Manual text input option
- Visual representation of each letter/number

#### 3. **Learning Mode** 📚
- Interactive alphabet cards (A-Z)
- Number cards (0-9)
- Detailed modal popups with:
  - Multiple example images
  - Step-by-step instructions
  - Performance tips
  - Usage examples
  - Navigation between signs

## 🚀 Technology Stack

- **Frontend**: React 19.1 with TypeScript
- **UI Framework**: Tailwind CSS
- **Routing**: React Router v7
- **Machine Learning**: 
  - TensorFlow.js
  - MediaPipe Hands
- **Computer Vision**: React Webcam
- **Speech Recognition**: Web Speech API
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Modern web browser (Chrome, Edge, or Safari recommended)
- Webcam (for Sign-to-Text mode)
- Microphone (for Speech-to-Sign mode)

## 🛠️ Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:5173`

## 📂 Project Structure

```
frontend/
├── public/
│   └── Dataset_sample/          # Training images for ASL signs
│       ├── A-samples/
│       ├── B-samples/
│       ├── ...
│       ├── 0/
│       ├── 1/
│       └── ...
├── src/
│   ├── components/
│   │   ├── Navigation.tsx       # Main navigation bar
│   │   └── SignModal.tsx        # Modal for sign details
│   ├── data/
│   │   └── signLanguageData.ts  # ASL sign information
│   ├── pages/
│   │   ├── Home.tsx             # Landing page
│   │   ├── SignToText.tsx       # Sign-to-text translation
│   │   ├── SpeechToSign.tsx     # Speech-to-sign translation
│   │   └── LearningMode.tsx     # Interactive learning
│   ├── utils/
│   │   └── mlModel.ts           # TensorFlow model utilities
│   ├── App.tsx                  # Main app with routing
│   └── main.tsx                 # Entry point
└── package.json
```

## 🎓 How to Use

### Sign Language to Text Mode
1. Click "Start Webcam" to activate your camera
2. Position your hand clearly in the camera view
3. Perform ASL gestures slowly and clearly
4. The system detects and displays recognized signs
5. Click "Add to Text" to build sentences
6. Optionally record your session

### Speech to Sign Language Mode
1. Select your language (English or Hindi)
2. Click "Start Listening" and speak clearly
3. Your speech is converted to text automatically
4. Each letter is displayed as a sign language image
5. Use manual input for specific words

### Learning Mode
1. Choose between Alphabets (A-Z) or Numbers (0-9)
2. Click on any card to see details
3. View multiple example images
4. Read step-by-step instructions
5. Practice with tips and examples
6. Navigate between signs using Previous/Next buttons

## 🧠 Machine Learning Model

### Architecture
- **Input Layer**: 21 hand landmarks × 3 coordinates (x, y, z)
- **Hidden Layers**: 
  - Dense layer (128 units, ReLU) + Dropout (30%)
  - Dense layer (64 units, ReLU) + Dropout (20%)
  - Dense layer (32 units, ReLU)
- **Output Layer**: 34 classes (A-Y excluding J, 0-9)
- **Optimizer**: Adam (learning rate: 0.001)
- **Loss Function**: Categorical Crossentropy

### Training
- Achieved 86% accuracy with Adam optimizer
- Learning rate: 0.001
- Data augmentation with rotation and noise
- Validation split: 20%

## 🎨 Key Features

### Sign Modal Component
- Image carousel with 5+ examples per sign
- Keyboard navigation (←/→ arrows, Escape)
- Step-by-step performance guide
- Helpful tips and usage examples
- Seamless next/previous sign navigation

### Real-time Processing
- MediaPipe hand landmark detection
- Live gesture recognition
- Visual feedback with hand skeleton overlay
- Confidence score display

## 📊 Research Background

This project was developed based on research conducted at **Mukbadhir Shala, Pandharpur**, where practical challenges and requirements of the deaf-mute community were studied.

## 🔮 Future Enhancements

- [ ] Add more sign languages (ISL, BSL, etc.)
- [ ] Video calling integration
- [ ] Mobile app version
- [ ] Advanced ML model with higher accuracy
- [ ] Sentence-level sign translation

---

**Made with 🤟 to bridge communication gaps**
