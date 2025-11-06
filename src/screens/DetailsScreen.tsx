// src/screens/DetailsScreen.tsx
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../components/store/data/theme/colors';
import spacing from '../components/store/data/theme/spacing';
import typography from '../components/store/data/theme/typography';
import { Course } from '../courses';

type RouteParams = { course: Course };

export default function DetailsScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { course } = route.params as RouteParams;

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, [fadeAnim]);

  return (
    <Animated.View style={[styles.root, { opacity: fadeAnim }]}>
      {/* Hero Header */}
      <LinearGradient
        colors={['#001F3F', '#003366', '#00BFFF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <Text style={styles.title}>{course.title}</Text>
        <View style={styles.badgesRow}>
          <View style={[styles.badge, course.duration === '6-month' ? styles.badgeIndigo : styles.badgeCyan]}>
            <Text style={styles.badgeText}>{course.duration === '6-month' ? '6 MONTHS' : '6 WEEKS'}</Text>
          </View>
          <View style={[styles.badge, styles.badgeOutline]}>
            <Text style={styles.badgeText}>R {course.fee}</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Body */}
      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.sectionHeading}>Purpose</Text>
        <Text style={styles.purpose}>{course.purpose}</Text>

        <Text style={[styles.sectionHeading, { marginTop: spacing.medium }]}>What You’ll Learn</Text>
        <View style={styles.bullets}>
          {course.bullets.map((b, idx) => (
            <View key={idx} style={styles.bulletRow}>
              <View style={styles.dot} />
              <Text style={styles.bulletText}>{b}</Text>
            </View>
          ))}
        </View>

        <View style={styles.ctaRow}>
          <TouchableOpacity
            style={[styles.ctaButton, styles.outline]}
            onPress={() => navigation.goBack()}
            activeOpacity={0.9}
          >
            <Text style={styles.outlineText}>← Back</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.ctaButton}
            onPress={() => navigation.navigate('Fees')}
            activeOpacity={0.9}
          >
            <Text style={styles.ctaText}>Calculate Fees</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.note}>
          * Discounts apply: 2 courses = 5% • 3 courses = 10% • 4+ courses = 15% • VAT 15% added on total.
        </Text>
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background || '#0F0F10' },
  hero: {
    paddingTop: spacing.large,
    paddingBottom: spacing.large,
    paddingHorizontal: spacing.large,
  },
  title: {
    ...(typography.heading as any),
    color: '#FFFFFF',
    textAlign: 'center' as const,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 10,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 10,
    alignSelf: 'center',
    marginTop: 10,
  },
  badge: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 999, borderWidth: 0 },
  badgeIndigo: { backgroundColor: '#4F46E5' },
  badgeCyan: { backgroundColor: '#22D3EE' },
  badgeOutline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255,255,255,0.55)' },
  badgeText: { color: '#FFFFFF', fontWeight: '800', letterSpacing: 0.5, fontSize: 12 },

  body: {
    paddingHorizontal: spacing.large,
    paddingTop: spacing.large,
    paddingBottom: spacing.extraLarge,
    gap: 8,
  },
  sectionHeading: {
    ...(typography.subheading as any),
    color: '#9AD7FF',
  },
  purpose: {
    ...(typography.body as any),
    color: '#DDDDDD',
    lineHeight: 24,
    backgroundColor: '#151518',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,191,255,0.18)',
    padding: spacing.medium,
  },
  bullets: { marginTop: 6, gap: 8 },
  bulletRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#00BFFF' },
  bulletText: { color: '#EFEFEF', fontSize: 15, lineHeight: 22 },

  ctaRow: { flexDirection: 'row', gap: 12, marginTop: spacing.large },
  ctaButton: {
    flex: 1,
    backgroundColor: '#00BFFF',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#00BFFF',
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  ctaText: { color: '#FFFFFF', fontWeight: '800', letterSpacing: 0.6 },
  outline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#00BFFF' },
  outlineText: { color: '#00BFFF', fontWeight: '800', letterSpacing: 0.6 },

  note: {
    color: '#BBD3E1',
    fontSize: 12,
    marginTop: spacing.medium,
    textAlign: 'center' as const,
    opacity: 0.8,
  },
});
