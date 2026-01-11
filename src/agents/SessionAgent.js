/**
 * AGENT 6: Session Agent
 * 
 * RESPONSIBILITY: Manages exercise sessions, tracks data, and handles local storage
 * 
 * INPUTS: Real-time feedback during session
 * OUTPUTS: Session summary, historical data, next-step suggestions
 * 
 * HACKATHON EXPLANATION:
 * "This agent keeps track of your progress and saves your workout history"
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

class SessionAgent {
  constructor() {
    this.name = 'SessionAgent';
    this.currentSession = null;
    this.storageKey = '@kinetiqai_sessions';
  }

  /**
   * Start a new session
   */
  startSession(exerciseType = 'general') {
    this.currentSession = {
      id: this.generateSessionId(),
      exerciseType,
      startTime: Date.now(),
      endTime: null,
      duration: 0,
      
      // Performance tracking
      scores: [],
      averageScore: 0,
      bestScore: 0,
      worstScore: 0,
      
      // Error tracking
      totalErrors: 0,
      errorBreakdown: {},
      
      // Session status
      completed: false,
      
      // Metadata
      date: new Date().toISOString()
    };

    console.log('[SessionAgent] Session started:', this.currentSession.id);
    return this.currentSession.id;
  }

  /**
   * Update session with real-time feedback
   */
  updateSession(feedbackData) {
    if (!this.currentSession) {
      console.warn('[SessionAgent] No active session');
      return;
    }

    if (!feedbackData) return;

    // Track scores
    this.currentSession.scores.push(feedbackData.score);
    
    // Update best/worst scores
    this.currentSession.bestScore = Math.max(
      this.currentSession.bestScore,
      feedbackData.score
    );
    
    if (this.currentSession.worstScore === 0) {
      this.currentSession.worstScore = feedbackData.score;
    } else {
      this.currentSession.worstScore = Math.min(
        this.currentSession.worstScore,
        feedbackData.score
      );
    }

    // Track errors
    if (feedbackData.errors) {
      this.currentSession.totalErrors += feedbackData.errors.length;
      
      feedbackData.errors.forEach(error => {
        const errorType = error.type;
        if (!this.currentSession.errorBreakdown[errorType]) {
          this.currentSession.errorBreakdown[errorType] = 0;
        }
        this.currentSession.errorBreakdown[errorType]++;
      });
    }

    // Calculate running average
    const scores = this.currentSession.scores;
    this.currentSession.averageScore = Math.round(
      scores.reduce((a, b) => a + b, 0) / scores.length
    );
  }

  /**
   * End current session
   */
  async endSession() {
    if (!this.currentSession) {
      console.warn('[SessionAgent] No active session to end');
      return null;
    }

    // Finalize session data
    this.currentSession.endTime = Date.now();
    this.currentSession.duration = Math.round(
      (this.currentSession.endTime - this.currentSession.startTime) / 1000
    ); // Duration in seconds
    this.currentSession.completed = true;

    // Generate summary
    const summary = this.generateSummary();

    // Save to local storage
    await this.saveSession(this.currentSession);

    // Clear current session
    const completedSession = this.currentSession;
    this.currentSession = null;

    console.log('[SessionAgent] Session ended:', completedSession.id);
    return { session: completedSession, summary };
  }

  /**
   * Generate session summary
   */
  generateSummary() {
    if (!this.currentSession) return null;

    const session = this.currentSession;
    
    // Find most common error
    let mostCommonError = null;
    let maxCount = 0;
    
    Object.entries(session.errorBreakdown).forEach(([errorType, count]) => {
      if (count > maxCount) {
        maxCount = count;
        mostCommonError = errorType;
      }
    });

    // Generate insights
    const insights = this.generateInsights(session);

    return {
      duration: session.duration,
      averageScore: session.averageScore,
      bestScore: session.bestScore,
      totalErrors: session.totalErrors,
      mostCommonError: mostCommonError ? this.formatErrorType(mostCommonError) : 'None',
      improvement: this.calculateImprovement(session),
      insights,
      nextSteps: this.generateNextSteps(session)
    };
  }

  /**
   * Generate insights from session data
   */
  generateInsights(session) {
    const insights = [];

    // Score-based insights
    if (session.averageScore >= 85) {
      insights.push('Excellent session! Your form is very consistent.');
    } else if (session.averageScore >= 70) {
      insights.push('Good session! Keep working on the small details.');
    } else if (session.averageScore >= 50) {
      insights.push('Decent effort! Focus on the key corrections.');
    } else {
      insights.push('Keep practicing! Form improves with repetition.');
    }

    // Improvement trend
    const improvement = this.calculateImprovement(session);
    if (improvement > 10) {
      insights.push('Great progress! You improved during this session.');
    } else if (improvement < -10) {
      insights.push('You seemed to tire toward the end. Take breaks!');
    }

    // Error-based insights
    if (session.totalErrors === 0) {
      insights.push('Perfect form! No errors detected.');
    } else if (session.totalErrors < 5) {
      insights.push('Very few errors. You have good body awareness.');
    }

    return insights;
  }

  /**
   * Calculate improvement within session
   */
  calculateImprovement(session) {
    const scores = session.scores;
    if (scores.length < 5) return 0;

    const firstHalf = scores.slice(0, Math.floor(scores.length / 2));
    const secondHalf = scores.slice(Math.floor(scores.length / 2));

    const firstAvg = firstHalf.reduce((a, b) => a + b, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((a, b) => a + b, 0) / secondHalf.length;

    return Math.round(secondAvg - firstAvg);
  }

  /**
   * Generate next step suggestions
   */
  generateNextSteps(session) {
    const steps = [];

    if (session.averageScore >= 85) {
      steps.push('Try a more challenging exercise');
      steps.push('Increase duration or repetitions');
    } else if (session.totalErrors > 10) {
      steps.push('Review common mistakes');
      steps.push('Practice slowly to build muscle memory');
    } else {
      steps.push('Repeat this exercise to improve consistency');
      steps.push('Focus on maintaining good form');
    }

    return steps;
  }

  /**
   * Save session to local storage
   */
  async saveSession(session) {
    try {
      // Get existing sessions
      const existingSessions = await this.getAllSessions();
      
      // Add new session
      existingSessions.push(session);
      
      // Keep only last 50 sessions
      const recentSessions = existingSessions.slice(-50);
      
      // Save to storage
      await AsyncStorage.setItem(
        this.storageKey,
        JSON.stringify(recentSessions)
      );
      
      console.log('[SessionAgent] Session saved successfully');
      return true;
      
    } catch (error) {
      console.error('[SessionAgent] Save failed:', error);
      return false;
    }
  }

  /**
   * Get all saved sessions
   */
  async getAllSessions() {
    try {
      const data = await AsyncStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('[SessionAgent] Load failed:', error);
      return [];
    }
  }

  /**
   * Get session by ID
   */
  async getSession(sessionId) {
    const sessions = await this.getAllSessions();
    return sessions.find(s => s.id === sessionId);
  }

  /**
   * Delete session
   */
  async deleteSession(sessionId) {
    try {
      const sessions = await this.getAllSessions();
      const filtered = sessions.filter(s => s.id !== sessionId);
      
      await AsyncStorage.setItem(
        this.storageKey,
        JSON.stringify(filtered)
      );
      
      return true;
    } catch (error) {
      console.error('[SessionAgent] Delete failed:', error);
      return false;
    }
  }

  /**
   * Clear all sessions
   */
  async clearAllSessions() {
    try {
      await AsyncStorage.removeItem(this.storageKey);
      return true;
    } catch (error) {
      console.error('[SessionAgent] Clear failed:', error);
      return false;
    }
  }

  /**
   * Generate unique session ID
   */
  generateSessionId() {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Format error type for display
   */
  formatErrorType(errorType) {
    return errorType
      .toLowerCase()
      .replace(/_/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase());
  }

  /**
   * Get current session data
   */
  getCurrentSession() {
    return this.currentSession;
  }

  /**
   * Check if session is active
   */
  isSessionActive() {
    return this.currentSession !== null;
  }
}

export default new SessionAgent();