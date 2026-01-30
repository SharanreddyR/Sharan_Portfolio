import { Animated, Easing } from 'react-native';

export const fadeIn = (value, duration = 800, delay = 0) => {
  return Animated.timing(value, {
    toValue: 1,
    duration,
    delay,
    easing: Easing.out(Easing.ease),
    useNativeDriver: true,
  });
};

export const slideUp = (value, distance = 30, duration = 800, delay = 0) => {
  return Animated.timing(value, {
    toValue: 0,
    duration,
    delay,
    easing: Easing.out(Easing.ease),
    useNativeDriver: true,
  });
};

export const scaleIn = (value, duration = 600, delay = 0) => {
  return Animated.timing(value, {
    toValue: 1,
    duration,
    delay,
    easing: Easing.out(Easing.back(1.2)),
    useNativeDriver: true,
  });
};

export const staggerAnimation = (animations, staggerDelay = 100) => {
  return Animated.stagger(staggerDelay, animations);
};

export const createAnimatedValue = (initialValue = 0) => {
  return new Animated.Value(initialValue);
};
