# Sign Language Translator - User Guide

## 🚀 Getting Started

### Quick Start
```bash
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 📱 Features Overview

### 1. Home Page
The landing page provides:
- Overview of the project
- Three feature cards (Sign to Text, Speech to Sign, Learning Mode)
- Information about the technology
- Mission and community impact

**Navigation**: Click on any feature card to access that mode.

---

## 🎥 Sign Language to Text Mode

### Purpose
Translate real-time hand gestures into text using your webcam.

### How It Works
1. **MediaPipe Hands** detects 21 hand landmarks
2. **TensorFlow.js model** processes the landmarks
3. Recognized gestures are displayed with confidence scores
4. Build complete sentences by adding recognized signs

### Step-by-Step Guide

#### Starting Webcam
1. Click **"Start Webcam"** button
2. Allow camera permissions when prompted
3. Green skeleton overlay appears on your hand
4. Red dots mark key hand landmarks

#### Making Signs
1. Position hand clearly in camera view
2. Perform ASL gestures slowly (hold 1-2 seconds)
3. Watch for detection in "Current Detection" box
4. Click **"Add to Text"** to add the sign to your sentence

#### Recording Session
1. Click **"Start Recording"** while webcam is active
2. Red recording indicator appears
3. Click **"Stop Recording"** when done
4. Click **"Download"** to save the video

#### Tips for Best Results
- ✅ Use good lighting
- ✅ Plain background preferred
- ✅ Keep hand clearly visible
- ✅ Perform gestures deliberately
- ✅ Hold each sign for 1-2 seconds

### Controls
- **Start Webcam**: Activate camera
- **Stop Webcam**: Deactivate camera and stop recording
- **Start Recording**: Begin video capture
- **Stop Recording**: End video capture
- **Download**: Save recorded video
- **Upload Video**: Process pre-recorded video (future feature)
- **Clear**: Clear recognized text
- **Copy Text**: Copy text to clipboard

---

## 🎤 Speech to Sign Language Mode

### Purpose
Convert spoken words into sign language representations.

### How It Works
1. **Web Speech API** captures your voice
2. Speech is converted to text in real-time
3. Each letter is mapped to corresponding ASL sign
4. Signs are displayed as images

### Step-by-Step Guide

#### Language Selection
1. Click **"English"** or **"हिंदी"** button
2. Selected language is highlighted in purple

#### Using Voice Input
1. Click **"Start Listening"**
2. Microphone button turns red and pulses
3. Speak clearly into your microphone
4. Words appear in "Recognized Text" box
5. Sign images appear automatically below
6. Click **"Stop Listening"** when done

#### Using Manual Input
1. Type text in "Manual Text Input" field
2. Press **Enter** or click **"Convert"**
3. Text is added and converted to signs

#### Additional Features
- **Speak Text**: Hear the recognized text spoken aloud
- **Clear**: Remove all text and signs

### Tips for Best Results
- ✅ Speak clearly at moderate pace
- ✅ Ensure microphone is working
- ✅ Allow microphone permissions
- ✅ Use manual input for accuracy
- ✅ Works best in Chrome/Edge/Safari

### Sign Display
- Each letter appears as individual ASL sign image
- Space between words shown as vertical bar
- Hover over signs to enlarge
- Scroll through long texts

---

## 📚 Learning Mode

### Purpose
Interactive educational platform to learn ASL alphabets and numbers.

### Features
- 24 Alphabet cards (A-Z, excluding J which requires motion)
- 10 Number cards (0-9)
- Detailed information for each sign
- Multiple example images
- Step-by-step instructions

### Step-by-Step Guide

#### Selecting Category
1. Click **"Alphabets (A-Z)"** tab for letters
2. Click **"Numbers (0-9)"** tab for numbers

#### Viewing Sign Details
1. Click on any letter/number card
2. Modal popup opens with full details
3. Browse through 5 example images using arrows
4. Read description and instructions
5. View tips and examples

#### Modal Navigation
- **Previous/Next Buttons**: Navigate between signs
- **Left/Right Arrow Keys**: Keyboard navigation
- **Escape Key**: Close modal
- **Close Button**: Click X to close

#### Modal Content
Each modal includes:
1. **Title**: ASL Letter/Number
2. **Image Carousel**: 5+ example images
3. **Description**: What the sign looks like
4. **How to Perform**: 4-5 numbered steps
5. **Tips**: Helpful advice (highlighted in yellow)
6. **Examples**: Real-world usage examples

### Learning Tips
- ✓ Practice each sign multiple times
- ✓ Pay attention to hand shape and position
- ✓ Use a mirror to check your signs
- ✓ Start slow, focus on accuracy
- ✓ Practice fingerspelling words

---

## 🧠 Understanding the Technology

### MediaPipe Hands
- Detects 21 3D hand landmarks
- Tracks hand movement in real-time
- Works with any webcam
- Processes 30+ frames per second

### TensorFlow.js Model
- Neural network with 4 layers
- Trained on 1500+ samples per sign
- 86% accuracy rate
- Runs entirely in browser (no server needed)

### Web Speech API
- Built into modern browsers
- Supports 50+ languages
- Real-time transcription
- No internet required after initial load

---

## ⚙️ Technical Requirements

### Browser Compatibility
| Feature | Chrome | Edge | Safari | Firefox |
|---------|--------|------|--------|---------|
| Sign to Text | ✅ Full | ✅ Full | ✅ Full | ⚠️ Limited |
| Speech to Sign | ✅ Full | ✅ Full | ✅ Full | ❌ No |
| Learning Mode | ✅ Full | ✅ Full | ✅ Full | ✅ Full |

### Permissions Required
- **Camera Access**: For Sign to Text mode
- **Microphone Access**: For Speech to Sign mode
- **Storage**: For saving model and recordings

### Performance Tips
1. Close other browser tabs for better performance
2. Ensure good internet connection (first load only)
3. Use latest browser version
4. Allow hardware acceleration in browser settings

---

## 🐛 Troubleshooting

### Webcam Issues
**Problem**: Camera not starting
- ✅ Check camera permissions in browser settings
- ✅ Ensure no other app is using camera
- ✅ Refresh the page
- ✅ Try different browser

**Problem**: Hand not detected
- ✅ Improve lighting
- ✅ Remove background clutter
- ✅ Hold hand closer to camera
- ✅ Ensure hand is fully visible

### Microphone Issues
**Problem**: Speech not recognized
- ✅ Check microphone permissions
- ✅ Test microphone in system settings
- ✅ Speak louder and clearer
- ✅ Reduce background noise
- ✅ Use Chrome or Edge browser

**Problem**: Wrong language detected
- ✅ Select correct language button
- ✅ Speak in selected language only
- ✅ Clear text and try again

### Learning Mode Issues
**Problem**: Images not loading
- ✅ Check internet connection
- ✅ Refresh the page
- ✅ Clear browser cache
- ✅ Verify Dataset_sample folder exists

**Problem**: Modal not opening
- ✅ Click directly on card image
- ✅ Refresh page
- ✅ Try different browser

### Performance Issues
**Problem**: Slow or laggy
- ✅ Close other browser tabs
- ✅ Reduce video quality in settings
- ✅ Restart browser
- ✅ Clear browser cache
- ✅ Update browser to latest version

---

## 📊 Dataset Information

### Structure
```
Dataset_sample/
├── A-samples/     # 100 images of letter A
├── B-samples/     # 100 images of letter B
├── ...
├── 0/            # 1500 images of number 0
├── 1/            # 1500 images of number 1
└── ...
```

### Image Format
- Format: JPG
- Size: Variable (optimized for web)
- Naming: Sequential (0.jpg, 1.jpg, etc.)

### Training Data
- **Alphabets**: ~100 samples each
- **Numbers**: ~1500 samples each
- **Total**: ~15,000+ images
- **Source**: American Sign Language (ASL)

---

## 🎯 Best Practices

### For Accurate Recognition
1. Practice signs from Learning Mode first
2. Perform signs slowly and deliberately
3. Maintain consistent hand position
4. Keep background simple and well-lit
5. Position hand at center of camera view

### For Best Learning Experience
1. Start with alphabets before numbers
2. Practice each sign 10+ times
3. Use Learning Mode to verify form
4. Record yourself and compare
5. Practice in front of mirror

### For Effective Communication
1. Spell out words letter-by-letter
2. Pause between words
3. Use punctuation signs when needed
4. Verify recognition before continuing
5. Build complete sentences

---

## 🔐 Privacy & Security

### Data Collection
- ✅ No video/audio sent to external servers
- ✅ All processing happens in your browser
- ✅ No personal data is stored
- ✅ Recordings stay on your device

### Permissions
- Camera: Only used when Sign to Text is active
- Microphone: Only used when Speech to Sign is active
- Storage: Only for saving trained model locally

---

## 📞 Support & Feedback

### Getting Help
1. Check this user guide first
2. Review troubleshooting section
3. Check browser console for errors
4. Try different browser

### Reporting Issues
Include in your report:
- Browser name and version
- Operating system
- Steps to reproduce issue
- Screenshots if applicable
- Console error messages

---

## 🎓 Educational Resources

### Learn More About ASL
- Practice alphabet daily
- Learn common phrases
- Watch ASL videos online
- Join ASL learning communities
- Use Learning Mode regularly

### Improve Recognition Accuracy
1. Train with your own hand shapes
2. Practice in different lighting
3. Record training videos
4. Compare with dataset examples
5. Get feedback from ASL users

---

## 🚀 Advanced Features (Coming Soon)

- [ ] Custom gesture training
- [ ] Multi-hand gestures
- [ ] Word-level recognition
- [ ] Sentence prediction
- [ ] Indian Sign Language (ISL)
- [ ] Video chat integration
- [ ] Mobile app version
- [ ] Offline mode

---

**Need more help?** Check the PROJECT_README.md for technical details.

**Happy Learning! 🤟**
