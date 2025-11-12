// app/_layout.tsx

import { Stack, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { AuthProvider, useAuth } from '../context/auth';

function RootLayoutNav() {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Jika sudah selesai loading, lakukan navigasi berdasarkan auth state
    if (!isLoading) {
      if (isAuthenticated) {
        // User sudah login, bawa ke home (tabs)
        router.replace('./(tabs)');
      } else {
        // User belum login, bawa ke welcome screen
        router.replace('/');
      }
    }
  }, [isAuthenticated, isLoading, router]);

  // Tampilkan splash atau loading screen saat app melakukan pengecekan token
  if (isLoading) {
    return (
      <Stack>
        <Stack.Screen 
          name="index" 
          options={{ headerShown: false }} 
        />
      </Stack>
    );
  }

  return (
    <Stack>
      {/* Jika belum login, tampilkan welcome + auth screens */}
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="course/[id]" options={{ headerShown: false }} />
      
      {/* Not found screen */}
      <Stack.Screen name="+not-found" options={{ title: 'Oops!', headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}