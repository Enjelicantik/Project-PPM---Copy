import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { COLORS } from '../../styles/colors';

// Data negara sederhana (simulasi)
const countryData = [
  { flag: '🇮🇩', code: '+62', name: 'Indonesia' },
  { flag: '🇸🇬', code: '+65', name: 'Singapore' },
  { flag: '🇲🇾', code: '+60', name: 'Malaysia' },
  { flag: '🇺🇸', code: '+1', name: 'United States' },
  // Anda bisa menambahkan lebih banyak negara di sini
];

interface PhoneInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  onSelectCountry: (code: string) => void;
  selectedCountryCode: string;
}

const PhoneInputWithCountry: React.FC<PhoneInputProps> = ({ 
    label, 
    placeholder, 
    value, 
    onChangeText, 
    onSelectCountry,
    selectedCountryCode
}) => {
    // State untuk mengontrol negara yang dipilih
    const [selectedCountry, setSelectedCountry] = useState(countryData[0]);

    // Fungsi simulasi untuk menampilkan picker negara
    const showCountryPicker = () => {
        // Karena kita tidak menggunakan library pihak ketiga, kita simulasi
        // dengan menampilkan Alert. Di implementasi nyata, ini akan membuka modal.
        const options = countryData.map(c => `${c.flag} ${c.name} (${c.code})`);

        Alert.alert(
            "Select Country Code",
            "Pilih kode negara Anda:",
            options.map((option, index) => ({
                text: option,
                onPress: () => {
                    const country = countryData[index];
                    setSelectedCountry(country);
                    onSelectCountry(country.code); 
                }
            }))
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.inputRow}>
                
                {/* Bagian Country Selector (Bendera dan Kode) */}
                <TouchableOpacity 
                    style={styles.countrySelector} 
                    onPress={showCountryPicker}
                >
                    <Text style={styles.flagText}>{selectedCountry.flag}</Text>
                    <Text style={styles.countryCodeText}>{selectedCountry.code}</Text>
                    <Text style={styles.dropdownIcon}>▼</Text>
                </TouchableOpacity>

                {/* Bagian Input Nomor Telepon */}
                <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor="#A0A0A0"
                    keyboardType="phone-pad"
                    value={value}
                    onChangeText={onChangeText}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 10,
        backgroundColor: '#fff',
        paddingHorizontal: 5,
        height: 55,
        
        // Tambahkan shadow agar terlihat lebih baik
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    countrySelector: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        borderRightWidth: 1,
        borderRightColor: '#E0E0E0',
        height: '100%',
    },
    flagText: {
        fontSize: 20,
        marginRight: 5,
    },
    countryCodeText: {
        fontSize: 16,
        color: COLORS.textPrimary,
        fontWeight: '500',
        marginRight: 5,
    },
    dropdownIcon: {
        fontSize: 10,
        color: '#888',
        marginLeft: 5,
    },
    input: {
        flex: 1,
        paddingHorizontal: 10,
        fontSize: 16,
        color: COLORS.textPrimary,
        height: '100%',
    },
});

export default PhoneInputWithCountry;