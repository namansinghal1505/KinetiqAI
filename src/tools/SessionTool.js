/**
 * TOOL 3: Session Management Tool
 * 
 * RESPONSIBILITY: Complete session lifecycle management
 * Orchestrates SessionAgent with real-time updates and advanced analytics
 * 
 * INPUT: Evaluation data from PostureEvalTool
 * OUTPUT: Session control, progress tracking, and historical insights
 * 
 * HACKATHON EXPLANATION:
 * "This tool manages your workout sessions from start to finish.
 * It tracks every evaluation, generates insights, and saves your history
 * locally on your phone—no cloud, no privacy concerns."
 * 
 * CUSTOM LOGIC:
 * - Real-time progress tracking
 * - Advanced session analytics
 * - Goal-based feedback
 * - Historical trend analysis
 * - Privacy-preserving local storage
 */

import SessionAgent from '../agents/SessionAgent';
import AsyncStorage from '@react-native-async-storage/async-storage';

class SessionTool {
  constructor() {
    this.name = 'SessionTool';
    this.currentSessionId = null;
    this.realTimeMetrics = null;
    this.goals = {};
    this.milestones = [];
  }

  /**
   * MAIN FUNCTION: Start new session with goals
   */
  async startSession(options = {}) {
    const {
      exerciseType = 'general',
      targetDuration = 300, // 5 minutes default
      targetScore = 80,
      customGoals = {}
    } = options;

    // Start session in SessionAgent
    const sessionId = SessionAgent.startSession(exerciseType);
    this.currentSessionId = sessionId;

    // CUSTOM LOGIC 1: Initialize real-time metrics
    this.realTimeMetrics = {
      startTime: Date.now(),
      elapsedTime: 0,
      evaluationCount: 0,
      currentScore: 0,
      peakScore: 0,
      averageScore: 0,
      totalErrors: 0,
      errorTypes: {},
      scoreHistory: [],
      
      // Goal tracking
      targetDuration,
      targetScore,
      goalsMet: {
        duration: false,
        score: false,
        consistency: false
      }
    };

    // CUSTOM LOGIC 2: Set custom goals
    this.goals = {
      duration: targetDuration,
      score: targetScore,
      maxErrors: customGoals.maxErrors || 10,
      minConsistency: customGoals.minConsistency || 70,
      ...customGoals
    };

    // CUSTOM LOGIC 3: Initialize milestone tracking
    this.milestones = [
      { id: 'first_eval', name: 'First evaluation', completed: false },
      { id: 'score_50', name: 'Score above 50', completed: false },
      { id: 'score_70', name: 'Score above 70', completed: false },
      { id: 'score_90', name: 'Score above 90', completed: false },
      { id: 'no_errors', name: 'Zero errors', completed: false },
      { id: 'one_minute', name: '1 minute completed', completed: false },
      { id: 'five_minutes', name: '5 minutes completed', completed: false }
    ];

    console.log('[SessionTool] Session started:', sessionId);
    
    return {
      sessionId,
      exerciseType,
      goals: this.goals,
      startTime: this.realTimeMetrics.startTime
    };
  }

  /**
   * MAIN FUNCTION: Update session with new evaluation
   */
  updateSession(evaluation) {
    if (!this.currentSessionId || !evaluation) {
      console.warn('[SessionTool] No active session or invalid evaluation');
      return null;
    }

    // Update SessionAgent
    SessionAgent.updateSession(evaluation.feedback);

    // CUSTOM LOGIC 1: Update real-time metrics
    this.updateRealTimeMetrics(evaluation);

    // CUSTOM LOGIC 2: Check milestones
    const newMilestones = this.checkMilestones();

    // CUSTOM LOGIC 3: Check goals progress
    const goalsProgress = this.checkGoalsProgress();

    // CUSTOM LOGIC 4: Generate real-time insights
    const insights = this.generateRealTimeInsights();

    return {
      metrics: this.realTimeMetrics,
      milestones: newMilestones,
      goalsProgress,
      insights,
      sessionId: this.currentSessionId
    };
  }

  /**
   * CUSTOM LOGIC: Update real-time metrics
   */
  updateRealTimeMetrics(evaluation) {
    const metrics = this.realTimeMetrics;
    
    // Update elapsed time
    metrics.elapsedTime = Math.round(
      (Date.now() - metrics.startTime) / 1000
    );

    // Update evaluation count
    metrics.evaluationCount++;

    // Update scores
    const score = evaluation.feedback.score;
    metrics.currentScore = score;
    metrics.peakScore = Math.max(metrics.peakScore, score);
    metrics.scoreHistory.push(score);

    // Recalculate average score
    metrics.averageScore = Math.round(
      metrics.scoreHistory.reduce((a, b) => a + b, 0) / 
      metrics.scoreHistory.length
    );

    // Update errors
    const errorCount = evaluation.feedback.errors.length;
    metrics.totalErrors += errorCount;

    // Track error types
    evaluation.feedback.errors.forEach(error => {
      const type = error.type;
      metrics.errorTypes[type] = (metrics.errorTypes[type] || 0) + 1;
    });

    // Check goal completion
    metrics.goalsMet.duration = metrics.elapsedTime >= this.goals.duration;
    metrics.goalsMet.score = metrics.averageScore >= this.goals.score;
    metrics.goalsMet.consistency = this.calculateConsistency() >= this.goals.minConsistency;
  }

