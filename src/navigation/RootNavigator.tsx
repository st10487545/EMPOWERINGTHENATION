import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabNavigator from './MainTabNavigator';
import SplashScreen from '../screens/SplashScreen';
import DetailsScreen from '../screens/DetailsScreen';
import colors from '../components/store/data/theme/colors';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary || '#001F3F',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >

      {/* 🌀 Splash Screen (shows first) */}
      <Stack.Screen
        name="Splash"
        component={SplashScreen}
        options={{ headerShown: false }}
      />

      {/* 🌐 Main Tab Navigation (Home, Courses, Fees, etc.) */}
      <Stack.Screen
        name="Main"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />

      {/* 📄 Course Details Screen */}
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{
          title: 'Course Details',
          headerShown: true,
          headerStyle: { backgroundColor: colors.primary || '#003366' },
          headerTintColor: '#fff',
        }}
      />
    </Stack.Navigator>
  );
}
