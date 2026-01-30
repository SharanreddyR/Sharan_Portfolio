import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, layout } from '../styles/theme';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <View style={styles.footer}>
      <View style={styles.container}>
        <Text style={styles.text}>Designed & Built by Sharan R</Text>
        <Text style={styles.copyright}>
          © {currentYear} All rights reserved.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: colors.backgroundDark,
    paddingVertical: spacing.xxxl,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  container: {
    maxWidth: layout.containerMaxWidth,
    width: '100%',
    paddingHorizontal: layout.containerPadding,
    alignSelf: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: typography.fontSize.base,
    color: colors.textLighter,
    marginBottom: spacing.xs,
  },
  copyright: {
    fontSize: typography.fontSize.sm,
    color: colors.textLighter,
    opacity: 0.7,
  },
});