  /**
   * CUSTOM LOGIC: Calculate score consistency
   */
  calculateConsistency() {
    const scores = this.realTimeMetrics.scoreHistory;
    if (scores.length < 3) return 0;

    // Calculate variance
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    const variance = scores.reduce(
      (sum, score) => sum + Math.pow(score - avg, 2),
      0
    ) / scores.length;
    
    // Convert to consistency score (0-100)
    // Lower variance = higher consistency
    return Math.max(0, 100 - Math.sqrt(variance));
  }

  /**
   * CUSTOM LOGIC: Check and update milestones
   */
  checkMilestones() {
    const newMilestones = [];
    const metrics = this.realTimeMetrics;

    this.milestones.forEach(milestone => {
      if (milestone.completed) return;

      let completed = false;

      switch (milestone.id) {
        case 'first_eval':
          completed = metrics.evaluationCount >= 1;
          break;
        case 'score_50':
          completed = metrics.peakScore >= 50;
          break;
        case 'score_70':
          completed = metrics.peakScore >= 70;
          break;
        case 'score_90':
          completed = metrics.peakScore >= 90;
          break;
        case 'no_errors':
          completed = metrics.currentScore === 100;
          break;
        case 'one_minute':
          completed = metrics.elapsedTime >= 60;
          break;
        case 'five_minutes':
          completed = metrics.elapsedTime >= 300;
          break;
      }

      if (completed && !milestone.completed) {
        milestone.completed = true;
        milestone.completedAt = Date.now();
        newMilestones.push(milestone);
        console.log('[SessionTool] Milestone achieved:', milestone.name);
      }
    });

    return newMilestones;
  }

  /**
   * CUSTOM LOGIC: Calculate goals progress percentage
   */
  checkGoalsProgress() {
    const metrics = this.realTimeMetrics;
    const goals = this.goals;

    return {
      duration: {
        current: metrics.elapsedTime,
        target: goals.duration,
        progress: Math.min(100, (metrics.elapsedTime / goals.duration) * 100),
        met: metrics.goalsMet.duration
      },
      score: {
        current: metrics.averageScore,
        target: goals.score,
        progress: Math.min(100, (metrics.averageScore / goals.score) * 100),
        met: metrics.goalsMet.score
      },
      consistency: {
        current: this.calculateConsistency(),
        target: goals.minConsistency,
        progress: Math.min(100, (this.calculateConsistency() / goals.minConsistency) * 100),
        met: metrics.goalsMet.consistency
      },
      overall: this.calculateOverallProgress()
    };
  }

  /**
   * Calculate overall progress
   */
  calculateOverallProgress() {
    const met = this.realTimeMetrics.goalsMet;
    const total = Object.keys(met).length;
    const completed = Object.values(met).filter(v => v).length;
    return Math.round((completed / total) * 100);
  }

  /**
   * CUSTOM LOGIC: Generate real-time insights
   */
  generateRealTimeInsights() {
    const metrics = this.realTimeMetrics;
    const insights = [];

    // Performance insights
    if (metrics.evaluationCount > 10) {
      const recent = metrics.scoreHistory.slice(-5);
      const earlier = metrics.scoreHistory.slice(-10, -5);
      
      const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
      const earlierAvg = earlier.reduce((a, b) => a + b, 0) / earlier.length;

      if (recentAvg > earlierAvg + 10) {
        insights.push({
          type: 'positive',
          message: 'You\'re improving! Keep it up!',
          icon: '📈'
        });
      } else if (recentAvg < earlierAvg - 10) {
        insights.push({
          type: 'warning',
          message: 'Take a break if you\'re getting tired',
          icon: '⏸️'
        });
      }
    }

    // Error pattern insights
    const errorTypes = Object.entries(metrics.errorTypes);
    if (errorTypes.length > 0) {
      const [mostCommon, count] = errorTypes.reduce((a, b) => 
        b[1] > a[1] ? b : a
      );
      
      if (count >= 3) {
        insights.push({
          type: 'tip',
          message: `Focus on: ${this.formatErrorType(mostCommon)}`,
          icon: '💡'
        });
      }
    }

    // Goal insights
    const progress = this.checkGoalsProgress();
    if (progress.overall >= 80) {
      insights.push({
        type: 'achievement',
        message: 'Almost at your goals! Great work!',
        icon: '🎯'
      });
    }

    return insights;
  }

