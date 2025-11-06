import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator } from 'react-native';
import colors from '../components/store/data/theme/colors';
import typography from '../components/store/data/theme/typography';
import { useNavigation } from '@react-navigation/native';

export default function SplashScreen() {
  const navigation = useNavigation<any>();

  // Automatically navigate after a short delay
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Main'); // ✅ Replaces splash with your main tabs
    }, 3000); // 3 seconds delay
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2965/2965878.png' }}
        style={styles.logo}
      />
      <Text style={styles.title}>Empowering the Nation</Text>
      <ActivityIndicator size="large" color="#00BFFF" style={{ marginTop: 20 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background || '#001F3F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  title: {
    ...(typography.heading as any),
    color: '#fff',
    fontSize: 24,
    textAlign: 'center',
  },
});
