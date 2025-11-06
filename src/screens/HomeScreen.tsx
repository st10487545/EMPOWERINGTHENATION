import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity, Image, ScrollView, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../components/store/data/theme/colors';
import typography from '../components/store/data/theme/typography';
import spacing from '../components/store/data/theme/spacing';

export default function HomeScreen({ navigation }: any) {
  // Animation refs
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(60)).current;
  const glowAnim = useRef(new Animated.Value(0.7)).current;
  const titleFade = useRef(new Animated.Value(0)).current;
  const subtitleFade = useRef(new Animated.Value(0)).current;
  const buttonFade = useRef(new Animated.Value(0)).current;

  // Ripple & scale animations for button
  const rippleScale = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Main fade + slide
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
    ]).start();

    // Sequential content fades (title → subtitle → button)
    Animated.sequence([
      Animated.delay(500),
      Animated.timing(titleFade, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(subtitleFade, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(buttonFade, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();

    // Continuous glowing gradient
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 2000, useNativeDriver: true }),
        Animated.timing(glowAnim, { toValue: 0.7, duration: 2000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  // Handle button press animation
  const handlePress = () => {
    // Ripple and scale animation
    Animated.parallel([
      Animated.sequence([
        Animated.timing(buttonScale, {
          toValue: 1.1,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(buttonScale, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(rippleScale, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start(() => {
      rippleScale.setValue(0);
      navigation.navigate('Documents');
    });
  };

  const rippleSize = rippleScale.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 200],
  });

  const rippleOpacity = rippleScale.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.4, 0.15, 0],
  });

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Animated.View
        style={[
          styles.card,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        {/* ✨ Glowing gradient behind logo */}
        <Animated.View style={[styles.glow, { opacity: glowAnim }]}>
          <LinearGradient
            colors={['#00BFFF55', '#00336633', '#00BFFF55']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}
          />
        </Animated.View>

        {/* 🪩 Logo */}
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2965/2965878.png' }}
          style={styles.logo}
        />

        {/* 🎬 Cinematic fade-in text */}
        <Animated.Text style={[styles.title, { opacity: titleFade }]}>
          Empowering the Nation
        </Animated.Text>

        <Animated.Text style={[styles.subtitle, { opacity: subtitleFade }]}>
          Helping domestic workers and gardeners upskill for a brighter future.
        </Animated.Text>

        {/* 💫 Ripple + Scale Button */}
        <Animated.View style={{ opacity: buttonFade }}>
          <View style={styles.buttonContainer}>
            <Animated.View
              style={[
                styles.ripple,
                {
                  width: rippleSize,
                  height: rippleSize,
                  opacity: rippleOpacity,
                },
              ]}
            />
            <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
              <TouchableOpacity style={styles.button} onPress={handlePress}>
                <Text style={styles.buttonText}>Explore Courses</Text>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Animated.View>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background || '#001F3F',
    padding: spacing.large,
  },
  card: {
    backgroundColor: '#ffffff15',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    width: '90%',
    shadowColor: '#00BFFF',
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 8,
    elevation: 8,
    overflow: 'hidden',
  },
  glow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gradient: {
    width: 300,
    height: 300,
    borderRadius: 150,
    opacity: 0.6,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    zIndex: 2,
  },
  title: {
    ...(typography.heading as any),
    color: '#fff',
    textAlign: 'center',
    fontSize: 26,
    marginBottom: 10,
  },
  subtitle: {
    ...(typography.body as any),
    color: '#cfd8dc',
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 25,
  },
  buttonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  ripple: {
    position: 'absolute',
    backgroundColor: '#00BFFF',
    borderRadius: 100,
  },
  button: {
    backgroundColor: '#00BFFF',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
    zIndex: 2,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
