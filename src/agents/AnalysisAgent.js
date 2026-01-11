/**
 * AGENT 2: Analysis Agent
 * 
 * RESPONSIBILITY: Computes joint angles, alignment, and symmetry from keypoints
 * 
 * INPUTS: Keypoints from PoseAgent
 * OUTPUTS: Joint angles, alignment metrics, stability scores
 * 
 * HACKATHON EXPLANATION:
 * "This agent does the math - it calculates if your joints are aligned correctly"
 */

class AnalysisAgent {
  constructor() {
    this.name = 'AnalysisAgent';
  }

  /**
   * Main analysis function
   * Takes keypoints and returns comprehensive posture metrics
   */
  analyze(poseData) {
    if (!poseData || !poseData.keypoints) {
      return null;
    }

    const keypoints = poseData.keypoints;

    return {
      angles: this.calculateAngles(keypoints),
      alignment: this.checkAlignment(keypoints),
      symmetry: this.checkSymmetry(keypoints),
      stability: this.checkStability(keypoints),
      timestamp: Date.now()
    };
  }

  /**
   * Calculate key joint angles
   * Returns angles in degrees for common joints
   */
  calculateAngles(keypoints) {
    const angles = {};

    // Get keypoint helper
    const getKp = (name) => keypoints.find(kp => kp.name === name);

    // Left elbow angle (shoulder-elbow-wrist)
    const leftShoulder = getKp('left_shoulder');
    const leftElbow = getKp('left_elbow');
    const leftWrist = getKp('left_wrist');
    
    if (leftShoulder && leftElbow && leftWrist) {
      angles.leftElbow = this.calculateAngle(
        leftShoulder, leftElbow, leftWrist
      );
    }

    // Right elbow angle
    const rightShoulder = getKp('right_shoulder');
    const rightElbow = getKp('right_elbow');
    const rightWrist = getKp('right_wrist');
    
    if (rightShoulder && rightElbow && rightWrist) {
      angles.rightElbow = this.calculateAngle(
        rightShoulder, rightElbow, rightWrist
      );
    }

    // Left knee angle (hip-knee-ankle)
    const leftHip = getKp('left_hip');
    const leftKnee = getKp('left_knee');
    const leftAnkle = getKp('left_ankle');
    
    if (leftHip && leftKnee && leftAnkle) {
      angles.leftKnee = this.calculateAngle(
        leftHip, leftKnee, leftAnkle
      );
    }

    // Right knee angle
    const rightHip = getKp('right_hip');
    const rightKnee = getKp('right_knee');
    const rightAnkle = getKp('right_ankle');
    
    if (rightHip && rightKnee && rightAnkle) {
      angles.rightKnee = this.calculateAngle(
        rightHip, rightKnee, rightAnkle
      );
    }

    // Torso angle (vertical alignment)
    if (leftShoulder && leftHip) {
      angles.torsoTilt = this.calculateVerticalAngle(leftShoulder, leftHip);
    }

    return angles;
  }

  /**
   * Calculate angle between three points (in degrees)
   * point2 is the vertex (middle point)
   */
  calculateAngle(point1, point2, point3) {
    const radians = Math.atan2(point3.y - point2.y, point3.x - point2.x) -
                    Math.atan2(point1.y - point2.y, point1.x - point2.x);
    
    let angle = Math.abs(radians * 180.0 / Math.PI);
    
    if (angle > 180.0) {
      angle = 360 - angle;
    }
    
    return Math.round(angle);
  }

  /**
   * Calculate angle from vertical (for posture)
   */
  calculateVerticalAngle(point1, point2) {
    const deltaX = point2.x - point1.x;
    const deltaY = point2.y - point1.y;
    const angle = Math.atan2(deltaX, deltaY) * 180 / Math.PI;
    return Math.abs(Math.round(angle));
  }

  /**
   * Check shoulder-hip alignment
   */
  checkAlignment(keypoints) {
    const getKp = (name) => keypoints.find(kp => kp.name === name);
    
    const leftShoulder = getKp('left_shoulder');
    const rightShoulder = getKp('right_shoulder');
    const leftHip = getKp('left_hip');
    const rightHip = getKp('right_hip');

    if (!leftShoulder || !rightShoulder || !leftHip || !rightHip) {
      return { aligned: false, deviation: 0 };
    }

    // Check if shoulders are level (Y coordinates similar)
    const shoulderDiff = Math.abs(leftShoulder.y - rightShoulder.y);
    const shouldersLevel = shoulderDiff < 0.05; // 5% tolerance

    // Check if hips are level
    const hipDiff = Math.abs(leftHip.y - rightHip.y);
    const hipsLevel = hipDiff < 0.05;

    return {
      aligned: shouldersLevel && hipsLevel,
      shoulderDeviation: Math.round(shoulderDiff * 100),
      hipDeviation: Math.round(hipDiff * 100)
    };
  }

  /**
   * Check left-right body symmetry
   */
  checkSymmetry(keypoints) {
    const getKp = (name) => keypoints.find(kp => kp.name === name);
    
    const leftShoulder = getKp('left_shoulder');
    const rightShoulder = getKp('right_shoulder');

    if (!leftShoulder || !rightShoulder) {
      return { symmetric: false, difference: 0 };
    }

    // Calculate midpoint
    const midX = (leftShoulder.x + rightShoulder.x) / 2;
    
    // Check if body parts are equidistant from midpoint
    const leftDist = Math.abs(leftShoulder.x - midX);
    const rightDist = Math.abs(rightShoulder.x - midX);
    const diff = Math.abs(leftDist - rightDist);

    return {
      symmetric: diff < 0.03, // 3% tolerance
      difference: Math.round(diff * 100)
    };
  }

  /**
   * Check body stability (minimal movement)
   */
  checkStability(keypoints) {
    // For now, use number of detected keypoints as stability proxy
    // More keypoints detected = more stable pose
    const detectedCount = keypoints.length;
    const maxKeypoints = 17; // MoveNet detects 17 keypoints
    
    const stabilityScore = (detectedCount / maxKeypoints) * 100;

    return {
      stable: stabilityScore > 60,
      score: Math.round(stabilityScore)
    };
  }

  /**
   * Get distance between two keypoints (normalized)
   */
  getDistance(point1, point2) {
    const dx = point1.x - point2.x;
    const dy = point1.y - point2.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
}

export default new AnalysisAgent();