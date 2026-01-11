/**
 * SCORE DISPLAY COMPONENT
 * 
 * Shows current posture score with color-coded visual feedback
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ScoreDisplay({ score, grade }) {
  const getScoreColor = (score) => {
    if (score >= 80) return '#4ECDC4';
    if (score >= 60) return '#F9CA24';
    return '#FF6B6B';
  };

  const getGradeEmoji = (grade) => {
    if (grade === 'A') return '🏆';
    if (grade === 'B') return '⭐';
    if (grade === 'C') return '👍';
    if (grade === 'D') return '💪';
    return '📊';
  };

  return (
    <View style={[styles.container, { backgroundColor: `${getScoreColor(score)}20` }]}>
      <Text style={styles.emoji}>{getGradeEmoji(grade)}</Text>
      <View style={styles.textContainer}>
        <Text style={[styles.score, { color: getScoreColor(score) }]}>
          {score}
        </Text>
        <Text style={styles.label}>Score</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(26, 31, 58, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  emoji: {
    fontSize: 20,
    marginRight: 8,
  },
  textContainer: {
    alignItems: 'center',
  },
  score: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  label: {
    fontSize: 10,
    color: '#8B9DC3',
  },
});