/**
 * AGENT 4: UI Agent
 * 
 * RESPONSIBILITY: Manages visual feedback rendering (skeleton overlay, color cues)
 * 
 * INPUTS: Keypoints + feedback data
 * OUTPUTS: Drawing instructions for Canvas/SVG overlay
 * 
 * HACKATHON EXPLANATION:
 * "This agent draws the skeleton on screen and shows green/red visual cues"
 */

class UIAgent {
  constructor() {
    this.name = 'UIAgent';
    this.colors = {
      good: '#00FF00',      // Green
      warning: '#FFA500',   // Orange
      error: '#FF0000',     // Red
      neutral: '#FFFFFF',   // White
      skeleton: '#00FFFF'   // Cyan
    };
  }

  /**
   * Generate drawing instructions for pose overlay
   */
  generateOverlay(poseData, feedbackData, canvasWidth, canvasHeight) {
    if (!poseData || !poseData.keypoints) {
      return this.getEmptyOverlay();
    }

    const keypoints = this.normalizeKeypoints(
      poseData.keypoints,
      canvasWidth,
      canvasHeight
    );

    const connections = this.getConnections(keypoints);
    const color = this.getOverlayColor(feedbackData);

    return {
      keypoints,
      connections,
      color,
      confidence: poseData.score
    };
  }

  /**
   * Normalize keypoints to canvas coordinates
   */
  normalizeKeypoints(keypoints, width, height) {
    return keypoints.map(kp => ({
      name: kp.name,
      x: kp.x * width,
      y: kp.y * height,
      score: kp.score
    }));
  }

  /**
   * Define skeleton connections (which points to connect)
   */
  getConnections(keypoints) {
    const connections = [];
    
    // Helper to find keypoint
    const findKp = (name) => keypoints.find(kp => kp.name === name);

    // Define body connections
    const pairs = [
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

    // Create connections array
    pairs.forEach(([name1, name2]) => {
      const point1 = findKp(name1);
      const point2 = findKp(name2);
      
      if (point1 && point2 && point1.score > 0.3 && point2.score > 0.3) {
        connections.push({
          from: point1,
          to: point2
        });
      }
    });

    return connections;
  }

  /**
   * Determine overlay color based on feedback
   */
  getOverlayColor(feedbackData) {
    if (!feedbackData) {
      return this.colors.neutral;
    }

    const { score, severity } = feedbackData;

    // Color based on severity
    if (severity === 'high') {
      return this.colors.error;
    } else if (severity === 'medium') {
      return this.colors.warning;
    } else if (score >= 80) {
      return this.colors.good;
    } else {
      return this.colors.neutral;
    }
  }

  /**
   * Generate visual feedback indicators
   */
  generateIndicators(feedbackData) {
    if (!feedbackData) {
      return [];
    }

    const indicators = [];

    // Score indicator
    indicators.push({
      type: 'score',
      value: feedbackData.score,
      color: this.getScoreColor(feedbackData.score),
      position: 'top-right'
    });

    // Grade indicator
    indicators.push({
      type: 'grade',
      value: feedbackData.grade,
      color: this.getScoreColor(feedbackData.score),
      position: 'top-right'
    });

    // Error count
    if (feedbackData.errors && feedbackData.errors.length > 0) {
      indicators.push({
        type: 'error-count',
        value: feedbackData.errors.length,
        color: this.colors.error,
        position: 'top-left'
      });
    }

    // Trend indicator
    if (feedbackData.trend !== 'stable') {
      indicators.push({
        type: 'trend',
        value: feedbackData.trend,
        color: feedbackData.trend === 'improving' 
          ? this.colors.good 
          : this.colors.warning,
        position: 'bottom-right'
      });
    }

    return indicators;
  }

  /**
   * Get color based on score
   */
  getScoreColor(score) {
    if (score >= 80) return this.colors.good;
    if (score >= 60) return this.colors.warning;
    return this.colors.error;
  }

  /**
   * Generate text labels for errors
   */
  generateErrorLabels(errors) {
    if (!errors || errors.length === 0) {
      return [];
    }

    return errors.slice(0, 3).map((error, index) => ({
      text: error.message,
      color: this.getSeverityColor(error.severity),
      position: { x: 10, y: 60 + (index * 30) }
    }));
  }

  /**
   * Get color for severity level
   */
  getSeverityColor(severity) {
    switch (severity) {
      case 'high': return this.colors.error;
      case 'medium': return this.colors.warning;
      case 'low': return this.colors.neutral;
      default: return this.colors.neutral;
    }
  }

  /**
   * Empty overlay for when no pose detected
   */
  getEmptyOverlay() {
    return {
      keypoints: [],
      connections: [],
      color: this.colors.neutral,
      confidence: 0
    };
  }

  /**
   * Generate full UI state for rendering
   */
  generateUIState(poseData, feedbackData, canvasWidth, canvasHeight) {
    return {
      overlay: this.generateOverlay(poseData, feedbackData, canvasWidth, canvasHeight),
      indicators: this.generateIndicators(feedbackData),
      errorLabels: this.generateErrorLabels(feedbackData?.errors),
      timestamp: Date.now()
    };
  }

  /**
   * Helper: Check if pose is visible
   */
  isPoseVisible(overlayData) {
    return overlayData.keypoints && overlayData.keypoints.length >= 5;
  }
}

export default new UIAgent();