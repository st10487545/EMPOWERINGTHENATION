import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import DocumentsScreen from '../screens/DocumentsScreen';
import CalculateFeesScreen from '../screens/CalculateFeesScreen';
import ContactScreen from '../screens/ContactScreen';
import ProgressDashboardScreen from '../screens/ProgressDashboardScreen';
import SettingsScreen from '../screens/SettingsScreen';
import CourseRecommenderScreen from '../screens/CourseRecommenderScreen';

import colors from '../components/store/data/theme/colors';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: colors.primary || '#00BFFF',
        tabBarInactiveTintColor: '#AEB6C1',
        tabBarStyle: {
          backgroundColor: colors.background || '#001F3F',
          borderTopWidth: 0,
          elevation: 20,
          height: Platform.OS === 'ios' ? 90 : 70,
          paddingBottom: Platform.OS === 'ios' ? 25 : 12,
          paddingTop: 10,
          shadowColor: colors.primary || '#00BFFF',
          shadowOpacity: 0.3,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: -4 },
        },
      })}
    >

      {/* 🏠 Home Tab */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={color} size={size} />
          ),
        }}
      />

      {/* 📘 Courses Tab */}
      <Tab.Screen
        name="Documents"
        component={DocumentsScreen}
        options={{
          title: 'Courses',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book-outline" color={color} size={size} />
          ),
        }}
      />

      {/* 💰 Fees Tab */}
      <Tab.Screen
        name="CalculateFees"
        component={CalculateFeesScreen}
        options={{
          title: 'Fees',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cash-outline" color={color} size={size} />
          ),
        }}
      />

      {/* 📊 Progress Dashboard Tab */}
      <Tab.Screen
        name="Progress"
        component={ProgressDashboardScreen}
        options={{
          title: 'Progress',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="ribbon-outline" color={color} size={size} />
          ),
        }}
      />

      {/* 📞 Contact Tab */}
      <Tab.Screen
        name="Contact"
        component={ContactScreen}
        options={{
          title: 'Contact',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="call-outline" color={color} size={size} />
          ),
        }}
      />

      {/* 🤖 AI Recommender Tab */}
      <Tab.Screen
        name="Recommender"
        component={CourseRecommenderScreen}
        options={{
          title: 'AI Recommender',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="sparkles-outline" color={color} size={size} />
          ),
        }}
      />

      {/* ⚙️ Settings Tab */}
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" color={color} size={size} />
          ),
        }}
      />

    </Tab.Navigator>
  );
}
