import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../components/store/data/theme/colors';
import typography from '../components/store/data/theme/typography';
import spacing from '../components/store/data/theme/spacing';

export default function CourseRecommenderScreen() {
  const [input, setInput] = useState('');
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const allCourses = [
    { title: 'Digital Skills Training', tags: ['computer', 'digital', 'tech', 'online', 'microsoft'] },
    { title: 'Business Management', tags: ['business', 'management', 'leadership', 'entrepreneurship'] },
    { title: 'Early Childhood Development', tags: ['teaching', 'children', 'education', 'learning'] },
    { title: 'Project Management', tags: ['project', 'planning', 'execution', 'organization'] },
    { title: 'Marketing and Sales Fundamentals', tags: ['marketing', 'sales', 'customers', 'promotion'] },
    { title: 'Graphic Design Essentials', tags: ['art', 'design', 'creativity', 'visuals', 'photoshop'] },
  ];

  const generateRecommendations = () => {
    setLoading(true);

    setTimeout(() => {
      const matches = allCourses.filter((course) =>
        course.tags.some((tag) => input.toLowerCase().includes(tag))
      );

      if (matches.length === 0) {
        setRecommendations([
          "We couldn’t find an exact match — but you might enjoy exploring:",
          "Digital Skills Training",
          "Business Management",
          "Project Management",
        ]);
      } else {
        setRecommendations(matches.map((course) => course.title));
      }

      setLoading(false);
    }, 1200);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
      <Text style={styles.heading}>AI-Powered Course Recommender 🤖</Text>
      <Text style={styles.subheading}>
        Tell us your interests or career goals, and we’ll find the best courses for you!
      </Text>

      <TextInput
        style={styles.input}
        placeholder="e.g. I want to learn business or technology..."
        placeholderTextColor="#888"
        value={input}
        onChangeText={setInput}
      />

      <TouchableOpacity style={styles.button} onPress={generateRecommendations} disabled={loading}>
        <Ionicons name="sparkles-outline" size={20} color="#fff" />
        <Text style={styles.buttonText}>{loading ? 'Finding...' : 'Get Recommendations'}</Text>
      </TouchableOpacity>

      {recommendations.length > 0 && (
        <View style={styles.results}>
          <Text style={styles.resultsTitle}>Recommended Courses:</Text>
          {recommendations.map((rec, index) => (
            <View key={index} style={styles.resultCard}>
              <Ionicons name="book-outline" size={18} color={colors.primary || '#00BFFF'} />
              <Text style={styles.resultText}>{rec}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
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
    color: colors.textPrimary || '#fff',
    textAlign: 'center',
    marginBottom: spacing.small,
  },
  subheading: {
    ...(typography.subheading as any),
    color: colors.textSecondary || '#aaa',
    textAlign: 'center',
    marginBottom: spacing.medium,
  },
  input: {
    backgroundColor: '#1C1C1E',
    color: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: spacing.medium,
    fontSize: 16,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: colors.primary || '#00BFFF',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: spacing.large,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  results: {
    marginTop: 10,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary || '#00BFFF',
    marginBottom: 10,
  },
  resultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
    gap: 10,
  },
  resultText: {
    color: '#fff',
    fontSize: 16,
  },
});
