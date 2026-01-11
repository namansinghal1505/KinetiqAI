/**
 * MODEL CONFIGURATION
 * 
 * Configuration for MoveNet pose detection model
 */

/**
 * MoveNet model configuration
 * Using SinglePose Lightning for mobile optimization
 */
export const MOVENET_CONFIG = {
  // Model type: SINGLEPOSE_LIGHTNING or SINGLEPOSE_THUNDER
  // Lightning = Faster, less accurate (recommended for mobile)
  // Thunder = Slower, more accurate (too heavy for most phones)
  modelType: 'SINGLEPOSE_LIGHTNING',
  
  // Enable temporal smoothing to reduce jitter
  enableSmoothing: true,
  
  // Minimum confidence score for pose detection (0-1)
  // Lower = more lenient, detects poses easier
  // Higher = stricter, more accurate but may miss poses
  minPoseScore: 0.25,
  
  // Minimum confidence for individual keypoints (0-1)
  minKeypointScore: 0.3,
  
  // Model input size (automatically handled by MoveNet)
  inputResolution: { width: 192, height: 192 },
  
  // Maximum number of poses to detect (1 for SinglePose)
  maxPoses: 1
};

/**
 * TensorFlow.js configuration
 */
export const TENSORFLOW_CONFIG = {
  // Backend to use (auto, webgl, cpu)
  backend: 'auto',
  
  // Enable debugging (set to false for production)
  debug: false,
  
  // Enable performance profiling
  profile: false,
  
  // Memory management
  enableMemoryTracking: false,
  
  // Flags for optimization
  flags: {
    WEBGL_PACK: true,
    WEBGL_FORCE_F16_TEXTURES: false
  }
};

/**
 * Pose detection quality thresholds
 */
export const QUALITY_THRESHOLDS = {
  // Minimum number of keypoints needed
  minKeypoints: 5,
  
  // Minimum average confidence for "good" quality
  goodConfidence: 0.6,
  
  // Minimum average confidence for "fair" quality  
  fairConfidence: 0.4,
  
  // Minimum completeness percentage for valid pose
  minCompleteness: 30 // 30% of keypoints detected
};

/**
 * Frame processing configuration
 */
export const FRAME_PROCESSING = {
  // Skip frames for performance (process every Nth frame)
  skipFrames: 2, // Process every 3rd frame
  
  // Target FPS for pose detection
  targetFPS: 10,
  
  // Camera resolution settings
  camera: {
    textureHeight: 1920,
    textureWidth: 1080,
    resizeHeight: 256,
    resizeWidth: 256,
    resizeDepth: 3
  }
};

/**
 * Model loading timeout (ms)
 */
export const MODEL_LOAD_TIMEOUT = 30000; // 30 seconds

/**
 * Error messages for model initialization
 */
export const ERROR_MESSAGES = {
  LOAD_FAILED: 'Failed to load pose detection model',
  TIMEOUT: 'Model loading timed out',
  NO_CAMERA: 'Camera not available',
  PERMISSION_DENIED: 'Camera permission denied',
  TENSORFLOW_ERROR: 'TensorFlow initialization failed'
};

/**
 * Get model configuration for initialization
 */
export const getModelConfig = () => ({
  modelType: MOVENET_CONFIG.modelType,
  enableSmoothing: MOVENET_CONFIG.enableSmoothing,
  minPoseScore: MOVENET_CONFIG.minPoseScore
});

/**
 * Get TensorFlow backend configuration
 */
export const getTensorFlowConfig = () => ({
  backend: TENSORFLOW_CONFIG.backend,
  flags: TENSORFLOW_CONFIG.flags
});