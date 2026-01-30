import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors, spacing, typography, layout } from '../styles/theme';
import { fadeIn, slideUp, createAnimatedValue } from '../utils/animations';

const techList = [
  'PHP & Laravel',
  'React & JavaScript',
  'Node.js & Express',
  'MySQL',
  'RESTful APIs',
  'Socket.IO',
];

export default function About() {
  const fadeAnim = createAnimatedValue(0);
  const slideAnim = createAnimatedValue(30);

  useEffect(() => {
    Animated.parallel([
      fadeIn(fadeAnim, 800),
      slideUp(slideAnim, 30, 800),
    ]).start();
  }, []);

  return (
    <View style={styles.about}>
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
          <Text style={styles.sectionNumber}>01.</Text>
          <Text style={styles.title}>About Me</Text>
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
          <Text style={styles.text}>
            I'm a passionate PHP Full Stack Developer with 2+ years of experience building
            scalable web applications and enterprise-level platforms. I specialize in developing
            Learning Management Systems (LMS) and Applicant Tracking Systems (ATS) that serve
            thousands of users.
          </Text>
          <Text style={styles.text}>
            My expertise spans across the full stack—from designing robust RESTful APIs with
            PHP and Laravel to building responsive frontends with React and JavaScript. I'm
            particularly focused on creating clean, maintainable code architecture and delivering
            high-performance solutions that scale.
          </Text>
          <Text style={styles.text}>
            I leverage modern development tools including AI-powered assistants like GitHub Copilot
            and Cursor to enhance productivity while maintaining code quality. When I'm not coding,
            I'm continuously learning new technologies and best practices to stay at the forefront
            of web development.
          </Text>
          <Text style={styles.techTitle}>
            Here are a few technologies I've been working with recently:
          </Text>
          <View style={styles.techList}>
            {techList.map((tech, index) => (
              <View key={index} style={styles.techItem}>
                <Text style={styles.techBullet}>▹</Text>
                <Text style={styles.techText}>{tech}</Text>
              </View>
            ))}
          </View>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  about: {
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
  content: {
    maxWidth: 900,
  },
  text: {
    fontSize: typography.fontSize.lg,
    lineHeight: 28,
    color: colors.textLight,
    marginBottom: spacing.xl,
  },
  techTitle: {
    marginTop: spacing.xxl,
    marginBottom: spacing.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text,
    fontSize: typography.fontSize.lg,
  },
  techList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  techItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: layout.isMobile ? '100%' : '45%',
    marginBottom: spacing.sm,
  },
  techBullet: {
    color: colors.primary,
    fontSize: typography.fontSize.base,
    marginRight: spacing.sm,
    fontWeight: typography.fontWeight.bold,
  },
  techText: {
    fontFamily: typography.fontFamilyMono,
    fontSize: typography.fontSize.sm,
    color: colors.textLight,
  },
});
