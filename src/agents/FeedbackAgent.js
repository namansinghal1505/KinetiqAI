/**
 * AGENT 3: Feedback Agent
 * 
 * RESPONSIBILITY: Evaluates analysis data and produces posture score + error identification
 * 
 * INPUTS: Analysis metrics from AnalysisAgent
 * OUTPUTS: Posture score (0-100), list of detected errors, severity levels
 * 
 * HACKATHON EXPLANATION:
 * "This agent grades your posture and tells you what's wrong"
 */

class FeedbackAgent {
  constructor() {
    this.name = 'FeedbackAgent';
    this.scoreHistory = []; // Track scores over time
  }

  /**
   * Main evaluation function
   * Takes analysis data and returns feedback
   */
  evaluate(analysisData, exerciseType = 'general') {
    if (!analysisData) {
      return this.getDefaultFeedback();
    }

    const errors = this.detectErrors(analysisData);
    const score = this.calculateScore(analysisData, errors);
    const severity = this.calculateSeverity(errors);
    const suggestions = this.generateSuggestions(errors);

    // Store score for trend analysis
    this.scoreHistory.push(score);
    if (this.scoreHistory.length > 30) {
      this.scoreHistory.shift(); // Keep last 30 scores
    }

    return {
      score,
      grade: this.getGrade(score),
      errors,
      severity,
      suggestions,
      trend: this.getTrend(),
      timestamp: Date.now()
    };
  }

  /**
   * Detect specific posture errors
   */
  detectErrors(analysisData) {
    const errors = [];
    const { angles, alignment, symmetry, stability } = analysisData;

    // Check alignment issues
    if (alignment && !alignment.aligned) {
      if (alignment.shoulderDeviation > 5) {
        errors.push({
          type: 'SHOULDER_MISALIGNMENT',
          message: 'Shoulders not level',
          severity: 'medium',
          value: alignment.shoulderDeviation
        });
      }
      
      if (alignment.hipDeviation > 5) {
        errors.push({
          type: 'HIP_MISALIGNMENT',
          message: 'Hips not level',
          severity: 'medium',
          value: alignment.hipDeviation
        });
      }
    }

    // Check symmetry
    if (symmetry && !symmetry.symmetric) {
      errors.push({
        type: 'BODY_ASYMMETRY',
        message: 'Body leaning to one side',
        severity: 'low',
        value: symmetry.difference
      });
    }

    // Check stability
    if (stability && !stability.stable) {
      errors.push({
        type: 'UNSTABLE_POSE',
        message: 'Body position unclear',
        severity: 'high',
        value: stability.score
      });
    }

    // Check torso posture
    if (angles && angles.torsoTilt) {
      if (angles.torsoTilt > 15) {
        errors.push({
          type: 'TORSO_LEAN',
          message: 'Leaning forward or backward',
          severity: 'high',
          value: angles.torsoTilt
        });
      }
    }

    // Check knee angles (squats, lunges)
    if (angles && angles.leftKnee && angles.rightKnee) {
      const kneeDiff = Math.abs(angles.leftKnee - angles.rightKnee);
      if (kneeDiff > 15) {
        errors.push({
          type: 'KNEE_ASYMMETRY',
          message: 'Knees at different angles',
          severity: 'medium',
          value: kneeDiff
        });
      }
    }

    // Check elbow angles (planks, push-ups)
    if (angles && angles.leftElbow && angles.rightElbow) {
      const elbowDiff = Math.abs(angles.leftElbow - angles.rightElbow);
      if (elbowDiff > 20) {
        errors.push({
          type: 'ELBOW_ASYMMETRY',
          message: 'Arms at different angles',
          severity: 'low',
          value: elbowDiff
        });
      }
    }

    return errors;
  }

  /**
   * Calculate overall posture score (0-100)
   */
  calculateScore(analysisData, errors) {
    let score = 100;

    // Deduct points for each error based on severity
    errors.forEach(error => {
      switch (error.severity) {
        case 'high':
          score -= 20;
          break;
        case 'medium':
          score -= 10;
          break;
        case 'low':
          score -= 5;
          break;
      }
    });

    // Bonus for good stability
    if (analysisData.stability && analysisData.stability.stable) {
      score += 5;
    }

    // Ensure score stays in valid range
    return Math.max(0, Math.min(100, score));
  }

  /**
   * Calculate overall severity level
   */
  calculateSeverity(errors) {
    if (errors.length === 0) return 'none';
    
    const hasHigh = errors.some(e => e.severity === 'high');
    const hasMedium = errors.some(e => e.severity === 'medium');
    
    if (hasHigh) return 'high';
    if (hasMedium) return 'medium';
    return 'low';
  }

  /**
   * Generate actionable suggestions
   */
  generateSuggestions(errors) {
    const suggestions = [];

    errors.forEach(error => {
      switch (error.type) {
        case 'SHOULDER_MISALIGNMENT':
          suggestions.push('Relax shoulders and keep them level');
          break;
        case 'HIP_MISALIGNMENT':
          suggestions.push('Distribute weight evenly on both feet');
          break;
        case 'BODY_ASYMMETRY':
          suggestions.push('Center your body weight');
          break;
        case 'UNSTABLE_POSE':
          suggestions.push('Move closer to camera and hold position');
          break;
        case 'TORSO_LEAN':
          suggestions.push('Stand up straight, engage your core');
          break;
        case 'KNEE_ASYMMETRY':
          suggestions.push('Bend both knees equally');
          break;
        case 'ELBOW_ASYMMETRY':
          suggestions.push('Keep both arms at same angle');
          break;
      }
    });

    return [...new Set(suggestions)]; // Remove duplicates
  }

  /**
   * Get letter grade from score
   */
  getGrade(score) {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  }

  /**
   * Get trend (improving/declining/stable)
   */
  getTrend() {
    if (this.scoreHistory.length < 5) {
      return 'stable';
    }

    const recent = this.scoreHistory.slice(-5);
    const avg = recent.reduce((a, b) => a + b, 0) / recent.length;
    const current = this.scoreHistory[this.scoreHistory.length - 1];

    if (current > avg + 5) return 'improving';
    if (current < avg - 5) return 'declining';
    return 'stable';
  }

  /**
   * Default feedback when no data available
   */
  getDefaultFeedback() {
    return {
      score: 0,
      grade: 'N/A',
      errors: [],
      severity: 'none',
      suggestions: ['Position yourself in front of camera'],
      trend: 'stable',
      timestamp: Date.now()
    };
  }

  /**
   * Reset score history
   */
  reset() {
    this.scoreHistory = [];
  }
}

export default new FeedbackAgent();