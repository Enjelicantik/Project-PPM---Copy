// project-ppm/app/index.tsx

import React from 'react';
import { 
    View, 
    Text, 
    StyleSheet, // <<< Pastikan StyleSheet di-import dari 'react-native'
    SafeAreaView, 
    TouchableOpacity, 
    Image 
} from 'react-native';

import { router } from 'expo-router'; 
import { COLORS } from '../styles/colors';

const LOGO_IMAGE = require('../assets/images/Logo Crochet.png'); 

const WelcomeScreen = () => {

  // Fungsi yang akan dijalankan saat tombol ditekan
  const handleGetStarted = () => {
  
    console.log('Pindah ke halaman Login!');
    router.replace('./(auth)/LoginScreen'); 
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* 1. Tempat Logo */}
        <Image 
            source={LOGO_IMAGE} 
            style={styles.logo} 
            accessibilityLabel="App Logo"
        />

        {/* 2. Slogan */}
        <Text style={styles.slogan}>
          The best app for
          self-study
        </Text>

        {/* 3. Tombol "Get Started!" */}
        <TouchableOpacity 
            style={styles.button} 
            onPress={handleGetStarted}
            activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Get Started!</Text>
        </TouchableOpacity>
        
        {/* 4. Indikator Halaman (tiga titik) */}
        <View style={styles.paginationContainer}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

      </View>
    </SafeAreaView>
  );
};

// <--- BAGIAN INI SANGAT PENTING! (Tempat 'styles' Didefinisikan) --->
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background, 
  },
  container: {
    flex: 1,
    alignItems: 'center', 
    justifyContent: 'center', 
    paddingHorizontal: 20,
  },
  logo: {
    width: 80, 
    height: 80, 
    marginBottom: 50,
  },
  slogan: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 80, 
    lineHeight: 38,
  },
  button: {
    backgroundColor: COLORS.primary, 
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 8,
    shadowColor: COLORS.textPrimary, 
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  buttonText: {
    color: COLORS.background, 
    fontSize: 18,
    fontWeight: '600',
  },
  paginationContainer: {
    flexDirection: 'row',
    position: 'absolute', 
    bottom: 50,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#CCCCCC',
    marginHorizontal: 5,
  },
  activeDot: {
    width: 15, 
    backgroundColor: COLORS.textPrimary, 
  },
});

export default WelcomeScreen;