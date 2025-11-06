import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  FlatList,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../components/store/data/theme/colors';
import spacing from '../components/store/data/theme/spacing';
import typography from '../components/store/data/theme/typography';
import { courses, Course } from '../courses';

export default function DocumentsScreen() {
  const navigation = useNavigation<any>();
  const fade = useRef(new Animated.Value(0)).current;

  const [query, setQuery] = useState('');
  const [durationFilter, setDurationFilter] = useState<'all' | '6-week' | '6-month'>('all');
  const [maxFee, setMaxFee] = useState<number | null>(null);
  const [recommended, setRecommended] = useState<Course[]>([]);

  // Fade-in animation
  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 700,
      useNativeDriver: true,
    }).start();

    // Random recommendations
    const shuffled = [...courses].sort(() => 0.5 - Math.random());
    setRecommended(shuffled.slice(0, 3));
  }, []);

  // FILTER LOGIC
  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      const matchesQuery =
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.purpose.toLowerCase().includes(query.toLowerCase());
      const matchesDuration =
        durationFilter === 'all' || c.duration === durationFilter;
      const matchesFee = maxFee === null || c.fee <= maxFee;

      return matchesQuery && matchesDuration && matchesFee;
    });
  }, [query, durationFilter, maxFee]);

  // RENDER COURSE CARD
  const renderCard = ({ item }: { item: Course }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => navigation.navigate('Details', { course: item })}
    >
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardSubtitle}>
        {item.duration === '6-month' ? '6 Months' : '6 Weeks'} | Fee: R{item.fee}
      </Text>
      <Text style={styles.cardDesc}>{item.purpose}</Text>
    </TouchableOpacity>
  );

  return (
    <Animated.View style={[styles.container, { opacity: fade }]}>
      <Text style={styles.heading}>Available Courses</Text>

      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={18} color={colors.primary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search courses..."
          placeholderTextColor="#888"
          value={query}
          onChangeText={setQuery}
        />
      </View>

      {/* FILTER CONTROLS */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            durationFilter === 'all' && styles.activeFilter,
          ]}
          onPress={() => setDurationFilter('all')}
        >
          <Text style={styles.filterText}>All</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            durationFilter === '6-week' && styles.activeFilter,
          ]}
          onPress={() => setDurationFilter('6-week')}
        >
          <Text style={styles.filterText}>6 Weeks</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.filterButton,
            durationFilter === '6-month' && styles.activeFilter,
          ]}
          onPress={() => setDurationFilter('6-month')}
        >
          <Text style={styles.filterText}>6 Months</Text>
        </TouchableOpacity>
      </View>

      {/* MAX FEE INPUT */}
      <TextInput
        style={styles.maxFeeInput}
        placeholder="Enter max fee (e.g. 1500)"
        placeholderTextColor="#888"
        keyboardType="numeric"
        value={maxFee ? maxFee.toString() : ''}
        onChangeText={(text) => setMaxFee(text ? parseInt(text, 10) : null)}
      />

      {/* COURSE LIST */}
      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderCard}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* RECOMMENDATIONS SECTION */}
      <View style={styles.recommendContainer}>
        <Text style={styles.recommendTitle}>Recommended for You 🔥</Text>
        {recommended.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.recommendCard}
            onPress={() => navigation.navigate('Details', { course: item })}
          >
            <Ionicons name="star-outline" size={22} color={colors.primary} />
            <View>
              <Text style={styles.recommendName}>{item.title}</Text>
              <Text style={styles.recommendSub}>
                {item.duration === '6-month' ? '6 Months' : '6 Weeks'} | R{item.fee}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.large,
  },
  heading: {
    ...(typography.heading as any),
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: spacing.medium,
    fontWeight: '700',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: spacing.medium,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    paddingVertical: 8,
    paddingLeft: 8,
  },
  filterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.medium,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
    backgroundColor: '#1C1C1E',
    borderWidth: 1,
    borderColor: colors.border,
  },
  activeFilter: {
    backgroundColor: '#00BFFF',
    borderColor: '#00BFFF',
  },
  filterText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  maxFeeInput: {
    backgroundColor: '#1C1C1E',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 10,
    marginBottom: spacing.medium,
    color: '#FFFFFF',
  },
  card: {
    backgroundColor: '#151518',
    borderRadius: 14,
    padding: spacing.medium,
    marginBottom: spacing.medium,
    borderWidth: 1,
    borderColor: 'rgba(0,191,255,0.2)',
  },
  cardTitle: {
    ...(typography.subheading as any),
    color: '#FFFFFF',
    fontWeight: '700',
    marginBottom: 6,
  },
  cardSubtitle: {
    color: '#00BFFF',
    fontWeight: '500',
    marginBottom: 4,
  },
  cardDesc: {
    ...(typography.body as any),
    color: '#BBBBBB',
  },
  recommendContainer: {
    marginTop: 10,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  recommendTitle: {
    color: colors.accent,
    fontWeight: '700',
    fontSize: 18,
    marginBottom: 10,
  },
  recommendCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    gap: 12,
  },
  recommendName: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  recommendSub: {
    color: '#00BFFF',
    fontSize: 13,
  },
});
