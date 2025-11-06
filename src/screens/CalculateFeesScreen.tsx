import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
} from 'react-native';
import colors from '../components/store/data/theme/colors';
import spacing from '../components/store/data/theme/spacing';
import typography from '../components/store/data/theme/typography';
import { courses } from '../courses';

export default function CalculateFeesScreen() {
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [vat, setVat] = useState(0);
  const [finalTotal, setFinalTotal] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 700,
      useNativeDriver: true,
    }).start();
  }, []);

  const toggleCourse = (title: string) => {
    setSelectedCourses((prev) =>
      prev.includes(title)
        ? prev.filter((t) => t !== title)
        : [...prev, title]
    );
  };

  const calculateTotal = () => {
    let subtotal = 0;

    courses.forEach((c) => {
      if (selectedCourses.includes(c.title)) subtotal += c.fee;
    });

    let discountRate = 0;
    if (selectedCourses.length === 2) discountRate = 0.05;
    else if (selectedCourses.length === 3) discountRate = 0.1;
    else if (selectedCourses.length > 3) discountRate = 0.15;

    const discountAmount = subtotal * discountRate;
    const afterDiscount = subtotal - discountAmount;
    const vatAmount = afterDiscount * 0.15;
    const final = afterDiscount + vatAmount;

    setTotal(subtotal);
    setDiscount(discountAmount);
    setVat(vatAmount);
    setFinalTotal(final);
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Text style={styles.heading}>Course Fee Calculator</Text>
      <Text style={styles.subtext}>
        Select the courses you’re interested in below:
      </Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {courses.map((course) => (
          <TouchableOpacity
            key={course.title}
            style={[
              styles.courseCard,
              selectedCourses.includes(course.title) && styles.selectedCard,
            ]}
            onPress={() => toggleCourse(course.title)}
            activeOpacity={0.8}
          >
            <Text style={styles.courseName}>{course.title}</Text>
            <Text style={styles.courseFee}>R{course.fee}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.calculateButton} onPress={calculateTotal}>
          <Text style={styles.buttonText}>Calculate Total</Text>
        </TouchableOpacity>

        {finalTotal > 0 && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultText}>Subtotal: R{total.toFixed(2)}</Text>
            <Text style={styles.resultText}>
              Discount: -R{discount.toFixed(2)}{' '}
              <Text style={styles.savings}>
                (You saved {Math.round(discount)}!)
              </Text>
            </Text>
            <Text style={styles.resultText}>VAT (15%): R{vat.toFixed(2)}</Text>
            <Text style={styles.finalTotal}>
              Total Payable: R{finalTotal.toFixed(2)}
            </Text>
          </View>
        )}
      </ScrollView>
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
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.small,
  },
  subtext: {
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.medium,
  },
  courseCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    padding: spacing.medium,
    marginBottom: spacing.small,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectedCard: {
    borderColor: colors.primary,
    backgroundColor: '#002B45',
  },
  courseName: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  courseFee: {
    color: colors.accent,
  },
  calculateButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: spacing.medium,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  resultsContainer: {
    marginTop: spacing.large,
    backgroundColor: '#151A22',
    borderRadius: 12,
    padding: spacing.medium,
    borderWidth: 1,
    borderColor: 'rgba(0,191,255,0.3)',
  },
  resultText: {
    color: '#FFFFFF',
    fontSize: 15,
    marginBottom: 4,
  },
  finalTotal: {
    color: colors.primary,
    fontWeight: '900',
    fontSize: 18,
    marginTop: 10,
  },
  savings: {
    color: colors.success,
    fontWeight: '700',
  },
});
