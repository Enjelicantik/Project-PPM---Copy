// project-ppm/app/(auth)/_layout.tsx

import { Stack } from 'expo-router';

// Layout ini akan membungkus semua layar autentikasi (Login, Register, Forgot Password, dll.)
export default function AuthLayout() {
  return (
    // Gunakan Stack Navigator untuk memastikan semua layar auth berada dalam alur yang sama
    <Stack screenOptions={{ 
      headerShown: false // Sembunyikan header untuk semua layar di grup ini
    }}/>
  );
}