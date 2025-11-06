import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../components/store/data/theme/colors';
import spacing from '../components/store/data/theme/spacing';
import typography from '../components/store/data/theme/typography';

export default function ProgressDashboardScreen() {
  const [progress, setProgress] = useState(0.65);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const quotes = [
    "Every skill you learn empowers your future.",
    "Keep going — growth happens one course at a time.",
    "Knowledge builds confidence. Confidence builds success.",
    "You're not just learning — you're empowering the nation.",
  ];
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 6000,
          useNativeDriver: true,
        })
      ),
    ]).start();

    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Text style={styles.heading}>Your Empowerment Journey</Text>

      <Animated.View style={[styles.progressContainer, { transform: [{ rotate: rotation }] }]}>
        <Ionicons name="ribbon-outline" size={100} color={colors.primary} />
      </Animated.View>

      <Text style={styles.progressText}>
        {Math.round(progress * 100)}% Complete
      </Text>

      <Text style={styles.quote}>“{quote}”</Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.statsContainer}
      >
        <View style={styles.statCard}>
          <Ionicons name="checkmark-circle-outline" size={30} color={colors.success || '#00FF99'} />
          <Text style={styles.statValue}>4</Text>
          <Text style={styles.statLabel}>Courses Completed</Text>
        </View>

        <View style={styles.statCard}>
          <Ionicons name="school-outline" size={30} color={colors.accent || '#FFB400'} />
          <Text style={styles.statValue}>2</Text>
          <Text style={styles.statLabel}>Enrolled Courses</Text>
        </View>

        <View style={styles.statCard}>
          <Ionicons name="flame-outline" size={30} color={colors.warning || '#FF4444'} />
          <Text style={styles.statValue}>#3</Text>
          <Text style={styles.statLabel}>Ranking in Class</Text>
        </View>

        <TouchableOpacity style={styles.refreshButton}>
          <Ionicons name="refresh-outline" size={22} color="#fff" />
          <Text style={styles.refreshText}>Update Progress</Text>
        </TouchableOpacity>
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background || '#121212',
    padding: spacing.large,
  },
  heading: {
    ...(typography.heading as any),
    color: colors.textPrimary || '#FFFFFF',
    textAlign: 'center',
    marginBottom: spacing.medium,
  },
  progressContainer: {
    alignSelf: 'center',
    borderRadius: 120,
    borderWidth: 5,
    borderColor: colors.primary || '#00BFFF',
    width: 160,
    height: 160,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.medium,
    shadowColor: colors.primary || '#00BFFF',
    shadowOpacity: 0.6,
    shadowRadius: 10,
  },
  progressText: {
    ...(typography.subheading as any),
    color: colors.textPrimary || '#FFFFFF',
    textAlign: 'center',
    marginBottom: spacing.small,
  },
  quote: {
    ...(typography.body as any),
    color: colors.textSecondary || '#AAAAAA',
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: spacing.large,
  },
  statsContainer: {
    paddingBottom: 100,
  },
  statCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    padding: spacing.medium,
    marginBottom: spacing.medium,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border || '#2A2A2A',
  },
  statValue: {
    color: colors.primary || '#00BFFF',
    fontWeight: '800',
    fontSize: 24,
    marginTop: 6,
  },
  statLabel: {
    color: colors.textSecondary || '#AAAAAA',
    marginTop: 4,
  },
  refreshButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary || '#00BFFF',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.large,
    gap: 8,
  },
  refreshText: {
    color: '#fff',
    fontWeight: '700',
  },
});
