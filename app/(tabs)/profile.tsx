// project-ppm/app/(tabs)/profile.tsx

import React from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    SafeAreaView, 
    ScrollView, 
    TouchableOpacity, 
    Alert 
} from 'react-native';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../styles/colors';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/auth'; // Import useAuth untuk fungsi signOut

// --- DATA MENU SETTING ---
const settingsMenu = [
    { icon: 'user-circle-o', name: 'Edit Profile', action: 'edit' },
    { icon: 'lock', name: 'Change Password', action: 'password' },
    { icon: 'bell-o', name: 'Notifications', action: 'notifications' },
    { icon: 'file-text-o', name: 'Terms & Conditions', action: 'terms' },
    { icon: 'info-circle', name: 'Help & Support', action: 'help' },
];

// --- KOMPONEN ITEM MENU ---
const MenuItem: React.FC<{ item: typeof settingsMenu[0] }> = ({ item }) => {
    return (
        <TouchableOpacity style={styles.menuItem} onPress={() => console.log(`Navigating to ${item.name}`)}>
            <View style={styles.menuLeft}>
                <FontAwesome name={item.icon as any} size={24} color={COLORS.primary} style={styles.menuIcon} />
                <Text style={styles.menuText}>{item.name}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>
    );
};


// --- LAYAR UTAMA PROFILE ---
const ProfileScreen = () => {
    // Ambil fungsi signOut dari Auth Context
    const { signOut } = useAuth();
    
    // Data dummy user
    const user = {
        name: 'Alexander',
        email: 'alex.doe@example.com',
        initials: 'AD'
    };

    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to log out?",
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                { 
                    text: "Logout", 
                    onPress: () => signOut() // Panggil fungsi signOut untuk mengubah status otentikasi
                }
            ]
        );
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Profile</Text>
            </View>
            
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                
                {/* Bagian Info Pengguna */}
                <View style={styles.userInfoContainer}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{user.initials}</Text>
                    </View>
                    <Text style={styles.userName}>{user.name}</Text>
                    <Text style={styles.userEmail}>{user.email}</Text>
                    
                    {/* Edit Profile Button (sesuai desain) */}
                    <TouchableOpacity style={styles.editProfileButton}>
                        <Text style={styles.editProfileText}>Edit Profile</Text>
                    </TouchableOpacity>
                </View>

                {/* Bagian Menu Pengaturan */}
                <View style={styles.menuContainer}>
                    <Text style={styles.sectionTitle}>Settings</Text>
                    {settingsMenu.map((item) => (
                        <MenuItem key={item.name} item={item} />
                    ))}
                </View>

                {/* Tombol Logout */}
                <View style={styles.logoutButtonWrapper}>
                    <Button 
                        title="Logout" 
                        onPress={handleLogout} 
                        style={styles.logoutButton}
                    />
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
    header: {
        paddingTop: 10,
        paddingHorizontal: 20,
        marginBottom: 10,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
    scrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 40, // Ruang di bawah
    },
    
    // --- User Info Styles ---
    userInfoContainer: {
        alignItems: 'center',
        paddingVertical: 30,
        backgroundColor: COLORS.white,
        borderRadius: 15,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    avatarText: {
        color: COLORS.white,
        fontSize: 32,
        fontWeight: 'bold',
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 5,
    },
    userEmail: {
        fontSize: 16,
        color: COLORS.textSecondary,
        marginBottom: 15,
    },
    editProfileButton: {
        borderWidth: 1,
        borderColor: COLORS.primary,
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
    },
    editProfileText: {
        color: COLORS.primary,
        fontWeight: '600',
    },
    
    // --- Menu Settings Styles ---
    menuContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 15,
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        paddingVertical: 10,
        paddingHorizontal: 5,
    },
    menuItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.grayLight,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuIcon: {
        marginRight: 15,
        width: 30, // untuk memastikan teks sejajar
        textAlign: 'center',
    },
    menuText: {
        fontSize: 16,
        color: COLORS.textPrimary,
    },
    
    // --- Logout Button Styles ---
    logoutButtonWrapper: {
        paddingHorizontal: 20,
    },
    logoutButton: {
        backgroundColor: COLORS.error, // Gunakan warna merah untuk Logout
    }
});

export default ProfileScreen;