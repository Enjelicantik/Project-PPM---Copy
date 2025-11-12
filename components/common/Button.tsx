// project-ppm/components/common/Button.tsx

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps, ViewStyle } from 'react-native';
import { COLORS } from '../../styles/colors'; 

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'outline';
  style?: ViewStyle;
  // Prop 'disabled' sudah ada melalui extends TouchableOpacityProps
}

const Button: React.FC<ButtonProps> = ({ 
    title, 
    onPress, 
    variant = 'primary', 
    style, 
    disabled = false, // Ambil prop disabled
    ...rest 
}) => {
  const isPrimary = variant === 'primary';
  
  // Tentukan warna latar belakang dan text berdasarkan status 'disabled'
  const buttonStyle = [
    styles.base,
    isPrimary ? styles.primaryButton : styles.outlineButton,
    // 1. Tambahkan style DISABLED jika tombol non-aktif
    disabled && isPrimary && styles.disabledPrimaryButton, 
    style
  ];

  const textStyle = [
    isPrimary ? styles.primaryText : styles.outlineText,
    // 2. Tambahkan style TEXT DISABLED jika tombol non-aktif
    disabled && styles.disabledText,
  ];
  
  return (
    <TouchableOpacity
      style={buttonStyle} // Gunakan style dinamis
      onPress={onPress}
      activeOpacity={disabled ? 1 : 0.8} // Kurangi activeOpacity jika disabled
      disabled={disabled} // Meneruskan prop disabled ke TouchableOpacity
      {...rest}
    >
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    width: '100%',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  
  // --- Style Primary (Aktif) ---
  primaryButton: {
    backgroundColor: COLORS.primary, // Warna Biru (Asumsi: COLORS.primary adalah biru)
    shadowColor: COLORS.primary, 
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  primaryText: {
    color: COLORS.background, // Putih
    fontSize: 18,
    fontWeight: '600',
  },

  // --- Style Outline (Aktif) ---
  outlineButton: {
    backgroundColor: 'transparent',
    borderColor: COLORS.primary,
    borderWidth: 1,
  },
  outlineText: {
    color: COLORS.primary,
    fontSize: 18,
    fontWeight: '600',
  },

  // --- Style Disabled (Non-Aktif) ---
  disabledPrimaryButton: {
    backgroundColor: '#B0B0B0', // Warna Abu-abu solid saat disabled
    // Hapus efek bayangan saat disabled
    shadowOpacity: 0, 
    elevation: 0, 
  },
  disabledText: {
    color: '#E0E0E0', // Warna teks yang lebih terang (misal: putih pucat)
  },
});

export default Button;