/**
 * HOME SCREEN
 * 
 * Entry point of the app
 * Simple, visual-first design for low digital literacy users
 * 
 * FEATURES:
 * - Large, clear action buttons
 * - Exercise type selection
 * - Quick access to history
 * - Welcome message
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar
} from 'react-native';
import SessionTool from '../tools/SessionTool';

export default function HomeScreen({ navigation }) {
  const [recentSessions, setRecentSessions] = useState([]);
  const [trends, setTrends] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    // Load recent sessions
    const history = await SessionTool.getHistory(3);
    setRecentSessions(history);

    // Load trends
    const trendData = await SessionTool.analyzeTrends();
    setTrends(trendData);
  };

  const startExercise = (exerciseType) => {
    navigation.navigate('Exercise', { exerciseType });
  };

  const viewHistory = () => {
    navigation.navigate('History');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>KinetiqAI</Text>
          <Text style={styles.subtitle}>AI Posture Coach</Text>
        </View>

        {/* Quick Stats (if available) */}
        {trends && (
          <View style={styles.statsCard}>
            <Text style={styles.statsTitle}>Your Progress</Text>
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{trends.totalSessions}</Text>
                <Text style={styles.statLabel}>Sessions</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{trends.averageScore}</Text>
                <Text style={styles.statLabel}>Avg Score</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>
                  {trends.trend === 'improving' ? '📈' : 
                   trends.trend === 'declining' ? '📉' : '➡️'}
                </Text>
                <Text style={styles.statLabel}>Trend</Text>
              </View>
            </View>
          </View>
        )}

        {/* Main Actions */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Choose Exercise</Text>
          
          {/* Quick Start - General */}
          <TouchableOpacity
            style={[styles.actionButton, styles.primaryButton]}
            onPress={() => startExercise('general')}
          >
            <Text style={styles.actionIcon}>🎯</Text>
            <View style={styles.actionTextContainer}>
              <Text style={styles.actionTitle}>Quick Start</Text>
              <Text style={styles.actionSubtitle}>General posture check</Text>
            </View>
          </TouchableOpacity>

          {/* Exercise Types */}
          <View style={styles.exerciseGrid}>
            <TouchableOpacity
              style={styles.exerciseButton}
              onPress={() => startExercise('standing')}
            >
              <Text style={styles.exerciseIcon}>🧍</Text>
              <Text style={styles.exerciseLabel}>Standing</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.exerciseButton}
              onPress={() => startExercise('squat')}
            >
              <Text style={styles.exerciseIcon}>🦵</Text>
              <Text style={styles.exerciseLabel}>Squat</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.exerciseButton}
              onPress={() => startExercise('plank')}
            >
              <Text style={styles.exerciseIcon}>💪</Text>
              <Text style={styles.exerciseLabel}>Plank</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.exerciseButton}
              onPress={() => startExercise('lunge')}
            >
              <Text style={styles.exerciseIcon}>🏃</Text>
              <Text style={styles.exerciseLabel}>Lunge</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Sessions */}
        {recentSessions.length > 0 && (
          <View style={styles.recentSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Sessions</Text>
              <TouchableOpacity onPress={viewHistory}>
                <Text style={styles.viewAllText}>View All →</Text>
              </TouchableOpacity>
            </View>

            {recentSessions.map((session, index) => (
              <View key={session.id} style={styles.sessionCard}>
                <View style={styles.sessionHeader}>
                  <Text style={styles.sessionType}>
                    {session.exerciseType.charAt(0).toUpperCase() + 
                     session.exerciseType.slice(1)}
                  </Text>
                  <Text style={styles.sessionDate}>
                    {new Date(session.date).toLocaleDateString()}
                  </Text>
                </View>
                <View style={styles.sessionStats}>
                  <Text style={styles.sessionScore}>
                    Score: {session.averageScore}
                  </Text>
                  <Text style={styles.sessionDuration}>
                    {Math.floor(session.duration / 60)}m {session.duration % 60}s
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* First Time User Message */}
        {recentSessions.length === 0 && (
          <View style={styles.welcomeCard}>
            <Text style={styles.welcomeEmoji}>👋</Text>
            <Text style={styles.welcomeTitle}>Welcome to KinetiqAI!</Text>
            <Text style={styles.welcomeText}>
              Choose an exercise above to start analyzing your posture with AI
            </Text>
          </View>
        )}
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
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#8B9DC3',
  },
  statsCard: {
    backgroundColor: '#1A1F3A',
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#2A3F5F',
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4ECDC4',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#8B9DC3',
  },
  actionsSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    marginBottom: 15,
  },
  primaryButton: {
    backgroundColor: '#4ECDC4',
  },
  actionIcon: {
    fontSize: 40,
    marginRight: 15,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#0A0E27',
    marginBottom: 3,
  },
  actionSubtitle: {
    fontSize: 14,
    color: '#1A1F3A',
  },
  exerciseGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  exerciseButton: {
    width: '48%',
    backgroundColor: '#1A1F3A',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2A3F5F',
  },
  exerciseIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  exerciseLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  recentSection: {
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  viewAllText: {
    fontSize: 14,
    color: '#4ECDC4',
    fontWeight: '500',
  },
  sessionCard: {
    backgroundColor: '#1A1F3A',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#2A3F5F',
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  sessionType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  sessionDate: {
    fontSize: 12,
    color: '#8B9DC3',
  },
  sessionStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sessionScore: {
    fontSize: 14,
    color: '#4ECDC4',
    fontWeight: '500',
  },
  sessionDuration: {
    fontSize: 14,
    color: '#8B9DC3',
  },
  welcomeCard: {
    backgroundColor: '#1A1F3A',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A3F5F',
  },
  welcomeEmoji: {
    fontSize: 48,
    marginBottom: 15,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  welcomeText: {
    fontSize: 14,
    color: '#8B9DC3',
    textAlign: 'center',
    lineHeight: 20,
  },
});