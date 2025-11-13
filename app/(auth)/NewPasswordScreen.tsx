// project-ppm/app/(auth)/NewPasswordScreen.tsx

import { router } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../styles/colors';

// Komponen yang sudah kita buat
import Button from '../../components/common/Button';
import InputField from '../../components/common/InputField';

const LOGO_IMAGE = require('../../assets/images/logo.png'); 

const NewPasswordScreen = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const handleSubmit = () => {
    if (!newPassword || !confirmPassword) {
      alert('Password fields cannot be empty.');
      return;
    }
    if (newPassword !== confirmPassword) {
      alert('New Password and Confirm Password do not match!');
      return;
    }
    
    console.log('Password has been successfully reset. Redirecting to success screen...');

    // Jika sukses, arahkan ke layar sukses reset password
    router.replace('/(auth)/ResetSuccessScreen'); 
  };
  
  const handleHelpCenter = () => {
    console.log('Mengunjungi Help Center...');
  };
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.container}>
          
          {/* Logo */}
          <Image source={LOGO_IMAGE} style={styles.logo} />

          <Text style={styles.title}>Reset Password</Text>
          
          {/* 1. Input Kata Sandi Baru */}
          <InputField 
            label="New Password:"
            placeholder="Enter New Password"
            secureTextEntry={true}
            value={newPassword}
            onChangeText={setNewPassword}
          />
            
          {/* 2. Input Konfirmasi Kata Sandi */}
          <InputField 
            label="Confirm New Password:"
            placeholder="Enter Confirm New Password"
            secureTextEntry={true}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          
          {/* Tombol Submit */}
          <Button 
            title="Submit" 
            onPress={handleSubmit} 
            style={styles.submitButton}
          />

          {/* Link Help Center */}
          <View style={styles.helpContainer}>
              <Text style={styles.helpText}>Need help? Visit our </Text>
              <TouchableOpacity onPress={handleHelpCenter}>
                  <Text style={styles.helpLink}>help center</Text>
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
        marginBottom: 80, 
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 40, 
        marginTop: 50,
    },
    confirmInput: {
      marginBottom: 0,
    },
    submitButton: {
      marginTop: 40,
    },
    helpContainer: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: -30, 
        justifyContent: 'center',
    },
    helpText: {
        fontSize: 16,
        color: '#888',
    },
    helpLink: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
});

export default NewPasswordScreen;