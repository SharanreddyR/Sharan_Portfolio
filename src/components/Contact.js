import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Linking, Animated } from 'react-native';
import { colors, spacing, typography, shadows, layout } from '../styles/theme';
import { fadeIn, slideUp, createAnimatedValue } from '../utils/animations';

const contactInfo = [
  {
    id: 1,
    type: 'email',
    label: 'Email',
    value: 'sharanreddy26372@gmail.com',
    link: 'mailto:sharanreddy26372@gmail.com',
    icon: '✉️',
  },
  {
    id: 2,
    type: 'phone',
    label: 'Phone',
    value: '+91 99014 14072',
    link: 'tel:+919901414072',
    icon: '📞',
  },
  {
    id: 3,
    type: 'location',
    label: 'Location',
    value: 'Basavanagudi, Bengaluru, India',
    link: null,
    icon: '📍',
  },
];

export default function Contact() {
  const fadeAnim = createAnimatedValue(0);
  const slideAnim = createAnimatedValue(30);
  const buttonAnim = createAnimatedValue(0);

  useEffect(() => {
    Animated.parallel([
      fadeIn(fadeAnim, 800),
      slideUp(slideAnim, 30, 800),
      fadeIn(buttonAnim, 800, 300),
    ]).start();
  }, []);

  const handlePress = (link) => {
    if (link) {
      Linking.openURL(link).catch((err) => console.error('Failed to open URL:', err));
    }
  };

  return (
    <View style={styles.contact}>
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
          <Text style={styles.sectionNumber}>06.</Text>
          <Text style={styles.title}>Get In Touch</Text>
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
          <Text style={styles.description}>
            I'm currently open to new opportunities and interesting projects. Whether you have a
            question or just want to say hi, I'll try my best to get back to you!
          </Text>

          <Animated.View
            style={{
              opacity: buttonAnim,
              transform: [{ translateY: buttonAnim }],
            }}
          >
            <Pressable
              style={styles.button}
              onPress={() => handlePress('mailto:sharanreddy26372@gmail.com')}
            >
              <Text style={styles.buttonText}>Say Hello</Text>
            </Pressable>
          </Animated.View>

          <View style={styles.info}>
            {contactInfo.map((item, index) => (
              <Animated.View
                key={item.id}
                style={[
                  styles.infoItem,
                  {
                    opacity: fadeAnim,
                    transform: [{ translateY: slideAnim }],
                  },
                ]}
              >
                <Text style={styles.infoIcon}>{item.icon}</Text>
                {item.link ? (
                  <Pressable onPress={() => handlePress(item.link)}>
                    <Text style={styles.infoText}>{item.value}</Text>
                  </Pressable>
                ) : (
                  <Text style={styles.infoText}>{item.value}</Text>
                )}
              </Animated.View>
            ))}
          </View>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contact: {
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
    maxWidth: 700,
    alignSelf: 'center',
    alignItems: 'center',
  },
  description: {
    fontSize: typography.fontSize.xl,
    lineHeight: 32,
    color: colors.textLight,
    marginBottom: spacing.xxxl,
    textAlign: 'center',
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xxxl,
    borderRadius: 8,
    ...shadows.md,
    marginBottom: spacing.xxxxl,
  },
  buttonText: {
    color: colors.white,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
  },
  info: {
    width: '100%',
    gap: spacing.xl,
    alignItems: 'center',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xxl,
    backgroundColor: colors.backgroundAlt,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: layout.isMobile ? '100%' : 300,
  },
  infoIcon: {
    fontSize: 24,
  },
  infoText: {
    fontSize: typography.fontSize.base,
    color: colors.textLight,
  },
});
