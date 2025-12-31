import * as tf from '@tensorflow/tfjs';

export interface GestureData {
  label: string;
  landmarks: number[][];
}

export class SignLanguageModel {
  private model: tf.LayersModel | null = null;
  private readonly inputShape = [21, 3]; // 21 hand landmarks, each with x, y, z coordinates
  private readonly labels = [
    '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'K',
    'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U',
    'V', 'W', 'X', 'Y'
  ];

  constructor() {
    this.initializeModel();
  }

  private initializeModel() {
    // Create a CNN model for gesture recognition
    this.model = tf.sequential({
      layers: [
        // Input layer - flatten the 21x3 landmark coordinates
        tf.layers.flatten({ inputShape: this.inputShape }),
        
        // Dense layers with dropout for regularization
        tf.layers.dense({
          units: 128,
          activation: 'relu',
          kernelInitializer: 'heNormal',
        }),
        tf.layers.dropout({ rate: 0.3 }),
        
        tf.layers.dense({
          units: 64,
          activation: 'relu',
          kernelInitializer: 'heNormal',
        }),
        tf.layers.dropout({ rate: 0.2 }),
        
        tf.layers.dense({
          units: 32,
          activation: 'relu',
          kernelInitializer: 'heNormal',
        }),
        
        // Output layer - 34 classes (A-Y except J, 0-9)
        tf.layers.dense({
          units: this.labels.length,
          activation: 'softmax',
        }),
      ],
    });

    // Compile the model
    this.model.compile({
      optimizer: tf.train.adam(0.001), // Learning rate 0.001 as mentioned
      loss: 'categoricalCrossentropy',
      metrics: ['accuracy'],
    });
  }

  /**
   * Train the model with gesture data
   */
  async train(trainingData: GestureData[], epochs = 50, batchSize = 32) {
    if (!this.model) {
      throw new Error('Model not initialized');
    }

    // Prepare training data
    const { xs, ys } = this.prepareTrainingData(trainingData);

    // Train the model
    const history = await this.model.fit(xs, ys, {
      epochs,
      batchSize,
      validationSplit: 0.2,
      shuffle: true,
      callbacks: {
        onEpochEnd: (epoch, logs) => {
          console.log(
            `Epoch ${epoch + 1}: loss = ${logs?.loss.toFixed(4)}, accuracy = ${logs?.acc.toFixed(4)}`
          );
        },
      },
    });

    // Cleanup tensors
    xs.dispose();
    ys.dispose();

    return history;
  }

  /**
   * Prepare training data from gesture samples
   */
  private prepareTrainingData(data: GestureData[]) {
    const numSamples = data.length;
    const xsArray: number[][] = [];
    const ysArray: number[][] = [];

    data.forEach((sample) => {
      // Flatten landmarks to 1D array
      const flattened = sample.landmarks.flat();
      xsArray.push(flattened);

      // One-hot encode the label
      const labelIndex = this.labels.indexOf(sample.label);
      const oneHot = Array(this.labels.length).fill(0);
      oneHot[labelIndex] = 1;
      ysArray.push(oneHot);
    });

    const xs = tf.tensor2d(xsArray).reshape([numSamples, 21, 3]);
    const ys = tf.tensor2d(ysArray);

    return { xs, ys };
  }

  /**
   * Predict gesture from hand landmarks
   */
  async predict(landmarks: number[][]): Promise<{ label: string; confidence: number }> {
    if (!this.model) {
      throw new Error('Model not initialized');
    }

    // Prepare input tensor
    const input = tf.tensor3d([landmarks]);

    // Make prediction
    const prediction = this.model.predict(input) as tf.Tensor;
    const probabilities = await prediction.data();

    // Get the class with highest probability
    const maxIndex = probabilities.indexOf(Math.max(...Array.from(probabilities)));
    const confidence = probabilities[maxIndex];
    const label = this.labels[maxIndex];

    // Cleanup
    input.dispose();
    prediction.dispose();

    return { label, confidence };
  }

  /**
   * Save model to browser storage
   */
  async saveModel(name = 'sign-language-model') {
    if (!this.model) {
      throw new Error('Model not initialized');
    }
    await this.model.save(`localstorage://${name}`);
  }

  /**
   * Load model from browser storage
   */
  async loadModel(name = 'sign-language-model') {
    try {
      this.model = await tf.loadLayersModel(`localstorage://${name}`);
      console.log('Model loaded successfully');
      return true;
    } catch (error) {
      console.error('Error loading model:', error);
      return false;
    }
  }

  /**
   * Get model summary
   */
  getSummary() {
    if (!this.model) {
      throw new Error('Model not initialized');
    }
    this.model.summary();
  }

  /**
   * Normalize landmarks to be invariant to hand position and size
   */
  static normalizeLandmarks(landmarks: number[][]): number[][] {
    // Find bounding box
    const xs = landmarks.map((l) => l[0]);
    const ys = landmarks.map((l) => l[1]);
    const zs = landmarks.map((l) => l[2]);

    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const minZ = Math.min(...zs);
    const maxZ = Math.max(...zs);

    const rangeX = maxX - minX || 1;
    const rangeY = maxY - minY || 1;
    const rangeZ = maxZ - minZ || 1;

    // Normalize to [0, 1]
    return landmarks.map(([x, y, z]) => [
      (x - minX) / rangeX,
      (y - minY) / rangeY,
      (z - minZ) / rangeZ,
    ]);
  }
}

/**
 * Convert MediaPipe hand landmarks to training format
 */
export function landmarksToArray(landmarks: any[]): number[][] {
  return landmarks.map((landmark) => [landmark.x, landmark.y, landmark.z]);
}

/**
 * Load training data from dataset images
 * This is a helper function to process your Dataset_sample folder
 */
export async function loadDatasetSamples(
  label: string,
  count: number
): Promise<GestureData[]> {
  // This would require image processing with MediaPipe
  // For now, return empty array - implement based on your needs
  console.log(`Loading ${count} samples for label: ${label}`);
  return [];
}

/**
 * Data augmentation for training
 */
export function augmentGestureData(data: GestureData[]): GestureData[] {
  const augmented: GestureData[] = [...data];

  data.forEach((sample) => {
    // Add slight rotation
    const rotated = sample.landmarks.map(([x, y, z]) => {
      const angle = (Math.random() - 0.5) * 0.2; // ±0.1 radians
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return [x * cos - y * sin, x * sin + y * cos, z];
    });
    augmented.push({ label: sample.label, landmarks: rotated });

    // Add noise
    const noisy = sample.landmarks.map(([x, y, z]) => [
      x + (Math.random() - 0.5) * 0.02,
      y + (Math.random() - 0.5) * 0.02,
      z + (Math.random() - 0.5) * 0.02,
    ]);
    augmented.push({ label: sample.label, landmarks: noisy });
  });

  return augmented;
}

export default SignLanguageModel;