  /**
   * MAIN FUNCTION: End session and save
   */
  async endSession() {
    if (!this.currentSessionId) {
      console.warn('[SessionTool] No active session');
      return null;
    }

    // End session in SessionAgent
    const result = await SessionAgent.endSession();

    if (!result) {
      return null;
    }

    // CUSTOM LOGIC 1: Enhance summary with our metrics
    const enhancedSummary = {
      ...result.summary,
      realTimeMetrics: this.realTimeMetrics,
      goalsProgress: this.checkGoalsProgress(),
      milestonesAchieved: this.milestones.filter(m => m.completed),
      performanceGrade: this.calculatePerformanceGrade()
    };

    // CUSTOM LOGIC 2: Generate recommendations
    const recommendations = await this.generateRecommendations(result.session);

    // Reset tool state
    this.currentSessionId = null;
    this.realTimeMetrics = null;
    this.goals = {};
    this.milestones = [];

    console.log('[SessionTool] Session ended');

    return {
      session: result.session,
      summary: enhancedSummary,
      recommendations
    };
  }

  /**
   * CUSTOM LOGIC: Calculate performance grade
   */
  calculatePerformanceGrade() {
    const metrics = this.realTimeMetrics;
    let points = 0;

    // Score points (0-40)
    points += Math.min(40, metrics.averageScore * 0.4);

    // Consistency points (0-30)
    points += Math.min(30, this.calculateConsistency() * 0.3);

    // Improvement points (0-30)
    const scores = metrics.scoreHistory;
    if (scores.length >= 10) {
      const firstHalf = scores.slice(0, Math.floor(scores.length / 2));
      const secondHalf = scores.slice(Math.floor(scores.length / 2));
      const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
      const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;
      const improvement = secondAvg - firstAvg;
      points += Math.min(30, Math.max(0, improvement));
    }

    // Convert to letter grade
    if (points >= 90) return 'A+';
    if (points >= 85) return 'A';
    if (points >= 80) return 'A-';
    if (points >= 75) return 'B+';
    if (points >= 70) return 'B';
    if (points >= 65) return 'B-';
    if (points >= 60) return 'C+';
    if (points >= 55) return 'C';
    return 'D';
  }

  /**
   * CUSTOM LOGIC: Generate personalized recommendations
   */
  async generateRecommendations(session) {
    const recommendations = [];

    // Based on average score
    if (session.averageScore >= 85) {
      recommendations.push({
        type: 'challenge',
        title: 'Try Advanced Exercises',
        description: 'You\'ve mastered this! Ready for the next level?'
      });
    } else if (session.averageScore < 60) {
      recommendations.push({
        type: 'practice',
        title: 'Keep Practicing',
        description: 'Repeat this exercise to build muscle memory'
      });
    }

    // Based on common errors
    if (session.mostCommonError) {
      recommendations.push({
        type: 'focus',
        title: 'Focus Area',
        description: `Work on: ${session.mostCommonError}`
      });
    }

    // Based on duration
    if (session.duration < 120) {
      recommendations.push({
        type: 'duration',
        title: 'Extend Your Sessions',
        description: 'Try for at least 3-5 minutes for better results'
      });
    }

    return recommendations;
  }

  /**
   * Get all historical sessions
   */
  async getHistory(limit = 10) {
    const sessions = await SessionAgent.getAllSessions();
    return sessions.slice(-limit).reverse(); // Most recent first
  }

  /**
   * CUSTOM LOGIC: Analyze historical trends
   */
  async analyzeTrends() {
    const sessions = await SessionAgent.getAllSessions();
    
    if (sessions.length < 3) {
      return null;
    }

    const scores = sessions.map(s => s.averageScore);
    const durations = sessions.map(s => s.duration);

    return {
      totalSessions: sessions.length,
      averageScore: Math.round(
        scores.reduce((a, b) => a + b, 0) / scores.length
      ),
      bestScore: Math.max(...scores),
      averageDuration: Math.round(
        durations.reduce((a, b) => a + b, 0) / durations.length
      ),
      trend: this.calculateHistoricalTrend(scores),
      lastSession: sessions[sessions.length - 1].date
    };
  }

  /**
   * Calculate trend from historical scores
   */
  calculateHistoricalTrend(scores) {
    if (scores.length < 3) return 'insufficient_data';

    const recent = scores.slice(-3);
    const earlier = scores.slice(-6, -3);

    if (earlier.length === 0) return 'stable';

    const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
    const earlierAvg = earlier.reduce((a, b) => a + b, 0) / earlier.length;

    if (recentAvg > earlierAvg + 5) return 'improving';
    if (recentAvg < earlierAvg - 5) return 'declining';
    return 'stable';
  }

  /**
   * Format error type
   */
  formatErrorType(errorType) {
    return errorType
      .toLowerCase()
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
  }

  /**
   * Get current session metrics
   */
  getCurrentMetrics() {
    return this.realTimeMetrics;
  }

  /**
   * Check if session is active
   */
  isActive() {
    return this.currentSessionId !== null;
  }

  /**
   * Get tool status
   */
  getStatus() {
    return {
      active: this.isActive(),
      sessionId: this.currentSessionId,
      elapsedTime: this.realTimeMetrics?.elapsedTime || 0,
      currentScore: this.realTimeMetrics?.currentScore || 0
    };
  }
}

export default new SessionTool();