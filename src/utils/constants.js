/**
 * CONSTANTS
 * 
 * App-wide constants and configuration values
 */

/**
 * MoveNet keypoint names (17 keypoints)
 */
export const KEYPOINT_NAMES = [
  'nose',
  'left_eye',
  'right_eye',
  'left_ear',
  'right_ear',
  'left_shoulder',
  'right_shoulder',
  'left_elbow',
  'right_elbow',
  'left_wrist',
  'right_wrist',
  'left_hip',
  'right_hip',
  'left_knee',
  'right_knee',
  'left_ankle',
  'right_ankle'
];

/**
 * Skeleton connections for visualization
 */
export const SKELETON_CONNECTIONS = [
  // Face
  ['nose', 'left_eye'],
  ['nose', 'right_eye'],
  ['left_eye', 'left_ear'],
  ['right_eye', 'right_ear'],
  
  // Torso
  ['left_shoulder', 'right_shoulder'],
  ['left_shoulder', 'left_hip'],
  ['right_shoulder', 'right_hip'],
  ['left_hip', 'right_hip'],
  
  // Left arm
  ['left_shoulder', 'left_elbow'],
  ['left_elbow', 'left_wrist'],
  
  // Right arm
  ['right_shoulder', 'right_elbow'],
  ['right_elbow', 'right_wrist'],
  
  // Left leg
  ['left_hip', 'left_knee'],
  ['left_knee', 'left_ankle'],
  
  // Right leg
  ['right_hip', 'right_knee'],
  ['right_knee', 'right_ankle']
];

/**
 * Exercise types
 */
export const EXERCISE_TYPES = {
  GENERAL: 'general',
  STANDING: 'standing',
  SQUAT: 'squat',
  PLANK: 'plank',
  LUNGE: 'lunge'
};

/**
 * Error types
 */
export const ERROR_TYPES = {
  SHOULDER_MISALIGNMENT: 'SHOULDER_MISALIGNMENT',
  HIP_MISALIGNMENT: 'HIP_MISALIGNMENT',
  BODY_ASYMMETRY: 'BODY_ASYMMETRY',
  UNSTABLE_POSE: 'UNSTABLE_POSE',
  TORSO_LEAN: 'TORSO_LEAN',
  KNEE_ASYMMETRY: 'KNEE_ASYMMETRY',
  ELBOW_ASYMMETRY: 'ELBOW_ASYMMETRY'
};

/**
 * Color scheme
 */
export const COLORS = {
  // Background
  background: '#0A0E27',
  cardBackground: '#1A1F3A',
  border: '#2A3F5F',
  
  // Primary
  primary: '#4ECDC4',
  primaryLight: '#6EE7DD',
  primaryDark: '#3DB3AA',
  
  // Status
  success: '#4ECDC4',
  warning: '#F9CA24',
  error: '#FF6B6B',
  info: '#3498DB',
  
  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#8B9DC3',
  textDisabled: '#4A5568',
  
  // Feedback
  good: '#4ECDC4',
  medium: '#F9CA24',
  bad: '#FF6B6B',
  neutral: '#FFFFFF'
};

/**
 * Performance settings
 */
export const PERFORMANCE = {
  // Frame processing
  frameSkipCount: 2, // Process every 3rd frame
  
  // Camera settings
  cameraTextureHeight: 1920,
  cameraTextureWidth: 1080,
  resizeHeight: 256,
  resizeWidth: 256,
  
  // Session limits
  maxSessionHistory: 50,
  maxEvaluationHistory: 100,
  maxMessageHistory: 10,
  
  // Timing
  messageCooldown: 3000, // 3 seconds between messages
  autoSaveInterval: 5000 // Auto-save every 5 seconds
};

/**
 * Storage keys
 */
export const STORAGE_KEYS = {
  SESSIONS: '@kinetiqai_sessions',
  PREFERENCES: '@kinetiqai_preferences',
  FIRST_LAUNCH: '@kinetiqai_first_launch'
};

/**
 * Screen dimensions (relative)
 */
export const LAYOUT = {
  cameraHeightRatio: 0.7, // Camera takes 70% of screen height
  headerHeight: 60,
  bottomPanelHeight: 200,
  buttonHeight: 50,
  cardPadding: 20,
  borderRadius: {
    small: 8,
    medium: 12,
    large: 16,
    xlarge: 24
  }
};

/**
 * Animation durations (ms)
 */
export const ANIMATION = {
  fast: 150,
  normal: 300,
  slow: 500
};

/**
 * App metadata
 */
export const APP_INFO = {
  name: 'KinetiqAI',
  version: '1.0.0',
  description: 'AI-Powered Movement & Posture Coach',
  tagline: 'Your Personal AI Posture Coach'
};

/**
 * Demo mode settings (for hackathon presentation)
 */
export const DEMO_MODE = {
  enabled: false, // Set to true for demo
  autoStartExercise: false,
  mockPoseData: false,
  showDebugInfo: false
};