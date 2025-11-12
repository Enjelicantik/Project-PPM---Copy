// project-ppm/app/(tabs)/_layout.tsx

import React from 'react';
import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS } from '../../styles/colors';

// Fungsi bantuan untuk membuat ikon tab
function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
  return <FontAwesome size={28} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary, // Warna ikon aktif (Biru)
        tabBarInactiveTintColor: COLORS.textSecondary, // Warna ikon non-aktif (Abu-abu)
        tabBarStyle: {
          height: 60, // Tinggi Tab Bar (sesuai desain)
          paddingBottom: 5,
          paddingTop: 5,
          borderTopColor: '#f0f0f0',
        },
        headerShown: false, // Sembunyikan header default
      }}
    >
      {/* 1. TAB HOME */}
      <Tabs.Screen
        name="index" // Merujuk ke app/(tabs)/index.tsx
        options={{
          title: 'Home',
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} />,
        }}
      />

      {/* 2. TAB COURSES */}
      <Tabs.Screen
        name="courses" // Merujuk ke app/(tabs)/courses.tsx
        options={{
          title: 'Courses',
          tabBarLabel: 'Courses',
          tabBarIcon: ({ color }) => <TabBarIcon name="book" color={color} />,
        }}
      />

      {/* 3. TAB QUIZ */}
      <Tabs.Screen
        name="quiz" // Merujuk ke app/(tabs)/quiz.tsx
        options={{
          title: 'Quiz',
          tabBarLabel: 'Quiz',
          tabBarIcon: ({ color }) => <TabBarIcon name="edit" color={color} />, // Menggunakan edit untuk Quiz
        }}
      />
      
      {/* 4. TAB PROFILE */}
      <Tabs.Screen
        name="profile" // Merujuk ke app/(tabs)/profile.tsx
        options={{
          title: 'Profile',
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color }) => <TabBarIcon name="user" color={color} />,
        }}
      />
    </Tabs>
  );
}