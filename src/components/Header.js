import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
  Dimensions,
  Animated,
} from 'react-native';
import { colors, spacing, typography, shadows, layout } from '../styles/theme';

const { width } = Dimensions.get('window');
const isMobile = width < 768;

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ scrollToSection }) {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const headerOpacity = useRef(new Animated.Value(1)).current;
  const headerTranslateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animateHeader = () => {
      Animated.parallel([
        Animated.timing(headerOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(headerTranslateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    };

    animateHeader();
  }, []);

  const handleNavPress = (sectionId) => {
    setActiveSection(sectionId);
    setMenuOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <Animated.View
      style={[
        styles.header,
        {
          opacity: headerOpacity,
          transform: [{ translateY: headerTranslateY }],
        },
      ]}
    >
      <View style={styles.container}>
        <Pressable
          onPress={() => handleNavPress('home')}
          style={styles.brand}
        >
          <Text style={styles.brandText}>SR</Text>
        </Pressable>

        {isMobile ? (
          <>
            <Pressable
              onPress={() => setMenuOpen(!menuOpen)}
              style={styles.menuToggle}
            >
              <View style={[styles.menuLine, menuOpen && styles.menuLineActive]} />
              <View style={[styles.menuLine, menuOpen && styles.menuLineActive]} />
              <View style={[styles.menuLine, menuOpen && styles.menuLineActive]} />
            </Pressable>
            {menuOpen && (
              <View style={styles.mobileMenu}>
                {navItems.map((item) => (
                  <Pressable
                    key={item.id}
                    onPress={() => handleNavPress(item.id)}
                    style={[
                      styles.mobileNavItem,
                      activeSection === item.id && styles.mobileNavItemActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.mobileNavText,
                        activeSection === item.id && styles.mobileNavTextActive,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}
          </>
        ) : (
          <View style={styles.nav}>
            {navItems.map((item) => (
              <Pressable
                key={item.id}
                onPress={() => handleNavPress(item.id)}
                style={styles.navItem}
              >
                <Text
                  style={[
                    styles.navText,
                    activeSection === item.id && styles.navTextActive,
                  ]}
                >
                  {item.label}
                </Text>
                {activeSection === item.id && (
                  <View style={styles.navIndicator} />
                )}
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    backgroundColor: Platform.select({
      web: 'rgba(255, 255, 255, 0.8)',
      default: colors.background,
    }),
    ...Platform.select({
      web: {
        backdropFilter: 'blur(20px)',
      },
    }),
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    ...shadows.sm,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: layout.containerPadding,
    paddingVertical: spacing.md,
    maxWidth: layout.containerMaxWidth,
    width: '100%',
    alignSelf: 'center',
    height: 80,
  },
  brand: {
    padding: spacing.sm,
  },
  brandText: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    letterSpacing: -0.5,
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
  },
  navItem: {
    position: 'relative',
    paddingVertical: spacing.sm,
  },
  navText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
  },
  navTextActive: {
    color: colors.primary,
  },
  navIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.primary,
    borderRadius: 1,
  },
  menuToggle: {
    width: 24,
    height: 24,
    justifyContent: 'space-between',
    padding: spacing.xs,
  },
  menuLine: {
    width: 24,
    height: 3,
    backgroundColor: colors.text,
    borderRadius: 2,
  },
  menuLineActive: {
    backgroundColor: colors.primary,
  },
  mobileMenu: {
    position: 'absolute',
    top: 80,
    left: 0,
    right: 0,
    backgroundColor: colors.background,
    padding: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    ...shadows.lg,
  },
  mobileNavItem: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  mobileNavItemActive: {
    backgroundColor: colors.backgroundAlt,
  },
  mobileNavText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
  },
  mobileNavTextActive: {
    color: colors.primary,
  },
});
