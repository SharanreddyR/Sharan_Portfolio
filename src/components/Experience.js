import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { colors, spacing, typography, shadows, layout } from '../styles/theme';
import { fadeIn, slideUp, createAnimatedValue } from '../utils/animations';

const experiences = [
  {
    id: 'entrar',
    company: 'Entrar',
    title: 'PHP Full Stack Developer',
    period: '2023 - Present',
    responsibilities: [
      'Develop and maintain scalable web applications and RESTful APIs for both web and mobile platforms',
      'Build and enhance LMS modules such as Canteen and Infirmary, integrating payment gateways for café transactions and student wallet recharges',
      'Design and implement Admission Application forms for new academic sessions, streamlining the student enrollment process',
      'Collaborate with frontend and mobile teams to ensure seamless API integration and smooth user experiences',
      'Optimize backend performance and ensure secure data handling using PHP (Laravel, Smarty) and MySQL',
      'Utilize AI-powered tools like GitHub Copilot and Cursor to improve code efficiency and maintain structured application architecture',
    ],
  },
  {
    id: 'hireciel',
    company: 'HireCiel',
    title: 'Junior Full Stack Developer',
    period: 'January 2023 - July 2023',
    responsibilities: [
      'Contributed to a SaaS-based recruitment platform (ATS) helping job seekers find roles and staffing firms manage operations',
      'Developed features supporting real-time visibility, analytics, and resource allocation',
      'Built scalable solutions using PHP, Laravel, MySQL, and JavaScript',
      'Delivered actionable analytics to make operations more customer-centric, efficient, and lean',
      'Enabled resource allocation, load balancing, and data-driven decisions for staffing firms',
    ],
  },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState('entrar');
  const fadeAnim = createAnimatedValue(0);
  const slideAnim = createAnimatedValue(30);

  useEffect(() => {
    Animated.parallel([
      fadeIn(fadeAnim, 800),
      slideUp(slideAnim, 30, 800),
    ]).start();
  }, []);

  const activeExperience = experiences.find((exp) => exp.id === activeTab);

  return (
    <View style={styles.experience}>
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
          <Text style={styles.sectionNumber}>02.</Text>
          <Text style={styles.title}>Where I've Worked</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.tabs}>
            {experiences.map((exp) => (
              <Pressable
                key={exp.id}
                onPress={() => setActiveTab(exp.id)}
                style={[
                  styles.tab,
                  activeTab === exp.id && styles.tabActive,
                ]}
              >
                <Text
                  style={[
                    styles.tabText,
                    activeTab === exp.id && styles.tabTextActive,
                  ]}
                >
                  {exp.company}
                </Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.panel}>
            <Text style={styles.jobTitle}>
              {activeExperience?.title}
              <Text style={styles.company}> @ {activeExperience?.company}</Text>
            </Text>
            <View style={styles.periodContainer}>
              <Text style={styles.period}>{activeExperience?.period}</Text>
            </View>
            <View style={styles.responsibilities}>
              {activeExperience?.responsibilities.map((resp, index) => (
                <View key={index} style={styles.responsibilityItem}>
                  <Text style={styles.bullet}>▹</Text>
                  <Text style={styles.responsibilityText}>{resp}</Text>
                </View>
              ))}
            </View>
          </View>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  experience: {
    backgroundColor: colors.background,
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
  content: {
    flexDirection: layout.isMobile ? 'column' : 'row',
    gap: spacing.xxxl,
    maxWidth: 1000,
  },
  tabs: {
    flexDirection: layout.isMobile ? 'row' : 'column',
    gap: spacing.xs,
    borderLeftWidth: layout.isMobile ? 0 : 2,
    borderBottomWidth: layout.isMobile ? 2 : 0,
    borderColor: colors.border,
    paddingLeft: layout.isMobile ? 0 : spacing.md,
    paddingBottom: layout.isMobile ? spacing.md : 0,
  },
  tab: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderLeftWidth: layout.isMobile ? 0 : 2,
    borderBottomWidth: layout.isMobile ? 2 : 0,
    borderColor: 'transparent',
  },
  tabActive: {
    borderColor: colors.primary,
    backgroundColor: layout.isMobile ? 'transparent' : 'rgba(37, 99, 235, 0.08)',
  },
  tabText: {
    fontFamily: typography.fontFamilyMono,
    fontSize: typography.fontSize.sm,
    color: colors.textLight,
  },
  tabTextActive: {
    color: colors.primary,
  },
  panel: {
    flex: 1,
    minHeight: 400,
  },
  jobTitle: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.semibold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  company: {
    color: colors.primary,
  },
  periodContainer: {
    marginBottom: spacing.xl,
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
  responsibilities: {
    paddingLeft: spacing.xl,
  },
  responsibilityItem: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  bullet: {
    color: colors.primary,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    marginRight: spacing.md,
  },
  responsibilityText: {
    flex: 1,
    fontSize: typography.fontSize.base,
    lineHeight: 24,
    color: colors.textLight,
  },
});
