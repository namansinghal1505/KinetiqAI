/**
 * APP.JS - Main Entry Point
 * 
 * Sets up navigation and initializes the app
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import ExerciseScreen from './src/screens/ExerciseScreen';
import SessionSummaryScreen from './src/screens/SessionSummaryScreen';
import HistoryScreen from './src/screens/HistoryScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: '#0A0E27' }
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
        />
        <Stack.Screen 
          name="Exercise" 
          component={ExerciseScreen}
        />
        <Stack.Screen 
          name="SessionSummary" 
          component={SessionSummaryScreen}
        />
        <Stack.Screen 
          name="History" 
          component={HistoryScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}