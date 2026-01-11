/**
 * SESSION SUMMARY SCREEN
 * 
 * Shows detailed results after completing a session
 * 
 * FEATURES:
 * - Performance grade
 * - Key metrics
 * - Milestones achieved
 * - Personalized insights
 * - Recommendations
 * - Goal progress
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar
} from 'react-native';

export default function SessionSummaryScreen({ route, navigation }) {
  const { session, summary, recommendations } = route.params || {};

  if (!session || !summary) {
    navigation.replace('Home');
    return null;
  }

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#4ECDC4';
    if (score >= 60) return '#F9CA24';
    return '#FF6B6B';
  };

  const getGradeEmoji = (grade) => {
    if (grade === 'A+' || grade === 'A') return '🏆';
    if (grade === 'A-' || grade === 'B+' || grade === 'B') return '⭐';
    if (grade === 'B-' || grade === 'C+') return '👍';
    return '💪';
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Session Complete!</Text>
          <Text style={styles.subtitle}>
            {session.exerciseType.charAt(0).toUpperCase() + 
             session.exerciseType.slice(1)} Exercise
          </Text>
        </View>

        {/* Performance Grade */}
        <View style={styles.gradeCard}>
          <Text style={styles.gradeEmoji}>
            {getGradeEmoji(summary.performanceGrade)}
          </Text>
          <Text style={styles.gradeText}>Grade: {summary.performanceGrade}</Text>
          <Text style={styles.gradeSubtext}>Performance Rating</Text>
        </View>

        {/* Key Metrics */}
        <View style={styles.metricsCard}>
          <Text style={styles.cardTitle}>Session Stats</Text>
          
          <View style={styles.metricRow}>
            <View style={styles.metricItem}>
              <Text style={[styles.metricValue, { color: getScoreColor(summary.averageScore) }]}>
                {summary.averageScore}
              </Text>
              <Text style={styles.metricLabel}>Average Score</Text>
            </View>

            <View style={styles.metricItem}>
              <Text style={[styles.metricValue, { color: '#4ECDC4' }]}>
                {summary.bestScore}
              </Text>
              <Text style={styles.metricLabel}>Best Score</Text>
            </View>

            <View style={styles.metricItem}>
              <Text style={[styles.metricValue, { color: '#8B9DC3' }]}>
                {formatDuration(summary.duration)}
              </Text>
              <Text style={styles.metricLabel}>Duration</Text>
            </View>
          </View>

          <View style={styles.metricRow}>
            <View style={styles.metricItem}>
              <Text style={styles.metricValue}>
                {summary.totalErrors}
              </Text>
              <Text style={styles.metricLabel}>Total Errors</Text>
            </View>

            <View style={styles.metricItem}>
              <Text style={styles.metricValue}>
                {summary.improvement > 0 ? '+' : ''}{summary.improvement}
              </Text>
              <Text style={styles.metricLabel}>Improvement</Text>
            </View>

            <View style={styles.metricItem}>
              <Text style={styles.metricValue}>
                {summary.mostCommonError !== 'None' ? '⚠️' : '✅'}
              </Text>
              <Text style={styles.metricLabel}>
                {summary.mostCommonError !== 'None' ? 'Had Errors' : 'Perfect!'}
              </Text>
            </View>
          </View>
        </View>

        {/* Milestones */}
        {summary.milestonesAchieved && summary.milestonesAchieved.length > 0 && (
          <View style={styles.milestonesCard}>
            <Text style={styles.cardTitle}>🎉 Milestones Achieved</Text>
            {summary.milestonesAchieved.map((milestone, index) => (
              <View key={index} style={styles.milestoneItem}>
                <Text style={styles.milestoneIcon}>✨</Text>
                <Text style={styles.milestoneText}>{milestone.name}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Goals Progress */}
        {summary.goalsProgress && (
          <View style={styles.goalsCard}>
            <Text style={styles.cardTitle}>Goal Progress</Text>
            
            {/* Duration Goal */}
            <View style={styles.goalItem}>
              <View style={styles.goalHeader}>
                <Text style={styles.goalLabel}>Duration</Text>
                <Text style={styles.goalStatus}>
                  {summary.goalsProgress.duration.met ? '✅' : '⏳'}
                </Text>
              </View>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill,
                    { width: `${Math.min(100, summary.goalsProgress.duration.progress)}%` }
                  ]} 
                />
              </View>
            </View>

            {/* Score Goal */}
            <View style={styles.goalItem}>
              <View style={styles.goalHeader}>
                <Text style={styles.goalLabel}>Average Score</Text>
                <Text style={styles.goalStatus}>
                  {summary.goalsProgress.score.met ? '✅' : '⏳'}
                </Text>
              </View>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill,
                    { width: `${Math.min(100, summary.goalsProgress.score.progress)}%` }
                  ]} 
                />
              </View>
            </View>

            {/* Consistency Goal */}
            <View style={styles.goalItem}>
              <View style={styles.goalHeader}>
                <Text style={styles.goalLabel}>Consistency</Text>
                <Text style={styles.goalStatus}>
                  {summary.goalsProgress.consistency.met ? '✅' : '⏳'}
                </Text>
              </View>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill,
                    { width: `${Math.min(100, summary.goalsProgress.consistency.progress)}%` }
                  ]} 
                />
              </View>
            </View>
          </View>
        )}

        {/* Insights */}
        {summary.insights && summary.insights.length > 0 && (
          <View style={styles.insightsCard}>
            <Text style={styles.cardTitle}>💡 Insights</Text>
            {summary.insights.map((insight, index) => (
              <Text key={index} style={styles.insightText}>
                • {insight}
              </Text>
            ))}
          </View>
        )}

        {/* Recommendations */}
        {recommendations && recommendations.length > 0 && (
          <View style={styles.recommendationsCard}>
            <Text style={styles.cardTitle}>Next Steps</Text>
            {recommendations.map((rec, index) => (
              <View key={index} style={styles.recommendationItem}>
                <Text style={styles.recTitle}>{rec.title}</Text>
                <Text style={styles.recDescription}>{rec.description}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, styles.primaryAction]}
            onPress={() => navigation.navigate('Exercise', { 
              exerciseType: session.exerciseType 
            })}
          >
            <Text style={styles.actionButtonText}>Try Again</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.secondaryAction]}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={[styles.actionButtonText, { color: '#4ECDC4' }]}>
              Back to Home
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E27',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#8B9DC3',
  },
  gradeCard: {
    backgroundColor: '#1A1F3A',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2A3F5F',
  },
  gradeEmoji: {
    fontSize: 64,
    marginBottom: 15,
  },
  gradeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4ECDC4',
    marginBottom: 5,
  },
  gradeSubtext: {
    fontSize: 14,
    color: '#8B9DC3',
  },
  metricsCard: {
    backgroundColor: '#1A1F3A',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2A3F5F',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  metricItem: {
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  metricLabel: {
    fontSize: 12,
    color: '#8B9DC3',
    textAlign: 'center',
  },
  milestonesCard: {
    backgroundColor: '#1A1F3A',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2A3F5F',
  },
  milestoneItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  milestoneIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  milestoneText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  goalsCard: {
    backgroundColor: '#1A1F3A',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2A3F5F',
  },
  goalItem: {
    marginBottom: 15,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  goalLabel: {
    fontSize: 14,
    color: '#FFFFFF',
  },
  goalStatus: {
    fontSize: 16,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#2A3F5F',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4ECDC4',
  },
  insightsCard: {
    backgroundColor: '#1A1F3A',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2A3F5F',
  },
  insightText: {
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 22,
    marginBottom: 8,
  },
  recommendationsCard: {
    backgroundColor: '#1A1F3A',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2A3F5F',
  },
  recommendationItem: {
    marginBottom: 15,
  },
  recTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4ECDC4',
    marginBottom: 5,
  },
  recDescription: {
    fontSize: 14,
    color: '#8B9DC3',
  },
  actionsContainer: {
    marginTop: 10,
    marginBottom: 20,
  },
  actionButton: {
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryAction: {
    backgroundColor: '#4ECDC4',
  },
  secondaryAction: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#4ECDC4',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0A0E27',
  },
});