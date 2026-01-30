import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Linking, Animated } from 'react-native';
import { colors, spacing, typography, shadows, layout } from '../styles/theme';
import { fadeIn, slideUp, createAnimatedValue } from '../utils/animations';

const projects = [
  {
    id: 1,
    title: 'QueueSmart',
    description: 'A full-stack digital queue management system designed to help service-based businesses manage customer queues efficiently using real-time updates. Features QR-based booking, live status tracking, and comprehensive analytics dashboard.',
    tech: ['React', 'Node.js', 'Socket.IO', 'MySQL', 'JWT', 'PWA'],
    github: 'https://github.com/SharanreddyR',
    icon: '📋',
  },
  {
    id: 2,
    title: 'Entrar LMS Platform',
    description: 'Enterprise-level Learning Management System with modules for Canteen and Infirmary management. Integrated payment gateways for café transactions and student wallet recharges. Streamlined admission application forms for academic sessions.',
    tech: ['PHP', 'Laravel', 'MySQL', 'RESTful APIs', 'Payment Gateway'],
    icon: '📚',
  },
  {
    id: 3,
    title: 'HireCiel ATS Platform',
    description: 'SaaS-based recruitment platform that helps job seekers find jobs and gives staffing firms real-time visibility on team engagement. Enables resource allocation, load balancing, and data-driven decisions with actionable analytics.',
    tech: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'SaaS'],
    icon: '💼',
  },
];

export default function Projects() {
  const fadeAnim = createAnimatedValue(0);
  const slideAnim = createAnimatedValue(30);
  const projectAnims = useRef(
    projects.map(() => createAnimatedValue(0))
  ).current;

  useEffect(() => {
    Animated.parallel([
      fadeIn(fadeAnim, 800),
      slideUp(slideAnim, 30, 800),
      ...projectAnims.map((anim, index) =>
        fadeIn(anim, 600, index * 150)
      ),
    ]).start();
  }, []);

  const openLink = (url) => {
    Linking.openURL(url).catch((err) => console.error('Failed to open URL:', err));
  };

  return (
    <View style={styles.projects}>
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
          <Text style={styles.sectionNumber}>04.</Text>
          <Text style={styles.title}>Featured Projects</Text>
        </Animated.View>

        <View style={styles.grid}>
          {projects.map((project, index) => (
            <Animated.View
              key={project.id}
              style={[
                styles.card,
                {
                  opacity: projectAnims[index],
                  transform: [{ translateY: projectAnims[index] }],
                },
              ]}
            >
              <View style={styles.cardHeader}>
                <View style={styles.iconContainer}>
                  <Text style={styles.icon}>{project.icon}</Text>
                </View>
                {project.github && (
                  <Pressable
                    style={styles.linkButton}
                    onPress={() => openLink(project.github)}
                  >
                    <Text style={styles.linkIcon}>🔗</Text>
                  </Pressable>
                )}
              </View>
              <Text style={styles.cardTitle}>{project.title}</Text>
              <Text style={styles.cardDescription}>{project.description}</Text>
              <View style={styles.techContainer}>
                {project.tech.map((tech, techIndex) => (
                  <View key={techIndex} style={styles.techTag}>
                    <Text style={styles.techTagText}>{tech}</Text>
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
  projects: {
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xxl,
  },
  card: {
    flex: layout.isMobile ? 1 : 1,
    minWidth: layout.isMobile ? '100%' : 380,
    backgroundColor: colors.backgroundAlt,
    padding: spacing.xxl,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xl,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.md,
  },
  icon: {
    fontSize: 24,
  },
  linkButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(37, 99, 235, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  linkIcon: {
    fontSize: 18,
  },
  cardTitle: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.semibold,
    color: colors.text,
    marginBottom: spacing.md,
  },
  cardDescription: {
    fontSize: typography.fontSize.base,
    lineHeight: 24,
    color: colors.textLight,
    marginBottom: spacing.xl,
    flex: 1,
  },
  techContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: 'auto',
  },
  techTag: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    backgroundColor: 'rgba(37, 99, 235, 0.1)',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(37, 99, 235, 0.2)',
  },
  techTagText: {
    fontFamily: typography.fontFamilyMono,
    fontSize: typography.fontSize.xs,
    color: colors.textLight,
  },
});
