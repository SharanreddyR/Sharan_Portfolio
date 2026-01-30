import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors, spacing, typography, shadows, layout } from '../styles/theme';
import { fadeIn, slideUp, createAnimatedValue } from '../utils/animations';

const education = [
  {
    id: 1,
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Manipal University',
    period: '2025 - Ongoing',
    description: 'Pursuing Master\'s degree in Computer Applications to deepen knowledge in advanced software development, algorithms, and system design.',
  },
  {
    id: 2,
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Bangalore North University',
    period: '2019 - 2022',
    description: 'Completed Bachelor\'s degree in Computer Applications with focus on software development, database management, and web technologies.',
  },
  {
    id: 3,
    degree: 'Java Full Stack Developer',
    institution: 'J-Spiders',
    period: 'Certified',
    description: 'Certified as Java Full Stack Developer, covering end-to-end development from frontend to backend using Java technologies.',
  },
];

export default function Education() {
  const fadeAnim = createAnimatedValue(0);
  const slideAnim = createAnimatedValue(30);
  const itemAnims = useRef(
    education.map(() => createAnimatedValue(0))
  ).current;

  useEffect(() => {
    Animated.parallel([
      fadeIn(fadeAnim, 800),
      slideUp(slideAnim, 30, 800),
      ...itemAnims.map((anim, index) =>
        fadeIn(anim, 600, index * 150)
      ),
    ]).start();
  }, []);

  return (
    <View style={styles.education}>
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.titleContainer,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.sectionNumber}>05.</Text>
          <Text style={styles.title}>Education & Certifications</Text>
        </Animated.View>

        <View style={styles.timeline}>
          {education.map((item, index) => (
            <Animated.View
              key={item.id}
              style={[
                styles.item,
                {
                  opacity: itemAnims[index],
                  transform: [{ translateY: itemAnims[index] }],
                },
              ]}
            >
              <View style={styles.marker} />
              <View style={styles.content}>
                <Text style={styles.degree}>{item.degree}</Text>
                <Text style={styles.institution}>{item.institution}</Text>
                <View style={styles.periodContainer}>
                  <Text style={styles.period}>{item.period}</Text>
                </View>
                <Text style={styles.description}>{item.description}</Text>
              </View>
            </Animated.View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  education: {
    backgroundColor: colors.backgroundAlt,
    paddingVertical: spacing.xxxxl,
  },
  container: {
    maxWidth: layout.containerMaxWidth,
    width: '100%',
    paddingHorizontal: layout.containerPadding,
    alignSelf: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.xxxxl,
  },
  sectionNumber: {
    fontFamily: typography.fontFamilyMono,
    fontSize: typography.fontSize.xl,
    color: colors.primary,
  },
  title: {
    fontSize: layout.isMobile ? 28 : 40,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },
  timeline: {
    maxWidth: 900,
    paddingLeft: spacing.xxxl,
    position: 'relative',
  },
  item: {
    position: 'relative',
    marginBottom: spacing.xxxxl,
  },
  marker: {
    position: 'absolute',
    left: -spacing.xxxl + 8,
    top: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    borderWidth: 4,
    borderColor: colors.backgroundAlt,
    ...shadows.md,
  },
  content: {
    backgroundColor: colors.background,
    padding: spacing.xxl,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.md,
  },
  degree: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  institution: {
    fontSize: typography.fontSize.lg,
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
    marginBottom: spacing.sm,
  },
  periodContainer: {
    marginBottom: spacing.md,
  },
  period: {
    fontFamily: typography.fontFamilyMono,
    fontSize: typography.fontSize.sm,
    color: colors.textLight,
    backgroundColor: 'rgba(37, 99, 235, 0.1)',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  description: {
    fontSize: typography.fontSize.base,
    lineHeight: 24,
    color: colors.textLight,
  },
});
