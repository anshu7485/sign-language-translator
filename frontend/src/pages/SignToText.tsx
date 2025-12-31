import { useState, useRef, useEffect } from 'react';
import Webcam from 'react-webcam';
import { Camera, Video, Square, Play, Upload, Download } from 'lucide-react';
import { Hands } from '@mediapipe/hands';
import type { Results } from '@mediapipe/hands';

const SignToText = () => {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const [recognizedText, setRecognizedText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [detectedSign, setDetectedSign] = useState('');
  const [confidence, setConfidence] = useState(0);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [recordedChunks, setRecordedChunks] = useState<Blob[]>([]);
  const handsRef = useRef<Hands | null>(null);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const autoSpeakRef = useRef<boolean>(false);
  const [detectionHistory, setDetectionHistory] = useState<string[]>([]);
  const detectionHistoryRef = useRef<string[]>([]);
  const lastSpokenRef = useRef<string>('');
  const detectionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [uploadedVideo, setUploadedVideo] = useState<string | null>(null);
  const [isProcessingVideo, setIsProcessingVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastDetectedSignRef = useRef<string>('');
  const stableDetectionCountRef = useRef<number>(0);
  const recognizedTextRef = useRef<string>('');

  // Sync refs with state
  useEffect(() => {
    autoSpeakRef.current = autoSpeak;
  }, [autoSpeak]);

  useEffect(() => {
    detectionHistoryRef.current = detectionHistory;
  }, [detectionHistory]);

  useEffect(() => {
    recognizedTextRef.current = recognizedText;
  }, [recognizedText]);

  useEffect(() => {
    // Initialize MediaPipe Hands
    const hands = new Hands({
      locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
      },
    });

    hands.setOptions({
      maxNumHands: 2,
      modelComplexity: 1,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });

    hands.onResults(onResults);
    handsRef.current = hands;

    return () => {
      hands.close();
    };
  }, []);

  // Separate effect for continuous frame processing
  useEffect(() => {
    if (!isWebcamActive) return;

    const processFrame = async () => {
      if (webcamRef.current?.video && handsRef.current) {
        const video = webcamRef.current.video;
        if (video.readyState === 4) {
          try {
            await handsRef.current.send({ image: video });
          } catch (error) {
            console.error('Error processing frame:', error);
          }
        }
      }
      
      if (isWebcamActive) {
        animationFrameRef.current = requestAnimationFrame(processFrame);
      }
    };

    // Start processing after a short delay to ensure webcam is ready
    const timeoutId = setTimeout(() => {
      processFrame();
    }, 500);

    return () => {
      clearTimeout(timeoutId);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [isWebcamActive]);

  const onResults = (results: Results) => {
    if (!canvasRef.current || !results.multiHandLandmarks) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw hand landmarks
    if (results.multiHandLandmarks) {
      for (const landmarks of results.multiHandLandmarks) {
        drawConnectors(ctx, landmarks);
        drawLandmarks(ctx, landmarks);

        // Simple gesture recognition based on landmarks
        const gesture = recognizeGesture(landmarks);
        if (gesture) {
          setDetectedSign(gesture.sign);
          setConfidence(gesture.confidence);
          
          // Auto-add logic - runs every frame
          if (gesture.sign === lastDetectedSignRef.current) {
            stableDetectionCountRef.current += 1;
            
            // After 0.8 seconds (24 frames at 30fps), auto-add
            if (stableDetectionCountRef.current >= 24) {
              // Check if this sign hasn't been added recently (prevent duplicates)
              const lastAddedSign = detectionHistoryRef.current[detectionHistoryRef.current.length - 1];
              if (lastAddedSign !== gesture.sign) {
                // Auto-add to text
                const newText = recognizedTextRef.current + (recognizedTextRef.current ? ' → ' : '') + gesture.sign;
                setRecognizedText(newText);
                recognizedTextRef.current = newText;
                
                const newHistory = [...detectionHistoryRef.current, gesture.sign];
                setDetectionHistory(newHistory);
                detectionHistoryRef.current = newHistory;
                
                lastSpokenRef.current = gesture.sign;
                
                // Auto-speak if enabled
                if (autoSpeakRef.current) {
                  speakText(gesture.sign);
                }
                
                console.log('✅ Auto-added sign:', gesture.sign);
              }
              // Reset counter to wait for next sign
              stableDetectionCountRef.current = 0;
              lastDetectedSignRef.current = '';
            }
          } else {
            // New sign detected, reset counter
            lastDetectedSignRef.current = gesture.sign;
            stableDetectionCountRef.current = 1; // Start counting from 1
          }
        } else {
          // No gesture detected, reset
          setDetectedSign('');
          setConfidence(0);
          stableDetectionCountRef.current = 0;
          lastDetectedSignRef.current = '';
        }
      }
    } else {
      // No hands detected, reset
      setDetectedSign('');
      setConfidence(0);
      stableDetectionCountRef.current = 0;
      lastDetectedSignRef.current = '';
    }

    ctx.restore();
  };

  const drawConnectors = (ctx: CanvasRenderingContext2D, landmarks: any[]) => {
    const connections = [
      [0, 1], [1, 2], [2, 3], [3, 4], // Thumb
      [0, 5], [5, 6], [6, 7], [7, 8], // Index
      [0, 9], [9, 10], [10, 11], [11, 12], // Middle
      [0, 13], [13, 14], [14, 15], [15, 16], // Ring
      [0, 17], [17, 18], [18, 19], [19, 20], // Pinky
      [5, 9], [9, 13], [13, 17] // Palm
    ];

    ctx.strokeStyle = '#00FF00';
    ctx.lineWidth = 2;

    connections.forEach(([start, end]) => {
      ctx.beginPath();
      ctx.moveTo(landmarks[start].x * 640, landmarks[start].y * 480);
      ctx.lineTo(landmarks[end].x * 640, landmarks[end].y * 480);
      ctx.stroke();
    });
  };

  const drawLandmarks = (ctx: CanvasRenderingContext2D, landmarks: any[]) => {
    landmarks.forEach((landmark) => {
      ctx.beginPath();
      ctx.arc(landmark.x * 640, landmark.y * 480, 5, 0, 2 * Math.PI);
      ctx.fillStyle = '#FF0000';
      ctx.fill();
    });
  };

  const recognizeGesture = (landmarks: any[]) => {
    // Enhanced gesture recognition with more signs
    const thumbTip = landmarks[4];
    const indexTip = landmarks[8];
    const middleTip = landmarks[12];
    const ringTip = landmarks[16];
    const pinkyTip = landmarks[20];
    const wrist = landmarks[0];
    const indexBase = landmarks[5];
    const middleBase = landmarks[9];
    const ringBase = landmarks[13];
    const pinkyBase = landmarks[17];

    // Helper: Check if finger is extended
    const isFingerExtended = (tip: any, base: any) => {
      return tip.y < base.y - 0.05;
    };

    // Count extended fingers
    const indexExtended = isFingerExtended(indexTip, indexBase);
    const middleExtended = isFingerExtended(middleTip, middleBase);
    const ringExtended = isFingerExtended(ringTip, ringBase);
    const pinkyExtended = isFingerExtended(pinkyTip, pinkyBase);
    const thumbExtended = thumbTip.x > wrist.x + 0.05 || thumbTip.x < wrist.x - 0.05;

    // Count total extended fingers
    const extendedCount = [indexExtended, middleExtended, ringExtended, pinkyExtended, thumbExtended].filter(Boolean).length;

    // Number 0 - Fist (all fingers closed)
    if (!indexExtended && !middleExtended && !ringExtended && !pinkyExtended && !thumbExtended) {
      return { sign: '0 (Zero)', confidence: 0.82 };
    }

    // Number 1 - Only index finger up
    if (indexExtended && !middleExtended && !ringExtended && !pinkyExtended && !thumbExtended) {
      return { sign: '1 (One)', confidence: 0.88 };
    }

    // Number 2 or V - Index and middle up
    if (indexExtended && middleExtended && !ringExtended && !pinkyExtended) {
      const distance = Math.abs(indexTip.x - middleTip.x);
      if (distance > 0.06) {
        return { sign: 'V (Victory)', confidence: 0.87 };
      }
      return { sign: '2 (Two)', confidence: 0.85 };
    }

    // Number 3 - Index, middle, and ring up
    if (indexExtended && middleExtended && ringExtended && !pinkyExtended && !thumbExtended) {
      return { sign: '3 (Three)', confidence: 0.84 };
    }

    // Number 4 - All fingers except thumb
    if (indexExtended && middleExtended && ringExtended && pinkyExtended && !thumbExtended) {
      return { sign: '4 (Four)', confidence: 0.86 };
    }

    // Number 5 - All fingers extended
    if (indexExtended && middleExtended && ringExtended && pinkyExtended && thumbExtended) {
      return { sign: '5 (Five)', confidence: 0.88 };
    }

    // Thumbs up - Good/Yes
    if (thumbTip.y < wrist.y - 0.1 && !indexExtended && !middleExtended && !ringExtended) {
      return { sign: 'Good (Thumbs Up)', confidence: 0.85 };
    }

    // Thumbs down - Bad/No
    if (thumbTip.y > wrist.y + 0.1 && !indexExtended && !middleExtended && !ringExtended) {
      return { sign: 'Bad (Thumbs Down)', confidence: 0.83 };
    }

    // OK sign (thumb and index touching)
    const thumbIndexDistance = Math.sqrt(
      Math.pow(thumbTip.x - indexTip.x, 2) + Math.pow(thumbTip.y - indexTip.y, 2)
    );
    if (thumbIndexDistance < 0.04 && middleExtended && ringExtended && pinkyExtended) {
      return { sign: 'OK (Okay)', confidence: 0.83 };
    }

    // Letter A - Fist with thumb on side
    if (!indexExtended && !middleExtended && !ringExtended && !pinkyExtended && thumbExtended) {
      return { sign: 'A (Letter)', confidence: 0.81 };
    }

    // Peace sign (same as V but more spread)
    if (indexExtended && middleExtended && !ringExtended && !pinkyExtended) {
      const spread = Math.abs(indexTip.x - middleTip.x);
      if (spread > 0.08) {
        return { sign: 'Peace', confidence: 0.84 };
      }
    }

    // Stop (hand open facing camera)
    if (extendedCount === 5) {
      const avgY = (indexTip.y + middleTip.y + ringTip.y + pinkyTip.y) / 4;
      if (avgY < wrist.y - 0.15) {
        return { sign: 'Stop (Hand Open)', confidence: 0.82 };
      }
    }

    // Point (only index extended forward)
    if (indexExtended && !middleExtended && !ringExtended && !pinkyExtended) {
      const pointingForward = Math.abs(indexTip.z || 0) < 0.1;
      if (pointingForward) {
        return { sign: 'Point (Pointing)', confidence: 0.80 };
      }
    }

    return null;
  };

  const startWebcam = async () => {
    setIsWebcamActive(true);
    // Reset detection state
    lastSpokenRef.current = '';
    stableDetectionCountRef.current = 0;
    lastDetectedSignRef.current = '';
    console.log('🎥 Webcam started - Real-time gesture detection active');
  };

  const stopWebcam = () => {
    setIsWebcamActive(false);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (isRecording) {
      stopRecording();
    }
  };

  const startRecording = () => {
    if (webcamRef.current && webcamRef.current.stream) {
      const mediaRec = new MediaRecorder(webcamRef.current.stream, {
        mimeType: 'video/webm',
      });

      mediaRec.ondataavailable = (event) => {
        if (event.data.size > 0) {
          setRecordedChunks((prev) => [...prev, event.data]);
        }
      };

      mediaRec.start();
      setMediaRecorder(mediaRec);
      setIsRecording(true);
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setIsRecording(false);
    }
  };

  const downloadRecording = () => {
    if (recordedChunks.length > 0) {
      const blob = new Blob(recordedChunks, { type: 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sign-language-recording-${Date.now()}.webm`;
      a.click();
      setRecordedChunks([]);
    }
  };

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const videoUrl = URL.createObjectURL(file);
      setUploadedVideo(videoUrl);
      setIsWebcamActive(false);
      
      // Reset previous detections
      setRecognizedText('');
      recognizedTextRef.current = '';
      setDetectionHistory([]);
      detectionHistoryRef.current = [];
      setDetectedSign('');
      lastSpokenRef.current = '';
      stableDetectionCountRef.current = 0;
      lastDetectedSignRef.current = '';
      
      // Start processing video after it loads
      setTimeout(() => {
        processUploadedVideo(videoUrl);
      }, 500);
    }
  };

  const processUploadedVideo = async (videoUrl: string) => {
    if (!videoRef.current || !handsRef.current) return;
    
    setIsProcessingVideo(true);
    const video = videoRef.current;
    video.src = videoUrl;
    
    video.onloadeddata = async () => {
      // Play video and process frames
      await video.play();
      
      const processFrame = async () => {
        if (video.paused || video.ended) {
          setIsProcessingVideo(false);
          return;
        }
        
        if (handsRef.current && video.readyState === 4) {
          await handsRef.current.send({ image: video });
        }
        
        animationFrameRef.current = requestAnimationFrame(processFrame);
      };
      
      processFrame();
    };
  };

  const clearUploadedVideo = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.src = '';
    }
    setUploadedVideo(null);
    setIsProcessingVideo(false);
    // Reset detection state
    lastSpokenRef.current = '';
    stableDetectionCountRef.current = 0;
    lastDetectedSignRef.current = '';
  };

  const addToText = () => {
    if (detectedSign) {
      // Add to recognized text with proper spacing
      const newText = recognizedText + (recognizedText ? ' → ' : '') + detectedSign;
      setRecognizedText(newText);
      setDetectionHistory((prev) => [...prev, detectedSign]);
      
      // Update last spoken reference to prevent re-adding same sign
      lastSpokenRef.current = detectedSign;
      
      // Auto-speak if enabled
      if (autoSpeak) {
        speakText(detectedSign);
      }
      
      // Clear detected sign after adding
      setDetectedSign('');
      setConfidence(0);
    }
  };

  const speakText = (text?: string) => {
    const textToSpeak = text || recognizedText;
    if ('speechSynthesis' in window && textToSpeak) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'en-US';
      utterance.rate = 0.9; // Slightly slower for clarity
      utterance.pitch = 1;
      utterance.volume = 1;
      
      window.speechSynthesis.speak(utterance);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (detectionTimeoutRef.current) {
        clearTimeout(detectionTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4 flex items-center justify-center">
            <Camera className="w-12 h-12 mr-4" />
            Sign Language to Text
          </h1>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Use your webcam or upload a video to translate sign language gestures into text in real-time.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Video Section */}
          <div className="space-y-4">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-400">
              <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden mb-4">
                {uploadedVideo ? (
                  <>
                    <video
                      ref={videoRef}
                      className="w-full h-full object-cover"
                      controls
                      loop
                    />
                    <canvas
                      ref={canvasRef}
                      width={640}
                      height={480}
                      className="absolute top-0 left-0 w-full h-full pointer-events-none"
                    />
                    {isProcessingVideo && (
                      <div className="absolute top-4 right-4 flex items-center space-x-2 bg-blue-600 px-3 py-2 rounded-full">
                        <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                        <span className="text-white font-semibold">Processing Video...</span>
                      </div>
                    )}
                    <button
                      onClick={clearUploadedVideo}
                      className="absolute top-4 left-4 px-3 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg font-semibold transition-all"
                    >
                      ❌ Close Video
                    </button>
                  </>
                ) : isWebcamActive ? (
                  <>
                    <Webcam
                      ref={webcamRef}
                      audio={false}
                      screenshotFormat="image/jpeg"
                      className="w-full h-full object-cover"
                      mirrored
                    />
                    <canvas
                      ref={canvasRef}
                      width={640}
                      height={480}
                      className="absolute top-0 left-0 w-full h-full"
                    />
                    {isRecording && (
                      <div className="absolute top-4 right-4 flex items-center space-x-2 bg-red-600 px-3 py-2 rounded-full">
                        <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                        <span className="text-white font-semibold">Recording</span>
                      </div>
                    )}
                    {isWebcamActive && !isRecording && (
                      <div className="absolute top-4 right-4 flex items-center space-x-2 bg-green-600 px-3 py-2 rounded-full">
                        <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                        <span className="text-white font-semibold">Live Detection Active</span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <Camera className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                      <p className="text-purple-200">Webcam is off</p>
                      <p className="text-sm text-purple-300 mt-2">Click "Start Webcam" or "Upload Video"</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="flex flex-wrap gap-3">
                {!isWebcamActive ? (
                  <button
                    onClick={startWebcam}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 rounded-xl font-semibold text-white shadow-lg transition-all"
                  >
                    <Play className="w-5 h-5" />
                    <span>Start Webcam</span>
                  </button>
                ) : (
                  <button
                    onClick={stopWebcam}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 rounded-xl font-semibold text-white shadow-lg transition-all"
                  >
                    <Square className="w-5 h-5" />
                    <span>Stop Webcam</span>
                  </button>
                )}

                {isWebcamActive && !isRecording && (
                  <button
                    onClick={startRecording}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 rounded-xl font-semibold text-white shadow-lg transition-all"
                  >
                    <Video className="w-5 h-5" />
                    <span>Start Recording</span>
                  </button>
                )}

                {isRecording && (
                  <button
                    onClick={stopRecording}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 rounded-xl font-semibold text-white shadow-lg transition-all"
                  >
                    <Square className="w-5 h-5" />
                    <span>Stop Recording</span>
                  </button>
                )}

                {recordedChunks.length > 0 && (
                  <button
                    onClick={downloadRecording}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-xl font-semibold text-white shadow-lg transition-all"
                  >
                    <Download className="w-5 h-5" />
                    <span>Download</span>
                  </button>
                )}

                <label className="flex items-center space-x-2 px-4 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-semibold text-white cursor-pointer transition-all">
                  <Upload className="w-5 h-5" />
                  <span>Upload Video</span>
                  <input 
                    type="file" 
                    accept="video/*" 
                    onChange={handleVideoUpload}
                    className="hidden" 
                  />
                </label>
              </div>
            </div>

            {/* Current Detection */}
            {detectedSign && (
              <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl p-6 shadow-2xl border-2 border-green-300">
                <h3 className="text-xl font-semibold text-white mb-3">🎯 Currently Detecting Sign</h3>
                <div className="bg-white bg-opacity-20 rounded-lg p-4 mb-4">
                  <p className="text-sm text-green-100 mb-1">Detected Meaning:</p>
                  <p className="text-4xl font-bold text-white mb-2">{detectedSign}</p>
                  <p className="text-green-100 text-sm">This sign language gesture means: <span className="font-bold">{detectedSign}</span></p>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4">
                      <p className="text-green-100 font-semibold">Confidence: {(confidence * 100).toFixed(1)}%</p>
                      <div className="h-3 flex-1 max-w-xs bg-white bg-opacity-30 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-white transition-all duration-300 rounded-full"
                          style={{ width: `${confidence * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={addToText}
                      className="px-6 py-3 bg-white text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-all shadow-lg"
                    >
                      ➕ Add to Text
                    </button>
                    <button
                      onClick={() => speakText(detectedSign)}
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-500 transition-all shadow-lg"
                    >
                      🔊 Speak
                    </button>
                  </div>
                </div>
                <div className="bg-yellow-400 bg-opacity-20 rounded-lg p-3 border border-yellow-300">
                  <p className="text-sm text-white text-center font-medium">
                    ⏱️ Auto-adding in {((24 - stableDetectionCountRef.current) / 24 * 0.8).toFixed(1)}s... or click "Add to Text" now
                  </p>
                  <div className="mt-2 flex justify-center">
                    <div className="w-64 h-2 bg-white bg-opacity-30 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-yellow-300 to-green-400 transition-all duration-100"
                        style={{ width: `${(stableDetectionCountRef.current / 24) * 100}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-white text-center mt-2 opacity-80">
                    Hold gesture steady... {stableDetectionCountRef.current}/24 frames
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Output Section */}
          <div className="space-y-4">
            {/* Recognized Text */}
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-400">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-white">📝 Recognized Text</h3>
                  <p className="text-green-300 text-xs mt-1 font-semibold">✅ Auto-add enabled - All signs automatically added!</p>
                </div>
                <div className="flex items-center space-x-3">
                  <label className="flex items-center space-x-2 text-white cursor-pointer">
                    <input
                      type="checkbox"
                      checked={autoSpeak}
                      onChange={(e) => setAutoSpeak(e.target.checked)}
                      className="w-5 h-5 rounded"
                    />
                    <span className="text-sm">🔊 Auto-speak</span>
                  </label>
                </div>
              </div>
              
              <div className="bg-gray-900 rounded-lg p-6 min-h-[300px] max-h-[400px] overflow-y-auto border-2 border-gray-700">
                {recognizedText ? (
                  <div className="space-y-3">
                    <div className="mb-4">
                      <h4 className="text-green-400 text-sm font-semibold mb-2">📋 Detected Sign Language Meanings:</h4>
                    </div>
                    <p className="text-white text-2xl leading-relaxed font-medium break-words">
                      {recognizedText}
                    </p>
                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <p className="text-gray-400 text-sm">💡 Meanings are separated by →</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 flex flex-col items-center justify-center h-full">
                    <p className="text-xl mb-2">👋</p>
                    <p className="text-lg">Your recognized sign language meanings will appear here...</p>
                    <p className="text-sm mt-2">Start showing signs to the camera or upload a video</p>
                    <p className="text-xs mt-3 text-gray-600">Each detected sign will be automatically added</p>
                  </div>
                )}
              </div>
              
              {/* Word Count */}
              {recognizedText && (
                <div className="mt-2 text-purple-200 text-sm">
                  Words: {recognizedText.split(' ').filter(w => w).length} | 
                  Characters: {recognizedText.length}
                </div>
              )}
              
              <div className="flex flex-wrap gap-3 mt-4">
                <button
                  onClick={() => {
                    setRecognizedText('');
                    setDetectionHistory([]);
                  }}
                  className="flex items-center space-x-2 px-6 py-3 bg-red-600 hover:bg-red-500 rounded-lg font-semibold text-white transition-all shadow-lg"
                >
                  <span>🗑️</span>
                  <span>Clear</span>
                </button>
                <button
                  onClick={() => {
                    if (recognizedText) {
                      navigator.clipboard.writeText(recognizedText)
                        .then(() => {
                          alert('✅ Text copied to clipboard!');
                        })
                        .catch((err) => {
                          console.error('Copy failed:', err);
                          alert('❌ Failed to copy text');
                        });
                    }
                  }}
                  disabled={!recognizedText}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all shadow-lg ${
                    recognizedText
                      ? 'bg-purple-600 hover:bg-purple-500 text-white'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <span>📋</span>
                  <span>Copy</span>
                </button>
                <button
                  onClick={() => {
                    if (recognizedText) {
                      speakText(recognizedText);
                    }
                  }}
                  disabled={!recognizedText}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all shadow-lg ${
                    recognizedText
                      ? 'bg-blue-600 hover:bg-blue-500 text-white'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <span>🔊</span>
                  <span>Speak All</span>
                </button>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">📖 How to Use</h3>
              <ul className="space-y-2 text-white">
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-2 font-bold">1.</span>
                  <span>Click "Start Webcam" or "Upload Video" to begin</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-2 font-bold">2.</span>
                  <span>Position your hand clearly in front of the camera</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-2 font-bold">3.</span>
                  <span>Perform sign language gestures (numbers 0-9, letters, thumbs up, peace, etc.)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-2 font-bold">4.</span>
                  <span><strong>Real-time detection:</strong> System recognizes your gesture instantly</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-2 font-bold">5.</span>
                  <span><strong>Hold for 0.8s</strong> - Watch the progress bar fill, then auto-adds!</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-2 font-bold">6.</span>
                  <span><strong>All gestures auto-added</strong> to "Recognized Text" box with arrows (→)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-2 font-bold">7.</span>
                  <span>Enable "Auto-speak" to hear each sign as detected</span>
                </li>
              </ul>
            </div>

            {/* Detection History */}
            {detectionHistory.length > 0 && (
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-400">
                <h3 className="text-xl font-semibold text-white mb-4">📊 Detection History</h3>
                <div className="flex flex-wrap gap-2">
                  {detectionHistory.map((sign, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-purple-600 rounded-lg text-white font-semibold text-sm"
                    >
                      {sign}
                    </span>
                  ))}
                </div>
                <p className="text-purple-200 text-sm mt-3">
                  Total detections: {detectionHistory.length}
                </p>
              </div>
            )}

            {/* Tips */}
            <div className="bg-yellow-600 bg-opacity-20 backdrop-blur-sm rounded-xl p-6 border-2 border-yellow-400">
              <h3 className="text-xl font-semibold text-yellow-300 mb-3">💡 Tips for Best Results</h3>
              <ul className="space-y-2 text-yellow-100">
                <li>• ✨ <strong>Real-time auto-add active!</strong> Hold signs for 0.8s to auto-add</li>
                <li>• 📹 <strong>Watch the progress bar</strong> fill up as you hold the gesture</li>
                <li>• Ensure good lighting in your environment</li>
                <li>• Use a plain background if possible</li>
                <li>• Keep your hand clearly visible and centered</li>
                <li>• Perform gestures slowly and hold steady</li>
                <li>• All detected signs will automatically appear in Recognized Text box</li>
                <li>• Change gestures to detect different signs continuously</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignToText;
