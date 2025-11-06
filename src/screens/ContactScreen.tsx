import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function ContactScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  return (
    <LinearGradient
      colors={['#001F3F', '#003366', '#00BFFF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <Animated.View
        style={[
          styles.container,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <ScrollView contentContainerStyle={styles.scroll}>
          <Text style={styles.heading}>Contact Us</Text>
          <Text style={styles.subheading}>Get in Touch with Empowering the Nation</Text>

          <View style={styles.contactCard}>
            <Ionicons name="call-outline" size={24} color="#00BFFF" />
            <Text style={styles.contactText}>Phone: 011 123 4567</Text>
          </View>

          <View style={styles.contactCard}>
            <Ionicons name="mail-outline" size={24} color="#00BFFF" />
            <Text style={styles.contactText}>Email: info@empoweringthenation.co.za</Text>
          </View>

          <View style={styles.contactCard}>
            <Ionicons name="globe-outline" size={24} color="#00BFFF" />
            <Text style={styles.contactText}>Website: www.empoweringthenation.co.za</Text>
          </View>

          <Text style={styles.sectionHeading}>Our Johannesburg Branches</Text>

          <View style={styles.branch}>
            <Ionicons name="location-outline" size={22} color="#00BFFF" />
            <View>
              <Text style={styles.branchTitle}>📍 Sandton Training Centre</Text>
              <Text style={styles.branchText}>123 Rivonia Road, Sandton</Text>
            </View>
          </View>

          <View style={styles.branch}>
            <Ionicons name="location-outline" size={22} color="#00BFFF" />
            <View>
              <Text style={styles.branchTitle}>📍 Soweto Skills Hub</Text>
              <Text style={styles.branchText}>45 Vilakazi Street, Orlando West</Text>
            </View>
          </View>

          <View style={styles.branch}>
            <Ionicons name="location-outline" size={22} color="#00BFFF" />
            <View>
              <Text style={styles.branchTitle}>📍 Midrand Centre</Text>
              <Text style={styles.branchText}>10 New Road, Midrand</Text>
            </View>
          </View>

          <Text style={styles.sectionHeading}>Find Us on the Map</Text>
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapText}>🗺️ Map Integration Coming Soon</Text>
          </View>

          <Text style={styles.footer}>
            © 2025 Empowering the Nation — All Rights Reserved
          </Text>
        </ScrollView>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '90%',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 50,
    paddingBottom: 50,
  },
  scroll: {
    paddingBottom: 120,
  },
  heading: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    textShadowColor: 'rgba(0,191,255,0.7)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 10,
    marginBottom: 10,
  },
  subheading: {
    fontSize: 18,
    color: '#E0F7FF',
    textAlign: 'center',
    marginBottom: 30,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    width: '100%',
    shadowColor: '#00BFFF',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  contactText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginLeft: 10,
  },
  sectionHeading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#00BFFF',
    marginTop: 30,
    marginBottom: 10,
  },
  branch: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
  },
  branchTitle: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  branchText: {
    fontSize: 15,
    color: '#E0F7FF',
  },
  mapPlaceholder: {
    marginTop: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 25,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(0,191,255,0.3)',
  },
  mapText: {
    fontSize: 16,
    color: '#B0C4DE',
  },
  footer: {
    fontSize: 13,
    color: '#B0C4DE',
    textAlign: 'center',
    marginTop: 40,
    opacity: 0.8,
  },
});
