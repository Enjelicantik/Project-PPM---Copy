// project-ppm/app/(auth)/LoginScreen.tsx

import { FontAwesome } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../context/auth';
import { COLORS } from '../../styles/colors';

// Asumsi Anda telah membuat komponen ini di lokasi yang benar
import Button from '../../components/common/Button';
import InputField from '../../components/common/InputField';

const LOGO_IMAGE = require('../../assets/images/logo.png'); // Pastikan path logo benar

const LoginScreen = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const { signIn } = useAuth();
  
  const handleSubmit = () => {
    // Simulasi validasi sederhana
    if (username.trim() === '' || password.trim() === '') {
      alert('Please enter your username/email and password.');
      return;
    }

    // Lakukan proses otentikasi (simulasi)
    console.log('Attempting to log in...');
    
    // Panggil signIn untuk update auth state
    signIn();
    
    // Navigasi otomatis akan terjadi via useEffect di _layout.tsx
    // Jadi kita tidak perlu router.replace di sini
  };
  
  const handleRegister = () => {
    router.push('./(auth)/RegisterScreen');
  };

  const handleForgotPassword = () => {
    router.push('./(auth)/ForgotPasswordScreen');
  };
  
  const handleGoogleLogin = () => {
    alert('Google Login logic not implemented yet.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
            
            {/* Logo */}
            <Image source={LOGO_IMAGE} style={styles.logo} />

            <Text style={styles.title}>Login</Text>
            
            <Text style={styles.subtitle}>Enter your username and password to login</Text>

            {/* Input Email/Username */}
            <InputField 
                label="Email/Username:"
                placeholder="Enter Your Email or Username"
                keyboardType="email-address"
                value={username}
                onChangeText={setUsername}
            />

            {/* Input Password */}
            <InputField 
                label="Password:"
                placeholder="Enter Your Password"
                secureTextEntry={true}
                value={password}
                onChangeText={setPassword}
            />

            {/* Link Forgot Password */}
            <TouchableOpacity onPress={handleForgotPassword} style={styles.forgotPassword}>
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Tombol Login */}
            <Button title="Login" onPress={handleSubmit} style={styles.loginButton} />

            {/* Pemisah "Or" */}
            <View style={styles.orContainer}>
                <View style={styles.line} />
                <Text style={styles.orText}>Or login in with</Text>
                <View style={styles.line} />
            </View>

            {/* Tombol Google Login */}
            <TouchableOpacity onPress={handleGoogleLogin} style={styles.googleButton}>
                <FontAwesome name="google" size={24} color={COLORS.textPrimary} style={{marginRight: 10}} />
                <Text style={styles.googleButtonText}>Google</Text>
            </TouchableOpacity>

            {/* Link Register */}
            <View style={styles.registerContainer}>
                <Text style={styles.registerText}>{"Don't have an account?"} </Text>
                <TouchableOpacity onPress={handleRegister}>
                    <Text style={styles.registerLink}>Register</Text>
                </TouchableOpacity>
            </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 30,
        paddingVertical: 50,
    },
    container: {
        alignItems: 'center',
    },
    logo: {
        width: 60,
        height: 60,
        marginBottom: 50,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 40,
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginTop: -10,
        marginBottom: 20,
    },
    forgotPasswordText: {
        color: COLORS.textPrimary,
        fontSize: 14,
        fontWeight: '600',
    },
    loginButton: {
        marginTop: 10,
    },
    
    // Gaya untuk "Or"
    orContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 30,
        width: '100%',
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#E0E0E0',
    },
    orText: {
        marginHorizontal: 15,
        color: '#888',
        fontSize: 14,
        fontWeight: '600',
    },
    
    // Gaya untuk Google Button
    googleButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        paddingVertical: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        backgroundColor: '#fff',
    },
    googleButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },

    // Gaya untuk Register
    registerContainer: {
        flexDirection: 'row',
        marginTop: 40,
        justifyContent: 'center',
    },
    registerText: {
        fontSize: 16,
        color: '#888',
    },
    registerLink: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
});

export default LoginScreen;