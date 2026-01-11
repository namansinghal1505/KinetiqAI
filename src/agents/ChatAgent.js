/**
 * AGENT 5: Chat Agent
 * 
 * RESPONSIBILITY: Generates contextual, non-medical explanations of posture issues
 * 
 * INPUTS: Feedback data (errors, score, suggestions)
 * OUTPUTS: Short, actionable text messages
 * 
 * HACKATHON EXPLANATION:
 * "This agent translates technical errors into simple advice anyone can understand"
 * 
 * NOTE: This uses rule-based logic, NOT an AI API
 * For hackathon demo, this is sufficient and more reliable
 */

class ChatAgent {
  constructor() {
    this.name = 'ChatAgent';
    this.messageHistory = [];
    this.lastMessageTime = 0;
    this.messageCooldown = 3000; // 3 seconds between messages
  }

  /**
   * Generate contextual message based on feedback
   */
  generateMessage(feedbackData, exerciseType = 'general') {
    if (!feedbackData) {
      return this.getDefaultMessage();
    }

    const now = Date.now();
    
    // Prevent message spam
    if (now - this.lastMessageTime < this.messageCooldown) {
      return null;
    }

    let message = null;

    // Prioritize based on severity
    if (feedbackData.severity === 'high') {
      message = this.getHighSeverityMessage(feedbackData);
    } else if (feedbackData.errors.length > 0) {
      message = this.getErrorMessage(feedbackData);
    } else if (feedbackData.score >= 90) {
      message = this.getExcellentMessage(feedbackData);
    } else if (feedbackData.score >= 70) {
      message = this.getGoodMessage(feedbackData);
    } else {
      message = this.getImprovementMessage(feedbackData);
    }

    if (message) {
      this.addToHistory(message);
      this.lastMessageTime = now;
    }

    return message;
  }

  /**
   * High severity error messages
   */
  getHighSeverityMessage(feedbackData) {
    const highErrors = feedbackData.errors.filter(e => e.severity === 'high');
    
    if (highErrors.length === 0) {
      return null;
    }

    const error = highErrors[0];
    
    const messages = {
      'UNSTABLE_POSE': {
        text: 'Move closer to the camera so I can see you better.',
        tone: 'helpful',
        icon: '📍'
      },
      'TORSO_LEAN': {
        text: 'You\'re leaning too much. Stand up straight and engage your core.',
        tone: 'corrective',
        icon: '⚠️'
      }
    };

    return messages[error.type] || this.getGenericMessage('high');
  }

  /**
   * Error-specific messages
   */
  getErrorMessage(feedbackData) {
    const error = feedbackData.errors[0]; // Focus on first error
    
    const messages = {
      'SHOULDER_MISALIGNMENT': {
        text: 'Your shoulders aren\'t level. Relax and adjust.',
        tone: 'gentle',
        icon: '👤'
      },
      'HIP_MISALIGNMENT': {
        text: 'Balance your weight evenly on both feet.',
        tone: 'instructive',
        icon: '⚖️'
      },
      'BODY_ASYMMETRY': {
        text: 'Try to center your body. You\'re leaning to one side.',
        tone: 'gentle',
        icon: '↔️'
      },
      'KNEE_ASYMMETRY': {
        text: 'Bend both knees at the same angle.',
        tone: 'instructive',
        icon: '🦵'
      },
      'ELBOW_ASYMMETRY': {
        text: 'Keep both arms at the same angle.',
        tone: 'instructive',
        icon: '💪'
      }
    };

    return messages[error.type] || this.getGenericMessage('medium');
  }

  /**
   * Excellent performance messages
   */
  getExcellentMessage(feedbackData) {
    const messages = [
      {
        text: 'Perfect form! Keep it up!',
        tone: 'encouraging',
        icon: '🎯'
      },
      {
        text: 'Excellent posture! You\'re doing great!',
        tone: 'praise',
        icon: '⭐'
      },
      {
        text: 'Great job! Your form is spot on!',
        tone: 'enthusiastic',
        icon: '✨'
      }
    ];

    return this.getRandomMessage(messages);
  }

  /**
   * Good performance messages
   */
  getGoodMessage(feedbackData) {
    const messages = [
      {
        text: 'Good form! Just a few small adjustments needed.',
        tone: 'positive',
        icon: '👍'
      },
      {
        text: 'You\'re doing well! Keep focusing on alignment.',
        tone: 'encouraging',
        icon: '💚'
      }
    ];

    return this.getRandomMessage(messages);
  }

  /**
   * Improvement needed messages
   */
  getImprovementMessage(feedbackData) {
    if (feedbackData.suggestions.length > 0) {
      return {
        text: feedbackData.suggestions[0],
        tone: 'helpful',
        icon: '💡'
      };
    }

    return {
      text: 'Take your time and focus on proper form.',
      tone: 'patient',
      icon: '🎯'
    };
  }

  /**
   * Generic fallback messages
   */
  getGenericMessage(severity) {
    const messages = {
      high: {
        text: 'Please adjust your position.',
        tone: 'neutral',
        icon: '⚠️'
      },
      medium: {
        text: 'Small adjustment needed. You\'re almost there!',
        tone: 'encouraging',
        icon: '💪'
      },
      low: {
        text: 'Good effort! Keep practicing.',
        tone: 'supportive',
        icon: '👍'
      }
    };

    return messages[severity] || messages.medium;
  }

  /**
   * Default message when starting
   */
  getDefaultMessage() {
    return {
      text: 'Position yourself in front of the camera to begin.',
      tone: 'instructive',
      icon: '📸'
    };
  }

  /**
   * Get random message from array
   */
  getRandomMessage(messages) {
    const index = Math.floor(Math.random() * messages.length);
    return messages[index];
  }

  /**
   * Add message to history
   */
  addToHistory(message) {
    this.messageHistory.push({
      ...message,
      timestamp: Date.now()
    });

    // Keep only last 10 messages
    if (this.messageHistory.length > 10) {
      this.messageHistory.shift();
    }
  }

  /**
   * Get message history
   */
  getHistory() {
    return this.messageHistory;
  }

  /**
   * Clear message history
   */
  clearHistory() {
    this.messageHistory = [];
    this.lastMessageTime = 0;
  }

  /**
   * Format message for display
   */
  formatMessage(message) {
    if (!message) return '';
    
    return `${message.icon} ${message.text}`;
  }
}

export default new ChatAgent();