import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors, spacing, typography, shadows, layout } from '../styles/theme';
import { fadeIn, slideUp, createAnimatedValue, staggerAnimation } from '../utils/animations';

const skillsCategories = [
  {
    title: 'Backend & APIs',
    skills: ['PHP', 'Laravel', 'Node.js', 'Express.js', 'RESTful APIs', 'Socket.IO', 'JWT', 'Smarty'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'JavaScript (ES6+)', 'Vite.js', 'Framer Motion', 'PWA', 'Responsive Design', 'HTML5 & CSS3'],
  },
  {
    title: 'Database & Tools',
    skills: ['MySQL', 'Git & GitHub', 'GitHub Copilot', 'Cursor', 'Version Control', 'API Integration', 'Payment Gateway'],
  },
  {
    title: 'Other',
    skills: ['Java', 'Web Technologies', 'Mobile API Integration', 'System Architecture', 'Performance Optimization'],
  },
];

export default function Skills() {
  const fadeAnim = createAnimatedValue(0);
  const slideAnim = createAnimatedValue(30);
  const categoryAnims = useRef(
    skillsCategories.map(() => createAnimatedValue(0))
  ).current;

  useEffect(() => {
    Animated.parallel([
      fadeIn(fadeAnim, 800),
      slideUp(slideAnim, 30, 800),
      ...categoryAnims.map((anim, index) =>
        fadeIn(anim, 600, index * 100)
      ),
    ]).start();
  }, []);

  return (
    <View style={styles.skills}>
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
          <Text style={styles.sectionNumber}>03.</Text>
          <Text style={styles.title}>Skills & Technologies</Text>
        </Animated.View>

        <View style={styles.grid}>
          {skillsCategories.map((category, index) => (
            <Animated.View
              key={category.title}
              style={[
                styles.category,
                {
                  opacity: categoryAnims[index],
                  transform: [{ translateY: categoryAnims[index] }],
                },
              ]}
            >
              <View style={styles.categoryHeader}>
                <View style={styles.categoryDot} />
                <Text style={styles.categoryTitle}>{category.title}</Text>
              </View>
              <View style={styles.skillsList}>
                {category.skills.map((skill, skillIndex) => (
                  <View key={skillIndex} style={styles.skillItem}>
                    <Text style={styles.skillBullet}>▹</Text>
                    <Text style={styles.skillText}>{skill}</Text>
                  </View>
                ))}
              </View>
            </Animated.View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  skills: {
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xl,
  },
  category: {
    flex: layout.isMobile ? 1 : 1,
    minWidth: layout.isMobile ? '100%' : 280,
    backgroundColor: colors.background,
    padding: spacing.xxl,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.md,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  categoryTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text,
  },
  skillsList: {
    gap: spacing.md,
  },
  skillItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: 'rgba(37, 99, 235, 0.05)',
    borderRadius: 8,
  },
  skillBullet: {
    color: colors.primary,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    marginRight: spacing.md,
  },
  skillText: {
    fontSize: typography.fontSize.base,
    color: colors.textLight,
  },
});
