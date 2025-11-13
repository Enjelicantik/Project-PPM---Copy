// app/(tabs)/_layout.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TabIcon from '../../components/TabIcon';

const Tab = createBottomTabNavigator();

const PINK_COLOR = '#E91E63'; // Warna Pink sesuai desain Anda

export default function TabLayout() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: PINK_COLOR,
        tabBarInactiveTintColor: '#888',
        headerShown: false,
        tabBarStyle: { height: 60, paddingBottom: 5 },
      }}
    >
      <Tab.Screen
        name="index"
        component={() => <></>}
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <TabIcon name="home-variant-outline" color={color} label="Home" />,
          tabBarLabel: () => null, // Menghilangkan label teks bawaan
        }}
      />
      <Tab.Screen
        name="categories"
        component={() => <></>}
        options={{
          title: 'Category',
          tabBarIcon: ({ color }) => <TabIcon name="tag-multiple-outline" color={color} label="Category" />,
          tabBarLabel: () => null,
        }}
      />
      <Tab.Screen
        name="basket"
        component={() => <></>}
        options={{
          title: 'Basket',
          tabBarIcon: ({ color }) => <TabIcon name="basket-outline" color={color} label="Basket" />,
          tabBarLabel: () => null,
        }}
      />
      <Tab.Screen
        name="profile"
        component={() => <></>}
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <TabIcon name="account-outline" color={color} label="Profile" />,
          tabBarLabel: () => null,
        }}
      />
    </Tab.Navigator>
  );
}