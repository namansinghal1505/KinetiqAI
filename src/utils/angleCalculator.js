/**
 * ANGLE CALCULATOR UTILITY
 * 
 * Helper functions for calculating angles between body keypoints
 * Used by AnalysisAgent
 */

/**
 * Calculate angle between three points (in degrees)
 * @param {Object} point1 - First point {x, y}
 * @param {Object} point2 - Vertex point (middle) {x, y}
 * @param {Object} point3 - Third point {x, y}
 * @returns {number} Angle in degrees (0-180)
 */
export const calculateAngle = (point1, point2, point3) => {
  const radians = Math.atan2(point3.y - point2.y, point3.x - point2.x) -
                  Math.atan2(point1.y - point2.y, point1.x - point2.x);
  
  let angle = Math.abs(radians * 180.0 / Math.PI);
  
  if (angle > 180.0) {
    angle = 360 - angle;
  }
  
  return Math.round(angle);
};

/**
 * Calculate angle from vertical (for posture alignment)
 * @param {Object} point1 - Top point {x, y}
 * @param {Object} point2 - Bottom point {x, y}
 * @returns {number} Angle from vertical in degrees
 */
export const calculateVerticalAngle = (point1, point2) => {
  const deltaX = point2.x - point1.x;
  const deltaY = point2.y - point1.y;
  const angle = Math.atan2(deltaX, deltaY) * 180 / Math.PI;
  return Math.abs(Math.round(angle));
};

/**
 * Calculate distance between two points
 * @param {Object} point1 - First point {x, y}
 * @param {Object} point2 - Second point {x, y}
 * @returns {number} Euclidean distance
 */
export const calculateDistance = (point1, point2) => {
  const dx = point1.x - point2.x;
  const dy = point1.y - point2.y;
  return Math.sqrt(dx * dx + dy * dy);
};

/**
 * Check if angle is within acceptable range
 * @param {number} angle - Angle to check
 * @param {number} target - Target angle
 * @param {number} tolerance - Acceptable deviation
 * @returns {boolean} True if within range
 */
export const isAngleInRange = (angle, target, tolerance = 10) => {
  return Math.abs(angle - target) <= tolerance;
};

/**
 * Normalize angle to 0-360 range
 * @param {number} angle - Angle in degrees
 * @returns {number} Normalized angle
 */
export const normalizeAngle = (angle) => {
  let normalized = angle % 360;
  if (normalized < 0) {
    normalized += 360;
  }
  return normalized;
};

/**
 * Calculate midpoint between two points
 * @param {Object} point1 - First point {x, y}
 * @param {Object} point2 - Second point {x, y}
 * @returns {Object} Midpoint {x, y}
 */
export const calculateMidpoint = (point1, point2) => {
  return {
    x: (point1.x + point2.x) / 2,
    y: (point1.y + point2.y) / 2
  };
};

/**
 * Check if two angles are similar (within tolerance)
 * @param {number} angle1 - First angle
 * @param {number} angle2 - Second angle
 * @param {number} tolerance - Maximum difference allowed
 * @returns {boolean} True if similar
 */
export const areAnglesSimilar = (angle1, angle2, tolerance = 15) => {
  return Math.abs(angle1 - angle2) <= tolerance;
};