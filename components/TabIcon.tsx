// components/TabIcon.tsx
import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View, Text } from 'react-native';

interface TabIconProps {
  name: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
  label: string;
}

const TabIcon: React.FC<TabIconProps> = ({ name, color, label }) => {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <MaterialCommunityIcons name={name} color={color} size={24} />
      <Text style={{ color, fontSize: 10 }}>{label}</Text>
    </View>
  );
};

export default TabIcon;