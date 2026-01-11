/**
 * POSE OVERLAY COMPONENT
 * 
 * Renders skeleton overlay on top of camera feed
 * Shows keypoints and connections with color-coded feedback
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Line } from 'react-native-svg';

export default function PoseOverlay({ overlayData, width, height }) {
  if (!overlayData || !overlayData.keypoints || overlayData.keypoints.length === 0) {
    return null;
  }

  const { keypoints, connections, color } = overlayData;

  return (
    <View style={[styles.container, { width, height }]}>
      <Svg width={width} height={height}>
        {/* Draw connections (skeleton lines) */}
        {connections && connections.map((connection, index) => (
          <Line
            key={`connection-${index}`}
            x1={connection.from.x}
            y1={connection.from.y}
            x2={connection.to.x}
            y2={connection.to.y}
            stroke={color}
            strokeWidth="3"
            strokeOpacity="0.8"
          />
        ))}

        {/* Draw keypoints (joints) */}
        {keypoints.map((keypoint, index) => (
          <Circle
            key={`keypoint-${index}`}
            cx={keypoint.x}
            cy={keypoint.y}
            r="6"
            fill={color}
            fillOpacity="0.9"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        ))}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 5,
  },
});