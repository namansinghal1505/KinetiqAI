/**
 * POSTURE RULES UTILITY
 * 
 * Defines thresholds and rules for posture evaluation
 * Used by FeedbackAgent and PostureEvalTool
 */

/**
 * Error severity thresholds
 */
export const SEVERITY_THRESHOLDS = {
  SHOULDER_MISALIGNMENT: {
    low: 3,
    medium: 5,
    high: 10
  },
  HIP_MISALIGNMENT: {
    low: 3,
    medium: 5,
    high: 10
  },
  TORSO_LEAN: {
    low: 5,
    medium: 10,
    high: 15
  },
  KNEE_ASYMMETRY: {
    low: 10,
    medium: 15,
    high: 25
  },
  ELBOW_ASYMMETRY: {
    low: 15,
    medium: 20,
    high: 30
  }
};

/**
 * Minimum keypoint confidence threshold
 */
export const MIN_KEYPOINT_CONFIDENCE = 0.3;

/**
 * Minimum number of keypoints required for valid pose
 */
export const MIN_KEYPOINTS_REQUIRED = 5;

/**
 * Score deduction amounts by severity
 */
export const SCORE_DEDUCTIONS = {
  high: 20,
  medium: 10,
  low: 5
};

/**
 * Exercise-specific angle ranges (in degrees)
 */
export const EXERCISE_ANGLE_RANGES = {
  squat: {
    kneeAngle: { min: 70, max: 110, ideal: 90 },
    torsoTilt: { max: 20 }
  },
  plank: {
    torsoTilt: { max: 10 },
    elbowAngle: { min: 80, max: 100, ideal: 90 }
  },
  lunge: {
    frontKneeAngle: { min: 80, max: 100, ideal: 90 },
    backKneeAngle: { min: 120, max: 160, ideal: 140 }
  },
  standing: {
    torsoTilt: { max: 5 }
  }
};

/**
 * Goal default values
 */
export const DEFAULT_GOALS = {
  targetDuration: 300, // 5 minutes
  targetScore: 80,
  maxErrors: 10,
  minConsistency: 70
};

/**
 * Session milestones
 */
export const SESSION_MILESTONES = [
  { id: 'first_eval', name: 'First evaluation', threshold: 1 },
  { id: 'score_50', name: 'Score above 50', threshold: 50 },
  { id: 'score_70', name: 'Score above 70', threshold: 70 },
  { id: 'score_90', name: 'Score above 90', threshold: 90 },
  { id: 'no_errors', name: 'Perfect form (no errors)', threshold: 100 },
  { id: 'one_minute', name: '1 minute completed', threshold: 60 },
  { id: 'five_minutes', name: '5 minutes completed', threshold: 300 }
];

/**
 * Score grade thresholds
 */
export const GRADE_THRESHOLDS = {
  'A+': 95,
  'A': 90,
  'A-': 85,
  'B+': 80,
  'B': 75,
  'B-': 70,
  'C+': 65,
  'C': 60,
  'D': 50,
  'F': 0
};

/**
 * Performance rating labels
 */
export const PERFORMANCE_RATINGS = {
  excellent: { min: 80, label: 'Excellent', emoji: '🏆' },
  good: { min: 60, label: 'Good', emoji: '⭐' },
  fair: { min: 40, label: 'Fair', emoji: '👍' },
  poor: { min: 0, label: 'Needs Work', emoji: '💪' }
};

/**
 * Get severity level based on deviation value
 */
export const getSeverityLevel = (errorType, deviation) => {
  const thresholds = SEVERITY_THRESHOLDS[errorType];
  if (!thresholds) return 'low';
  
  if (deviation >= thresholds.high) return 'high';
  if (deviation >= thresholds.medium) return 'medium';
  return 'low';
};

/**
 * Get grade from score
 */
export const getGradeFromScore = (score) => {
  for (const [grade, threshold] of Object.entries(GRADE_THRESHOLDS)) {
    if (score >= threshold) {
      return grade;
    }
  }
  return 'F';
};

/**
 * Get performance rating from score
 */
export const getPerformanceRating = (score) => {
  for (const [key, rating] of Object.entries(PERFORMANCE_RATINGS)) {
    if (score >= rating.min) {
      return { key, ...rating };
    }
  }
  return { key: 'poor', ...PERFORMANCE_RATINGS.poor };
};

/**
 * Check if angle is within acceptable range for exercise
 */
export const isAngleAcceptable = (exerciseType, angleType, angle) => {
  const exerciseRanges = EXERCISE_ANGLE_RANGES[exerciseType];
  if (!exerciseRanges || !exerciseRanges[angleType]) {
    return true; // No specific rule, consider acceptable
  }
  
  const range = exerciseRanges[angleType];
  
  if (range.max && !range.min) {
    return angle <= range.max;
  }
  
  if (range.min && range.max) {
    return angle >= range.min && angle <= range.max;
  }
  
  return true;
};