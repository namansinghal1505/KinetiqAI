/**
 * HISTORY SCREEN
 * 
 * View all past sessions with filtering and trends
 * 
 * FEATURES:
 * - List of all sessions
 * - Overall statistics
 * - Trend visualization
 * - Filter by exercise type
 * - Delete sessions
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert
} from 'react-native';
import SessionTool from '../tools/SessionTool';

export default function HistoryScreen({ navigation }) {
  const [sessions, setSessions] = useState([]);
  const [trends, setTrends] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const allSessions = await SessionTool.getHistory(50);
    setSessions(allSessions);

    const trendData = await SessionTool.analyzeTrends();
    setTrends(trendData);
  };

  const deleteSession = async (sessionId) => {
    Alert.alert(
      'Delete Session',
      'Are you sure you want to delete this session?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await SessionTool.deleteSession(sessionId);
            loadHistory();
          }
        }
      ]
    );
  };

  const clearAllSessions = () => {
    Alert.alert(
      'Clear All History',
      'This will delete all session data. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            await SessionTool.clearAllSessions();
            loadHistory();
          }
        }
      ]
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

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

  const getTrendIcon = (trend) => {
    if (trend === 'improving') return '📈';
    if (trend === 'declining') return '📉';
    return '➡️';
  };

  const filteredSessions = filter === 'all' 
    ? sessions 
    : sessions.filter(s => s.exerciseType === filter);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Session History</Text>
        </View>

        {/* Overall Stats */}
        {trends && (
          <View style={styles.statsCard}>
            <Text style={styles.cardTitle}>Overall Statistics</Text>
            
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{trends.totalSessions}</Text>
                <Text style={styles.statLabel}>Total Sessions</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: getScoreColor(trends.averageScore) }]}>
                  {trends.averageScore}
                </Text>
                <Text style={styles.statLabel}>Avg Score</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{trends.bestScore}</Text>
                <Text style={styles.statLabel}>Best Score</Text>
              </View>
            </View>

            <View style={styles.trendContainer}>
              <Text style={styles.trendLabel}>Trend:</Text>
              <Text style={styles.trendValue}>
                {getTrendIcon(trends.trend)} {' '}
                {trends.trend.charAt(0).toUpperCase() + trends.trend.slice(1)}
              </Text>
            </View>
          </View>
        )}

        {/* Filter */}
        <View style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              style={[styles.filterButton, filter === 'all' && styles.filterButtonActive]}
              onPress={() => setFilter('all')}
            >
              <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>
                All
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterButton, filter === 'general' && styles.filterButtonActive]}
              onPress={() => setFilter('general')}
            >
              <Text style={[styles.filterText, filter === 'general' && styles.filterTextActive]}>
                General
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterButton, filter === 'standing' && styles.filterButtonActive]}
              onPress={() => setFilter('standing')}
            >
              <Text style={[styles.filterText, filter === 'standing' && styles.filterTextActive]}>
                Standing
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterButton, filter === 'squat' && styles.filterButtonActive]}
              onPress={() => setFilter('squat')}
            >
              <Text style={[styles.filterText, filter === 'squat' && styles.filterTextActive]}>
                Squat
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterButton, filter === 'plank' && styles.filterButtonActive]}
              onPress={() => setFilter('plank')}
            >
              <Text style={[styles.filterText, filter === 'plank' && styles.filterTextActive]}>
                Plank
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterButton, filter === 'lunge' && styles.filterButtonActive]}
              onPress={() => setFilter('lunge')}
            >
              <Text style={[styles.filterText, filter === 'lunge' && styles.filterTextActive]}>
                Lunge
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Sessions List */}
        <View style={styles.sessionsList}>
          {filteredSessions.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>📊</Text>
              <Text style={styles.emptyText}>No sessions yet</Text>
              <Text style={styles.emptySubtext}>
                {filter === 'all' 
                  ? 'Start your first workout!' 
                  : `No ${filter} sessions found`}
              </Text>
            </View>
          ) : (
            filteredSessions.map((session, index) => (
              <View key={session.id} style={styles.sessionCard}>
                <View style={styles.sessionHeader}>
                  <View>
                    <Text style={styles.sessionType}>
                      {session.exerciseType.charAt(0).toUpperCase() + 
                       session.exerciseType.slice(1)}
                    </Text>
                    <Text style={styles.sessionDate}>
                      {formatDate(session.date)}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => deleteSession(session.id)}
                    style={styles.deleteButton}
                  >
                    <Text style={styles.deleteButtonText}>🗑️</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.sessionStats}>
                  <View style={styles.sessionStatItem}>
                    <Text style={[styles.sessionStatValue, { color: getScoreColor(session.averageScore) }]}>
                      {session.averageScore}
                    </Text>
                    <Text style={styles.sessionStatLabel}>Score</Text>
                  </View>
                  <View style={styles.sessionStatItem}>
                    <Text style={styles.sessionStatValue}>
                      {formatDuration(session.duration)}
                    </Text>
                    <Text style={styles.sessionStatLabel}>Duration</Text>
                  </View>
                  <View style={styles.sessionStatItem}>
                    <Text style={styles.sessionStatValue}>
                      {session.totalErrors}
                    </Text>
                    <Text style={styles.sessionStatLabel}>Errors</Text>
                  </View>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Clear All Button */}
        {sessions.length > 0 && (
          <TouchableOpacity
            style={styles.clearAllButton}
            onPress={clearAllSessions}
          >
            <Text style={styles.clearAllText}>Clear All History</Text>
          </TouchableOpacity>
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
    marginBottom: 20,
    marginTop: 10,
  },
  backButton: {
    marginBottom: 10,
  },
  backButtonText: {
    fontSize: 16,
    color: '#4ECDC4',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statsCard: {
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
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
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
  trendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#2A3F5F',
  },
  trendLabel: {
    fontSize: 14,
    color: '#8B9DC3',
    marginRight: 8,
  },
  trendValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  filterContainer: {
    marginBottom: 20,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1A1F3A',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#2A3F5F',
  },
  filterButtonActive: {
    backgroundColor: '#4ECDC4',
    borderColor: '#4ECDC4',
  },
  filterText: {
    fontSize: 14,
    color: '#8B9DC3',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#0A0E27',
  },
  sessionsList: {
    marginBottom: 20,
  },
  sessionCard: {
    backgroundColor: '#1A1F3A',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2A3F5F',
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  sessionType: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 3,
  },
  sessionDate: {
    fontSize: 12,
    color: '#8B9DC3',
  },
  deleteButton: {
    padding: 5,
  },
  deleteButtonText: {
    fontSize: 18,
  },
  sessionStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  sessionStatItem: {
    alignItems: 'center',
  },
  sessionStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 3,
  },
  sessionStatLabel: {
    fontSize: 11,
    color: '#8B9DC3',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 15,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#8B9DC3',
  },
  clearAllButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#FF6B6B',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  clearAllText: {
    fontSize: 14,
    color: '#FF6B6B',
    fontWeight: '600',
  },
});