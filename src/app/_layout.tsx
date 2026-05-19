import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { ShareIntentHandler } from '../components/ShareIntentHandler';
import { Colors } from '../theme/colors';

// Custom dark theme to match our minimal aesthetic
const NeoStashTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: Colors.background,
    card: Colors.surface,
    text: Colors.text,
    border: Colors.border,
    primary: Colors.primary,
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={NeoStashTheme}>
      <StatusBar style="light" />
      <ShareIntentHandler />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.background },
          headerTintColor: Colors.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen 
          name="index" 
          options={{ 
            title: 'NeoStash',
            headerLargeTitle: true,
          }} 
        />
        <Stack.Screen 
          name="create" 
          options={{ 
            title: 'New Mood',
            presentation: 'modal',
          }} 
        />
        <Stack.Screen 
          name="settings" 
          options={{ 
            title: 'Settings',
            presentation: 'modal',
          }} 
        />
        <Stack.Screen 
          name="mood/[id]" 
          options={{ 
            headerShown: false, // Custom header handled in the screen
          }} 
        />
      </Stack>
    </ThemeProvider>
  );
}
