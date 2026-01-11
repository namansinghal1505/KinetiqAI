/**
 * EXERCISE SCREEN
 *
 * Stable Expo SDK 49 version
 * Camera-only (no tfjs-react-native)
 * Pose detection will be added safely next
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { Camera } from 'expo-camera';

import PoseOverlay from '../components/PoseOverlay';
import FeedbackCard from '../components/FeedbackCard';
import ScoreDisplay from '../components/ScoreDisplay';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function ExerciseScreen({ route, navigation }) {
  const { exerciseType = 'general' } = route.params || {};

  const cameraRef = useRef(null);
  const timerInterval = useRef(null);

  const [hasPermission, setHasPermission] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Mock data (until pose detection is added)
  const [currentEvaluation, setCurrentEvaluation] = useState(null);
  const [sessionMetrics, setSessionMetrics] = useState(null);

  useEffect(() => {
    initialize();
    return cleanup;
  }, []);

  const initialize = async () => {
    try {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');

      if (status !== 'granted') {
        alert('Camera permission required');
        navigation.goBack();
        return;
      }

      // Start timer
      timerInterval.current = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);

      setIsLoading(false);
    } catch (err) {
      console.error(err);
      alert('Failed to start exercise');
      navigation.goBack();
    }
  };

  const cleanup = () => {
    if (timerInterval.current) {
      clearInterval(timerInterval.current);
    }
  };

  const endSession = () => {
    if (timerInterval.current) {
      clearInterval(timerInterval.current);
    }
    navigation.goBack();
  };

  const formatTime = seconds => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (hasPermission === null || isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#4ECDC4" />
        <Text style={styles.loadingText}>Initializing...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Camera permission denied</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Camera */}
      <View style={styles.cameraContainer}>
        <Camera
          ref={cameraRef}
          style={styles.camera}
          type={Camera.Constants.Type.front}
          ratio="16:9"
        />

        {currentEvaluation && (
          <PoseOverlay
            overlayData={currentEvaluation.visual.overlay}
            width={SCREEN_WIDTH}
            height={SCREEN_HEIGHT * 0.7}
          />
        )}
      </View>

      {/* Top bar */}
      <View style={styles.topBar}>
        <View style={styles.timerContainer}>
          <Text style={styles.timerText}>{formatTime(elapsedTime)}</Text>
        </View>

        {currentEvaluation && (
          <ScoreDisplay
            score={currentEvaluation.feedback.score}
            grade={currentEvaluation.feedback.grade}
          />
        )}
      </View>

      {/* Bottom panel */}
      <View style={styles.bottomPanel}>
        {currentEvaluation && (
          <FeedbackCard
            feedback={currentEvaluation.feedback}
            chatMessage={currentEvaluation.chat}
            metrics={sessionMetrics}
          />
        )}

        <TouchableOpacity style={styles.endButton} onPress={endSession}>
          <Text style={styles.endButtonText}>End Session</Text>
        </TouchableOpacity>
      </View>

      {/* Exercise label */}
      <View style={styles.exerciseLabel}>
        <Text style={styles.exerciseLabelText}>
          {exerciseType.charAt(0).toUpperCase() + exerciseType.slice(1)}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0E27',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0A0E27',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginTop: 20,
  },
  errorContainer: {
    flex: 1,
    backgroundColor: '#0A0E27',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 16,
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  topBar: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  timerContainer: {
    backgroundColor: 'rgba(26,31,58,0.9)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  timerText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  bottomPanel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(10,14,39,0.95)',
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 30,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  endButton: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
  },
  endButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  exerciseLabel: {
    position: 'absolute',
    top: 100,
    alignSelf: 'center',
    backgroundColor: 'rgba(78,205,196,0.9)',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  exerciseLabelText: {
    color: '#0A0E27',
    fontSize: 14,
    fontWeight: '600',
  },
});
