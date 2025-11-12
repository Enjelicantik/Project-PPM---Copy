import { FontAwesome, Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Image,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { COLORS } from '../../styles/colors';

// Asumsikan Anda memiliki gambar profile di assets
// 💡 CATATAN: Ganti path ini jika lokasi asset Anda berbeda
const PROFILE_IMAGE = require('../../assets/images/profile-placeholder.png'); 

// Warna gelap yang digunakan untuk latar belakang atas
const DARK_BG = '#384259'; 

// --- DUMMY DATA ---
const userStats = {
    coursesCompleted: 12,
    levelCompletion: 85, 
    studyTimeHours: 17, 
};

const recommendations = [
    { title: 'Advanced Mathematics', progressBase: 'Basic Algebra', level: 'Intermediate', rating: 4.8 },
    { title: 'Quantum Physics', progressBase: 'interest in science', level: 'Intermediate', rating: 4.0 },
];

// --- KOMPONEN KARTU STATISTIK ---
interface StatCardProps {
    value: string;
    label: string;
}

const StatCard: React.FC<StatCardProps> = ({ value, label }) => (
    // 💡 PERUBAHAN: Menambahkan style untuk warna latar belakang dan border radius
    <View style={[styles.statCard, { backgroundColor: DARK_BG, borderRadius: 10 }]}> 
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
    </View>
);

// --- KOMPONEN KARTU REKOMENDASI (Tidak Berubah) ---
interface RecommendationCardProps {
    title: string;
    progressBase: string;
    level: string;
    rating: number;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({ title, progressBase, level, rating }) => (
    <TouchableOpacity style={styles.recommendationCard}>
        <Text style={styles.recommendationTitle}>{title}</Text>
        <Text style={styles.recommendationSubtitle}>Based on your progress in {progressBase}</Text>

        <View style={styles.recommendationFooter}>
            <View style={styles.levelTag}>
                <Text style={styles.levelTagText}>{level}</Text>
            </View>
            <View style={styles.ratingContainer}>
                <FontAwesome name="star" size={16} color="#FFC107" />
                <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
            </View>
        </View>
    </TouchableOpacity>
);


// --- LAYAR UTAMA HOME ---
const HomeScreen = () => {
    return (
        <View style={styles.container}>
            
            {/* 1. Bagian Atas Gelap (Header dan Welcome) */}
            <View style={styles.topBackground}>
                <View style={styles.header}>
                    <Image 
                        source={PROFILE_IMAGE} 
                        style={styles.profileImage}
                    />
                    <Text style={styles.headerTitle}>Home</Text>
                    <TouchableOpacity style={styles.notificationIcon}>
                        <Ionicons name="notifications-outline" size={24} color={COLORS.white} /> 
                        <View style={styles.notificationBadge} />
                    </TouchableOpacity>
                </View>
                
                {/* Welcome Message */}
                <View style={styles.welcomeContainer}>
                    {/* Teks rata tengah sudah diterapkan di styles.welcomeText/learningJourneyText */}
                    <Text style={styles.welcomeText}>Welcome, Student!</Text>
                    <Text style={styles.learningJourneyText}>{"Let's continue your learning journey today."}</Text>
                </View>
            </View>

            {/* 2. Card Statistik TUNGGAL (Tumpang Tindih di depan Dark Background) */}
            {/* PERUBAHAN: Kini statsRowWrapper adalah card putih utamanya */}
            <View style={styles.statsRowWrapper}> 
                <View style={styles.statsRow}>
                    <StatCard value={`${userStats.coursesCompleted}`} label="course completed" />
                    <StatCard value={`${userStats.levelCompletion}%`} label="level of completion" />
                    <StatCard value={`${userStats.studyTimeHours}h`} label="study time" />
                </View>
            </View>
            
            {/* 3. Konten Lanjutan di area putih (Progress Bar & Rekomendasi) */}
            <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
                
                {/* Progress Bar Minggu Ini */}
                <View style={styles.progressContainer}>
                    <Text style={styles.progressTitle}>{"This Week's Learning Progress"}</Text>
                    <View style={styles.progressBarBackground}>
                        <View style={[styles.progressBarFill, { width: '66.6%' }]} />
                    </View>
                    <Text style={styles.progressDetail}>4 out of 6 materials have been completed</Text>
                </View>

                {/* Rekomendasi */}
                <Text style={styles.recommendationHeader}>Recommendations for You</Text>
                <View style={styles.recommendationsList}>
                    {recommendations.map((item, index) => (
                        <RecommendationCard 
                            key={index}
                            title={item.title}
                            progressBase={item.progressBase}
                            level={item.level}
                            rating={item.rating}
                        />
                    ))}
                </View>

            </ScrollView>
        </View>
    );
};

// 💡 PENTING: Penyesuaian padding status bar 
const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? 40 : StatusBar.currentHeight || 20;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background, 
    },
    
    // --- 1. Top Section Styles (Warna Gelap) ---
    topBackground: {
        backgroundColor: DARK_BG,
        paddingHorizontal: 20,
        paddingBottom: 40, 
    },
    
    // --- Header Styles (Koreksi Status Bar) ---
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 15,
        marginHorizontal: -20, 
        paddingHorizontal: 20,
        paddingTop: STATUS_BAR_HEIGHT + 10, 
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.white,
    },
    profileImage: {
        width: 35,
        height: 35,
        borderRadius: 17.5,
        backgroundColor: COLORS.white,
    },
    notificationIcon: {
        position: 'relative',
    },
    notificationBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.error, 
        borderWidth: 1,
        borderColor: DARK_BG, 
    },

    // --- Welcome Styles ---
    welcomeContainer: {
        alignItems: 'center', 
        marginBottom: 20,
        paddingTop: 10,
    },
    welcomeText: {
        fontSize: 30,
        fontWeight: 'bold',
        color: COLORS.white, 
        textAlign: 'center',
    },
    learningJourneyText: {
        fontSize: 12,
        color: COLORS.grayLight,
        textAlign: 'center',
    },

    // --- 2. Statistic Card TUNGGAL ---
    statsRowWrapper: {
        position: 'absolute', 
        top: 190, 
        left: 20,
        right: 20,
        zIndex: 10, 
        // PROPERTI BARU UNTUK MENJADIKANNYA CARD TUNGGAL
        backgroundColor: COLORS.white, 
        borderRadius: 15,
        padding: 15, // Padding di sekitar 3 stat card
        // SHADOW
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2, 
        shadowRadius: 5,
        elevation: 5, 
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%', // Memastikan flexbox mengisi lebar wrapper
    },
    // PERUBAHAN: StatCard kini mengambil 33.3% dari lebar statsRow, 
    // dan SHADOW dihilangkan karena sudah ada di wrapper.
    statCard: {
        width: '32%', 
        // Menggunakan padding vertikal saja, bukan padding horizontal besar
        paddingVertical: 10,
        alignItems: 'center',
        // Menghilangkan shadow dan background karena sudah ada di wrapper
    },
    // 💡 PERUBAHAN: Mengubah warna teks menjadi putih
    statValue: {
        fontSize: 25,
        fontWeight: 'bold',
        color: COLORS.white, 
        marginBottom: 5,
    },
    // 💡 PERUBAHAN: Mengubah warna label menjadi putih/abu-abu terang
    statLabel: {
        fontSize: 11,
        // Menggunakan COLORS.white agar kontras dengan latar belakang gelap
        color: COLORS.white, 
        textAlign: 'center',
    },
    
    // --- 3. Scroll Content Styles ---
    scrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 40,
        // Memberikan ruang kosong di awal ScrollView 
        // agar konten dimulai di bawah kartu yang melayang.
        paddingTop: 100, 
    },
    
    // --- Progress Bar & Recommendations (Tidak Berubah) ---
    progressContainer: {
        backgroundColor: COLORS.grayLight,
        borderRadius: 10,
        padding: 15,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 1,
    },
    progressTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 10,
    },
    progressBarBackground: {
        height: 10,
        backgroundColor: COLORS.grayLight,
        borderRadius: 5,
        overflow: 'hidden',
        marginBottom: 5,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: COLORS.primary, 
        borderRadius: 5,
    },
    progressDetail: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    recommendationHeader: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 15,
    },
    recommendationsList: {},
    recommendationCard: {
        backgroundColor: COLORS.grayLight,
        borderRadius: 10,
        padding: 15,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 1,
    },
    recommendationTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 5,
    },
    recommendationSubtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginBottom: 15,
    },
    recommendationFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    levelTag: {
        backgroundColor: '#303952',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 5,
    },
    levelTagText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.white,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        marginLeft: 5,
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
});

export default HomeScreen;