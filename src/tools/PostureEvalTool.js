/**
 * TOOL 2: Posture Evaluation Tool
 * 
 * RESPONSIBILITY: Complete posture assessment pipeline
 * Orchestrates AnalysisAgent, FeedbackAgent, UIAgent, and ChatAgent
 * to produce comprehensive posture evaluation
 * 
 * INPUT: Pose data from PoseAnalysisTool
 * OUTPUT: Complete evaluation (score, errors, visual data, chat message)
 * 
 * HACKATHON EXPLANATION:
 * "This tool takes raw keypoints and runs them through our AI pipeline
 * to give you a complete posture evaluation with score, visual feedback,
 * and actionable advice. It's the brain of our system."
 * 
 * CUSTOM LOGIC:
 * - Multi-agent orchestration
 * - Context-aware evaluation (exercise-specific rules)
 * - Real-time feedback generation
 * - Performance tracking and trends
 */

import AnalysisAgent from '../agents/AnalysisAgent';
import FeedbackAgent from '../agents/FeedbackAgent';
import UIAgent from '../agents/UIAgent';
import ChatAgent from '../agents/ChatAgent';

class PostureEvalTool {
  constructor() {
    this.name = 'PostureEvalTool';
    this.evaluationHistory = [];
    this.exerciseContext = null;
    this.performanceBaseline = null;
  }

  /**
   * MAIN FUNCTION: Complete posture evaluation
   * 
   * This is the core tool that screens call every frame
   */
  evaluatePosture(poseData, options = {}) {
    if (!poseData || !poseData.keypoints) {
      return this.getEmptyEvaluation();
    }

    const startTime = Date.now();

    // CUSTOM LOGIC 1: Analyze pose (angles, alignment, symmetry)
    const analysisData = AnalysisAgent.analyze(poseData);
    if (!analysisData) {
      return this.getEmptyEvaluation();
    }

    // CUSTOM LOGIC 2: Apply exercise-specific rules
    const contextualAnalysis = this.applyExerciseContext(
      analysisData,
      options.exerciseType || 'general'
    );

    // CUSTOM LOGIC 3: Generate feedback (score, errors, suggestions)
    const feedbackData = FeedbackAgent.evaluate(
      contextualAnalysis,
      options.exerciseType
    );

    // CUSTOM LOGIC 4: Generate visual overlay data
    const visualData = UIAgent.generateUIState(
      poseData,
      feedbackData,
      options.canvasWidth || 360,
      options.canvasHeight || 640
    );

    // CUSTOM LOGIC 5: Generate chat message
    const chatMessage = ChatAgent.generateMessage(
      feedbackData,
      options.exerciseType
    );

    // CUSTOM LOGIC 6: Build comprehensive evaluation
    const evaluation = {
      // Core data
      pose: poseData,
      analysis: contextualAnalysis,
      feedback: feedbackData,
      visual: visualData,
      chat: chatMessage,

      // Metadata
      exerciseType: options.exerciseType || 'general',
      timestamp: Date.now(),
      processingTime: Date.now() - startTime,

      // Performance tracking
      performance: this.trackPerformance(feedbackData)
    };

    // Store in history
    this.addToHistory(evaluation);

    return evaluation;
  }

  /**
   * CUSTOM LOGIC: Apply exercise-specific evaluation rules
   */
  applyExerciseContext(analysisData, exerciseType) {
    // Clone analysis data
    const contextual = { ...analysisData };

    switch (exerciseType) {
      case 'standing':
        // For standing exercises, emphasize vertical alignment
        contextual.focusAreas = ['alignment', 'stability'];
        contextual.criticalAngles = ['torsoTilt'];
        break;

      case 'squat':
        // For squats, check knee angles and hip alignment
        contextual.focusAreas = ['symmetry', 'angles'];
        contextual.criticalAngles = ['leftKnee', 'rightKnee'];
        break;

      case 'plank':
        // For planks, check torso straightness and arm angles
        contextual.focusAreas = ['alignment', 'angles'];
        contextual.criticalAngles = ['torsoTilt', 'leftElbow', 'rightElbow'];
        break;

      case 'lunge':
        // For lunges, check knee angles and balance
        contextual.focusAreas = ['symmetry', 'stability'];
        contextual.criticalAngles = ['leftKnee', 'rightKnee'];
        break;

      default:
        // General posture check
        contextual.focusAreas = ['alignment', 'symmetry', 'stability'];
        contextual.criticalAngles = [];
    }

    return contextual;
  }

  /**
   * CUSTOM LOGIC: Track performance over time
   */
  trackPerformance(feedbackData) {
    const history = this.evaluationHistory;
    
    if (history.length < 5) {
      return {
        trend: 'stable',
        consistency: 0,
        improvementRate: 0
      };
    }

    // Get recent scores
    const recentScores = history
      .slice(-10)
      .map(e => e.feedback.score);

    // Calculate consistency (lower variance = more consistent)
    const avgScore = recentScores.reduce((a, b) => a + b, 0) / recentScores.length;
    const variance = recentScores.reduce(
      (sum, score) => sum + Math.pow(score - avgScore, 2),
      0
    ) / recentScores.length;
    const consistency = Math.max(0, 100 - Math.sqrt(variance));

    // Calculate improvement rate
    const firstHalf = recentScores.slice(0, 5);
    const secondHalf = recentScores.slice(5);
    const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
    const improvementRate = secondAvg - firstAvg;

    return {
      trend: feedbackData.trend,
      consistency: Math.round(consistency),
      improvementRate: Math.round(improvementRate),
      currentScore: feedbackData.score,
      averageScore: Math.round(avgScore)
    };
  }

