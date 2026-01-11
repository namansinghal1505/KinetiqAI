import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  chatContainer: {
    backgroundColor: 'rgba(78, 205, 196, 0.15)',
    borderLeftWidth: 3,
    borderLeftColor: '#4ECDC4',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  chatText: {
    fontSize: 15,
    color: '#FFFFFF',
    lineHeight: 20,
  },
  errorsContainer: {
    marginBottom: 10,
  },
  errorsTitle: {
    fontSize: 12,
    color: '#8B9DC3',
    marginBottom: 8,
    fontWeight: '500',
  },
  errorsScroll: {
    flexDirection: 'row',
  },
  errorChip: {
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  errorText: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(26, 31, 58, 0.5)',
    borderRadius: 8,
    padding: 12,
  },
  metricItem: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 10,
    color: '#8B9DC3',
    marginBottom: 3,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
