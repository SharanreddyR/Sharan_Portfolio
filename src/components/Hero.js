import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Linking,
  Platform,
  Dimensions,
  Animated,
} from 'react-native';
import { colors, spacing, typography, shadows, layout } from '../styles/theme';
import { fadeIn, slideUp, createAnimatedValue } from '../utils/animations';

const { width } = Dimensions.get('window');
const isMobile = width < 768;

const typingTexts = [
  'Full Stack Developer',
  'PHP & Laravel Expert',
  'React Enthusiast',
  'Problem Solver',
];

export default function Hero({ scrollToSection }) {
  const [typingText, setTypingText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const fadeAnim = createAnimatedValue(0);
  const slideAnim1 = createAnimatedValue(50);
  const slideAnim2 = createAnimatedValue(50);
  const slideAnim3 = createAnimatedValue(50);

  useEffect(() => {
    Animated.parallel([
      fadeIn(fadeAnim, 800),
      slideUp(slideAnim1, 50, 800, 100),
      slideUp(slideAnim2, 50, 800, 200),
      slideUp(slideAnim3, 50, 800, 300),
    ]).start();
  }, []);

  useEffect(() => {
    const type = () => {
      const currentText = typingTexts[textIndex];
      
      if (isDeleting) {
        if (charIndex > 0) {
          setTypingText(currentText.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
          setTimeout(type, 50);
        } else {
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % typingTexts.length);
          setTimeout(type, 500);
        }
      } else {
        if (charIndex < currentText.length) {
          setTypingText(currentText.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
          setTimeout(type, 100);
        } else {
          setIsDeleting(true);
          setTimeout(type, 2000);
        }
      }
    };

    const timer = setTimeout(type, 1000);
    return () => clearTimeout(timer);
  }, [textIndex, charIndex, isDeleting]);

  const openLink = (url) => {
    Linking.openURL(url).catch((err) => console.error('Failed to open URL:', err));
  };

  return (
    <View style={styles.hero}>
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim1 }],
            },
          ]}
        >
          <Animated.Text
            style={[
              styles.greeting,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim1 }],
              },
            ]}
          >
            Hi, my name is
          </Animated.Text>

          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim2 }],
            }}
          >
            <Text style={styles.title}>
              <Text style={styles.name}>Sharan R.</Text>
              {'\n'}
              <Text style={styles.role}>I build scalable web applications.</Text>
            </Text>
          </Animated.View>

          <Animated.View
            style={[
              styles.typingContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim3 }],
              },
            ]}
          >
            <Text style={styles.typingText}>{typingText}</Text>
            <Text style={styles.cursor}>|</Text>
          </Animated.View>

          <Animated.Text
            style={[
              styles.description,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim3 }],
              },
            ]}
          >
            I'm a PHP Full Stack Developer with 2+ years of experience specializing in building
            enterprise-level LMS and ATS platforms. I focus on creating clean, maintainable code
            and high-performance solutions.
          </Animated.Text>

          <Animated.View
            style={[
              styles.actions,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim3 }],
              },
            ]}
          >
            <Pressable
              style={styles.primaryButton}
              onPress={() => scrollToSection('contact')}
            >
              <Text style={styles.primaryButtonText}>Get In Touch</Text>
            </Pressable>
            <Pressable
              style={styles.secondaryButton}
              onPress={() => scrollToSection('projects')}
            >
              <Text style={styles.secondaryButtonText}>View Projects</Text>
            </Pressable>
          </Animated.View>

          <Animated.View
            style={[
              styles.social,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim3 }],
              },
            ]}
          >
            <Pressable
              style={styles.socialLink}
              onPress={() => openLink('https://github.com/SharanreddyR')}
            >
              <Text style={styles.socialIcon}>🐙</Text>
            </Pressable>
            <Pressable
              style={styles.socialLink}
              onPress={() => openLink('https://www.linkedin.com/in/sharan-r')}
            >
              <Text style={styles.socialIcon}>💼</Text>
            </Pressable>
            <Pressable
              style={styles.socialLink}
              onPress={() => openLink('mailto:sharanreddy26372@gmail.com')}
            >
              <Text style={styles.socialIcon}>✉️</Text>
            </Pressable>
          </Animated.View>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    minHeight: layout.height * 0.9,
    justifyContent: 'center',
    paddingTop: 100,
    paddingBottom: spacing.xxxxl,
    backgroundColor: colors.background,
  },
  container: {
    maxWidth: layout.containerMaxWidth,
    width: '100%',
    paddingHorizontal: layout.containerPadding,
    alignSelf: 'center',
  },
  content: {
    maxWidth: 800,
  },
  greeting: {
    fontSize: typography.fontSize.lg,
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
    fontFamily: typography.fontFamilyMono,
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: isMobile ? 32 : 64,
    fontWeight: typography.fontWeight.bold,
    lineHeight: isMobile ? 40 : 70,
    marginBottom: spacing.lg,
    color: colors.text,
  },
  name: {
    color: colors.primary,
  },
  role: {
    color: colors.textLight,
    fontWeight: typography.fontWeight.normal,
  },
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 30,
    marginBottom: spacing.xl,
  },
  typingText: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.medium,
    color: colors.primary,
    fontFamily: typography.fontFamilyMono,
  },
  cursor: {
    fontSize: typography.fontSize['2xl'],
    color: colors.primary,
    marginLeft: spacing.xs,
  },
  description: {
    fontSize: typography.fontSize.lg,
    lineHeight: 28,
    color: colors.textLight,
    marginBottom: spacing.xxxl,
    maxWidth: 650,
  },
  actions: {
    flexDirection: isMobile ? 'column' : 'row',
    gap: spacing.md,
    marginBottom: spacing.xxxl,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 8,
    ...shadows.md,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  secondaryButtonText: {
    color: colors.primary,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    textAlign: 'center',
  },
  social: {
    flexDirection: 'row',
    gap: spacing.lg,
    alignItems: 'center',
  },
  socialLink: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: colors.backgroundAlt,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  socialIcon: {
    fontSize: 20,
  },
});