  /**
   * CUSTOM LOGIC: Set performance baseline for comparison
   */
  setBaseline(evaluation) {
    this.performanceBaseline = {
      score: evaluation.feedback.score,
      errorCount: evaluation.feedback.errors.length,
      timestamp: Date.now()
    };
    console.log('[PostureEvalTool] Baseline set:', this.performanceBaseline);
  }

  /**
   * CUSTOM LOGIC: Compare current performance to baseline
   */
  compareToBaseline(evaluation) {
    if (!this.performanceBaseline) {
      return null;
    }

    const scoreDiff = evaluation.feedback.score - this.performanceBaseline.score;
    const errorDiff = this.performanceBaseline.errorCount - 
                     evaluation.feedback.errors.length;

    return {
      scoreImprovement: scoreDiff,
      errorReduction: errorDiff,
      percentImprovement: Math.round(
        (scoreDiff / this.performanceBaseline.score) * 100
      ),
      message: this.getComparisonMessage(scoreDiff, errorDiff)
    };
  }

  /**
   * Generate comparison message
   */
  getComparisonMessage(scoreDiff, errorDiff) {
    if (scoreDiff > 10 && errorDiff > 0) {
      return 'Great improvement! Keep it up!';
    } else if (scoreDiff > 5) {
      return 'Good progress! You\'re getting better.';
    } else if (scoreDiff < -10) {
      return 'Try to maintain your baseline form.';
    } else {
      return 'Maintaining consistent form.';
    }
  }

  /**
   * CUSTOM LOGIC: Get specific insights for exercise type
   */
  getExerciseInsights(evaluation) {
    const { exerciseType, feedback, analysis } = evaluation;
    const insights = [];

    switch (exerciseType) {
      case 'squat':
        if (analysis.angles.leftKnee && analysis.angles.rightKnee) {
          const avgKneeAngle = (analysis.angles.leftKnee + analysis.angles.rightKnee) / 2;
          if (avgKneeAngle < 90) {
            insights.push('Deep squat detected - excellent depth!');
          } else if (avgKneeAngle > 120) {
            insights.push('Try going deeper in your squat');
          }
        }
        break;

      case 'plank':
        if (analysis.angles.torsoTilt !== undefined) {
          if (analysis.angles.torsoTilt < 5) {
            insights.push('Perfect straight line! Great core engagement.');
          } else if (analysis.angles.torsoTilt > 15) {
            insights.push('Your hips are sagging. Engage your core more.');
          }
        }
        break;

      case 'standing':
        if (analysis.alignment && analysis.alignment.aligned) {
          insights.push('Excellent posture! Shoulders and hips aligned.');
        }
        break;
    }

    return insights;
  }

  /**
   * Get summary statistics
   */
  getSummaryStats() {
    if (this.evaluationHistory.length === 0) {
      return null;
    }

    const scores = this.evaluationHistory.map(e => e.feedback.score);
    const errors = this.evaluationHistory.map(e => e.feedback.errors.length);

    return {
      totalEvaluations: this.evaluationHistory.length,
      averageScore: Math.round(
        scores.reduce((a, b) => a + b, 0) / scores.length
      ),
      bestScore: Math.max(...scores),
      worstScore: Math.min(...scores),
      averageErrors: Math.round(
        errors.reduce((a, b) => a + b, 0) / errors.length
      ),
      duration: Date.now() - this.evaluationHistory[0].timestamp
    };
  }

  /**
   * Add evaluation to history
   */
  addToHistory(evaluation) {
    this.evaluationHistory.push(evaluation);

    // Keep only last 100 evaluations for memory efficiency
    if (this.evaluationHistory.length > 100) {
      this.evaluationHistory.shift();
    }
  }

  /**
   * Get empty evaluation (when no pose detected)
   */
  getEmptyEvaluation() {
    return {
      pose: null,
      analysis: null,
      feedback: FeedbackAgent.getDefaultFeedback(),
      visual: UIAgent.generateUIState(null, null, 360, 640),
      chat: ChatAgent.getDefaultMessage(),
      exerciseType: 'general',
      timestamp: Date.now(),
      processingTime: 0,
      performance: null
    };
  }

  /**
   * Set exercise context
   */
  setExerciseContext(exerciseType, options = {}) {
    this.exerciseContext = {
      type: exerciseType,
      ...options
    };
    console.log('[PostureEvalTool] Context set:', exerciseType);
  }

  /**
   * Clear exercise context
   */
  clearExerciseContext() {
    this.exerciseContext = null;
  }

  /**
   * Reset tool state
   */
  reset() {
    this.evaluationHistory = [];
    this.performanceBaseline = null;
    this.exerciseContext = null;
    FeedbackAgent.reset();
    ChatAgent.clearHistory();
    console.log('[PostureEvalTool] Reset');
  }

  /**
   * Get tool status
   */
  getStatus() {
    return {
      evaluationCount: this.evaluationHistory.length,
      hasBaseline: !!this.performanceBaseline,
      exerciseContext: this.exerciseContext?.type || null,
      summaryStats: this.getSummaryStats()
    };
  }
}

export default new PostureEvalTool();