import React, { useRef } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';
import Header from './src/components/Header';
import Hero from './src/components/Hero';
import About from './src/components/About';
import Experience from './src/components/Experience';
import Skills from './src/components/Skills';
import Projects from './src/components/Projects';
import Education from './src/components/Education';
import Contact from './src/components/Contact';
import Footer from './src/components/Footer';
import { colors, spacing } from './src/styles/theme';

const { width, height } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';

export default function App() {
  const scrollViewRef = useRef(null);
  const sectionPositions = useRef({});

  const scrollToSection = (sectionName) => {
    const position = sectionPositions.current[sectionName];
    if (position !== undefined && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        y: position,
        animated: true,
      });
    }
  };

  const handleLayout = (sectionName, event) => {
    const { y } = event.nativeEvent.layout;
    sectionPositions.current[sectionName] = y;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <Header scrollToSection={scrollToSection} />
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
      >
        <View onLayout={(e) => handleLayout('home', e)} style={styles.section}>
          <Hero scrollToSection={scrollToSection} />
        </View>
        <View onLayout={(e) => handleLayout('about', e)} style={styles.section}>
          <About />
        </View>
        <View onLayout={(e) => handleLayout('experience', e)} style={styles.section}>
          <Experience />
        </View>
        <View onLayout={(e) => handleLayout('skills', e)} style={styles.section}>
          <Skills />
        </View>
        <View onLayout={(e) => handleLayout('projects', e)} style={styles.section}>
          <Projects />
        </View>
        <View onLayout={(e) => handleLayout('education', e)} style={styles.section}>
          <Education />
        </View>
        <View onLayout={(e) => handleLayout('contact', e)} style={styles.section}>
          <Contact />
        </View>
        <Footer />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl * 2,
  },
  section: {
    minHeight: isWeb ? 600 : Dimensions.get('window').height * 0.8,
  },
});
