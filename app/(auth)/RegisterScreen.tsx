import React, { useState, useMemo } from 'react'; 
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import Checkbox from 'expo-checkbox';
import { COLORS } from '../../styles/colors'; 

import InputField from '../../components/common/InputField';
import Button from '../../components/common/Button'; 
import PhoneInputWithCountry from '../../components/common/PhoneInputWithCountry'; // <-- Import komponen baru

const LOGO_IMAGE = require('../../assets/images/logo.png'); 

const RegisterScreen = () => {
    const [agreed, setAgreed] = useState(false);
    // State untuk input
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    // State baru untuk menyimpan kode negara
    const [countryCode, setCountryCode] = useState('+62'); 
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Tombol aktif HANYA JIKA 'agreed' adalah true dan semua field penting terisi
    const isButtonDisabled = useMemo(() => {
        // Tambahkan validasi dasar untuk input
        const isFormValid = username.length > 0 && 
                            email.length > 0 && 
                            phone.length > 0 && 
                            password.length >= 6 && 
                            password === confirmPassword;

        return !agreed || !isFormValid;
    }, [agreed, username, email, phone, password, confirmPassword]);

    // Warna tombol akan diatur oleh komponen Button, 
    // tapi kita pertahankan logic di sini untuk penentuan status disabled
    const buttonColor = isButtonDisabled ? '#B0B0B0' : COLORS.primary; 

    const handleRegister = () => {
        if (isButtonDisabled) {
            Alert.alert(
                'Invalid Form', 
                'Harap lengkapi semua bidang dan setujui syarat dan ketentuan.'
            );
            return;
        }
        
        console.log('Melakukan Registrasi dengan data:');
        console.log(`Username: ${username}`);
        console.log(`Email: ${email}`);
        console.log(`Phone: ${countryCode} ${phone}`); // Menggunakan kode negara
        
        // Setelah registrasi berhasil, arahkan ke layar OTP
        router.push('./(auth)/OTPScreen'); 
    };
    
    const handleHelpCenter = () => {
        console.log('Mengunjungi Help Center...');
    };
    
    const handleTerms = () => {
        console.log('Melihat Syarat dan Ketentuan...');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
                <View style={styles.container}>
                    
                    {/* Logo */}
                    <Image source={LOGO_IMAGE} style={styles.logo} />

                    {/* Judul */}
                    <Text style={styles.title}>Register</Text>
                    <Text style={styles.subtitle}>Enter your details to register</Text>

                    {/* Form Register */}
                    <View style={styles.form}>
                        {/* Input Fields */}
                        <InputField label="Username:" placeholder="Enter Your Username" value={username} onChangeText={setUsername} />
                        <InputField label="Email:" placeholder="Enter Your Email Address" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} />
                        
                        {/* INPUT PHONE BARU DENGAN PEMILIH NEGARA */}
                        <PhoneInputWithCountry 
                            label="Phone Number:" 
                            placeholder="Phone Number" 
                            value={phone} 
                            onChangeText={setPhone}
                            selectedCountryCode={countryCode} // Meneruskan state kode negara
                            onSelectCountry={setCountryCode} // Update state kode negara
                        />

                        <InputField label="Password:" placeholder="Enter Your Password" secureTextEntry={true} value={password} onChangeText={setPassword} />
                        <InputField label="Confirm Password:" placeholder="Enter Your Confirmation Password" secureTextEntry={true} value={confirmPassword} onChangeText={setConfirmPassword} />

                        {/* Terms and Conditions Checkbox */}
                        <View style={styles.checkboxContainer}>
                            <Checkbox 
                                value={agreed} 
                                onValueChange={setAgreed} 
                                color={agreed ? COLORS.primary : '#ccc'}
                            />
                            <TouchableOpacity onPress={handleTerms}>
                                <Text style={styles.checkboxLabel}>I agree with the <Text style={styles.termsLink}>terms and conditions</Text></Text>
                            </TouchableOpacity>
                        </View>

                        {/* Tombol Next */}
                        <Button 
                            title="Next" 
                            onPress={handleRegister} 
                            disabled={isButtonDisabled} // Meneruskan status disabled
                            style={styles.nextButton} // Warna akan diatur oleh prop 'disabled' di komponen Button
                        />
                        
                        {/* Help Center Link */}
                        <View style={styles.helpContainer}>
                            <Text style={styles.helpText}>Need help? Visit our </Text>
                            <TouchableOpacity onPress={handleHelpCenter}>
                                <Text style={styles.helpLink}>help center</Text>
                            </TouchableOpacity>
                        </View>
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
        marginBottom: 40,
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
    form: {
        width: '100%',
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
        marginTop: 10,
    },
    checkboxLabel: {
        marginLeft: 8,
        fontSize: 14,
        color: '#666',
    },
    termsLink: { 
        color: COLORS.primary, 
        fontWeight: 'bold',
        textDecorationLine: 'underline',
    },
    nextButton: {
      marginTop: 0, 
    },
    helpContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 40,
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

export default RegisterScreen;