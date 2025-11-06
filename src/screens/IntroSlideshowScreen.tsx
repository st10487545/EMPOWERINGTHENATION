import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, ScrollView, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../components/store/data/theme/colors';
import spacing from '../components/store/data/theme/spacing';
import typography from '../components/store/data/theme/typography';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: 1,
    title: 'Welcome to Empowering the Nation',
    description: 'Upskill, grow, and unlock your potential with our courses designed for real-world success.',
    image: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
  },
  {
    id: 2,
    title: 'Learn Practical Skills',
    description: 'From First Aid to Sewing – gain marketable abilities that change lives and communities.',
    image: 'https://cdn-icons-png.flaticon.com/512/2913/2913461.png',
  },
  {
    id: 3,
    title: 'Join a Growing Network',
    description: 'Hundreds of learners have empowered their future through our training programs.',
    image: 'https://cdn-icons-png.flaticon.com/512/4140/4140048.png',
  },
];

export default function IntroSlideshowScreen() {
  const scrollX = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation<any>();
  const scrollRef = useRef<ScrollView>(null);

  // Optional auto-slide effect
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      index = (index + 1) % slides.length;
      scrollRef.current?.scrollTo({ x: index * width, animated: true });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <LinearGradient colors={['#001F3F', '#003366', '#00BFFF']} style={styles.container}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        {slides.map((slide) => (
          <View key={slide.id} style={styles.slide}>
            <Image source={{ uri: slide.image }} style={styles.image} />
            <Text style={styles.title}>{slide.title}</Text>
            <Text style={styles.description}>{slide.description}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Pagination dots */}
      <View style={styles.dotsContainer}>
        {slides.map((_, i) => {
          const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
          const dotWidth = scrollX.interpolate({
            inputRange,
            outputRange: [8, 24, 8],
            extrapolate: 'clamp',
          });
          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.4, 1, 0.4],
            extrapolate: 'clamp',
          });
          return <Animated.View key={i} style={[styles.dot, { width: dotWidth, opacity }]} />;
        })}
      </View>

      {/* ✅ Updated Get Started Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Main')} // ✅ Goes to MainTabNavigator
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slide: {
    width,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.large,
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: spacing.large,
  },
  title: {
    ...(typography.heading as any),
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
  },
  description: {
    ...(typography.body as any),
    color: '#E0E0E0',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  dotsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 90,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
    marginHorizontal: 5,
  },
  button: {
    position: 'absolute',
    bottom: 30,
    backgroundColor: '#00BFFF',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    letterSpacing: 1,
  },
});
