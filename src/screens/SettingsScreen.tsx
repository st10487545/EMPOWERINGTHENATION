import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import colors from '../components/store/data/theme/colors';
import typography from '../components/store/data/theme/typography';

export default function SettingsScreen() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [fontSize, setFontSize] = useState<'small' | 'medium' | 'large'>('medium');

  const backgroundColor = isDarkMode ? '#121212' : '#FFFFFF';
  const textColor = isDarkMode ? '#FFFFFF' : '#121212';

  const getFontSize = () => {
    switch (fontSize) {
      case 'small': return 14;
      case 'large': return 22;
      default: return 17;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.heading, { color: textColor }]}>Accessibility Settings</Text>

      <View style={styles.row}>
        <Text style={[styles.label, { color: textColor }]}>Dark Mode</Text>
        <Switch
          value={isDarkMode}
          onValueChange={() => setIsDarkMode(!isDarkMode)}
          thumbColor={isDarkMode ? '#00BFFF' : '#ccc'}
        />
      </View>

      <Text style={[styles.subheading, { color: textColor }]}>Font Size</Text>

      <View style={styles.fontButtons}>
        {['small', 'medium', 'large'].map((size) => (
          <TouchableOpacity
            key={size}
            onPress={() => setFontSize(size as 'small' | 'medium' | 'large')}
            style={[
              styles.sizeButton,
              { backgroundColor: fontSize === size ? '#00BFFF' : '#333' },
            ]}
          >
            <Text style={styles.buttonText}>{size.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.previewBox}>
        <Text
          style={{
            fontSize: getFontSize(),
            color: textColor,
            textAlign: 'center',
          }}
        >
          This is a live preview of your selected settings!
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  heading: {
    ...(typography.heading as any),
    textAlign: 'center',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
  },
  subheading: {
    ...(typography.subheading as any),
    marginBottom: 10,
  },
  fontButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  sizeButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  previewBox: {
    marginTop: 20,
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#1C1C1E',
  },
});
