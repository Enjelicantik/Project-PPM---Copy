import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PINK_COLOR = '#E91E63';

// Tipe data untuk item menu
interface ProfileMenuItem {
  id: string;
  name: string;
  description: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  isToggle?: boolean; // Menunjukkan apakah item ini memiliki switch
}

// Data dummy menu
const menuItems: ProfileMenuItem[] = [
  { id: '1', name: 'Privacy Settings', description: 'Change your security', icon: 'lock-outline' },
  { id: '2', name: 'Mabbie Password', description: 'Password reset or number', icon: 'key-outline' },
  { id: '3', name: 'Notification Settings', description: 'Change your sessions & settings', icon: 'bell-outline', isToggle: true },
  { id: '4', name: 'Language', description: 'Change app language', icon: 'web' },
  { id: '5', name: 'Theme', description: 'Change app theme to dark or light', icon: 'theme-light-dark', isToggle: true },
  { id: '6', name: 'Help & Support', description: 'App policies to peers toy', icon: 'help-circle-outline' },
  { id: '7', name: 'Logout', description: 'Sign out from the app', icon: 'logout' },
];

interface MenuItemProps {
  item: ProfileMenuItem;
  onPress: (id: string) => void;
}

const ProfileMenuItemComponent: React.FC<MenuItemProps> = ({ item, onPress }) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);

  return (
    <TouchableOpacity style={styles.menuItem} onPress={() => onPress(item.id)} disabled={item.isToggle}>
      <MaterialCommunityIcons name={item.icon} size={24} color={PINK_COLOR} style={styles.menuIcon} />
      <View style={styles.menuTextContainer}>
        <Text style={styles.menuTitle}>{item.name}</Text>
        <Text style={styles.menuDescription}>{item.description}</Text>
      </View>
      
      {item.isToggle ? (
        // Menampilkan Switch jika item adalah toggle
        <Switch
          trackColor={{ false: "#767577", true: PINK_COLOR }}
          thumbColor={isEnabled ? "#f4f3f4" : "#f4f3f4"}
          onValueChange={toggleSwitch}
          value={isEnabled}
        />
      ) : (
        // Menampilkan panah jika item biasa
        <MaterialCommunityIcons name="chevron-right" size={24} color="#555" />
      )}
    </TouchableOpacity>
  );
};

export default function ProfileScreen() {
  
  const handleMenuItemPress = (id: string) => {
    console.log(`Menu ${id} ditekan!`);
    if (id === '7') {
      // Logika Logout
      alert('Anda telah Logout!');
    }
    // Logika navigasi ke halaman lain
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity>
          <MaterialCommunityIcons name="cog-outline" size={28} color="#fff" />
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.container}>
        {/* User Profile Card */}
        <View style={styles.profileCard}>
          <Image 
            source={{ uri: 'https://via.placeholder.com/80/FFC0CB/000000?Text=U' }} 
            style={styles.userImage} 
          />
          <Text style={styles.userName}>ENJEL</Text>
          <Text style={styles.userEmail}>anjel062053@gmail.com</Text>
          <TouchableOpacity style={styles.editProfileButton}>
            <Text style={styles.editProfileText}>Edit Profil</Text>
          </TouchableOpacity>
        </View>

        {/* Daftar Menu */}
        <View style={styles.menuSection}>
          {menuItems.map((item) => (
            <ProfileMenuItemComponent key={item.id} item={item} onPress={handleMenuItemPress} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: PINK_COLOR,
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  profileCard: {
    alignItems: 'center',
    padding: 20,
    marginHorizontal: 20,
    marginTop: -15, // Ditarik ke atas agar overlap dengan header
    backgroundColor: '#fff',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    marginBottom: 20,
  },
  userImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
    backgroundColor: '#f0f0f0',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  userEmail: {
    fontSize: 14,
    color: '#777',
    marginBottom: 10,
  },
  editProfileButton: {
    borderWidth: 1,
    borderColor: PINK_COLOR,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginTop: 5,
  },
  editProfileText: {
    color: PINK_COLOR,
    fontWeight: '600',
  },
  menuSection: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
    paddingVertical: 10,
    marginBottom: 30,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuIcon: {
    marginRight: 15,
  },
  menuTextContainer: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  menuDescription: {
    fontSize: 12,
    color: '#777',
  },
});