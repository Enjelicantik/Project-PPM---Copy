// app/(tabs)/quiz.tsx

import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    FlatList, // Untuk Category Tabs
    Platform,
    SafeAreaView, // Untuk pop-up Alert
    ScrollView, // Untuk Platform-specific code
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { COLORS } from '../../styles/colors'; // Sesuaikan path jika perlu

// 1. --- DUMMY DATA ---
interface QuizItem {
    id: string;
    title: string;
    iconName: 'logo-python' | 'barbell-outline' | 'book-outline'; // Contoh ikon
    iconColor: string;
    questions: number;
    duration: string;
    category: 'Computer' | 'Science' | 'Mathematic' | 'Popular';
}

const quizData: QuizItem[] = [
    {
        id: 'py_01',
        title: 'Python Programming',
        iconName: 'logo-python',
        iconColor: '#384259',
        questions: 10,
        duration: '1 hour 15 min',
        category: 'Computer',
    },
    {
        id: 'da_02',
        title: 'Design Analysis',
        iconName: 'barbell-outline', // Menggunakan ikon yang mirip di UI Anda
        iconColor: '#D9537B',
        questions: 10,
        duration: '1 hour 15 min',
        category: 'Science',
    },
    {
        id: 'ml_03',
        title: 'Machine Learning',
        iconName: 'book-outline', // Menggunakan ikon yang mirip di UI Anda
        iconColor: '#384259',
        questions: 10,
        duration: '1 hour 15 min',
        category: 'Computer',
    },
    // Tambahkan lebih banyak data untuk kategori lain
];

const categories = ['Popular', 'Science', 'Mathematic', 'Computer'];

// 2. --- KOMPONEN CARD QUIZ ---
interface QuizCardProps {
    quiz: QuizItem;
    isSelected: boolean;
    onPress: () => void;
}

const QuizCard: React.FC<QuizCardProps> = ({ quiz, isSelected, onPress }) => {
    return (
        <TouchableOpacity 
            style={[
                styles.quizCard, 
                // 💡 Efek Border saat terpilih (sesuai UI)
                isSelected && styles.quizCardSelected
            ]} 
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={styles.quizIconContainer}>
                <Ionicons 
                    name={quiz.iconName} 
                    size={36} 
                    color={quiz.iconColor} 
                />
            </View>
            <View style={styles.quizInfo}>
                <Text style={styles.quizTitle}>{quiz.title}</Text>
                <View style={styles.detailRow}>
                    <Ionicons name="document-text-outline" size={16} color={COLORS.textSecondary} />
                    <Text style={styles.quizDetailText}>{quiz.questions} Question</Text>
                </View>
                <View style={styles.detailRow}>
                    <Ionicons name="time-outline" size={16} color={COLORS.textSecondary} />
                    <Text style={styles.quizDetailText}>{quiz.duration}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};


// 3. --- KOMPONEN UTAMA (Quiz Screen) ---
const QuizScreen = () => {
    const router = useRouter();
    
    // State untuk kategori yang dipilih
    const [activeCategory, setActiveCategory] = useState<string>('Popular');
    
    // State untuk ID quiz yang sedang dipilih
    const [selectedQuizId, setSelectedQuizId] = useState<string | null>(null);

    // Filter data berdasarkan kategori aktif
    const filteredQuizData = quizData.filter(item => 
        activeCategory === 'Popular' || item.category === activeCategory
    );

    // Cek apakah ada quiz yang dipilih untuk tombol 'Start Quiz'
    const isQuizSelected = selectedQuizId !== null;
    
    // Handle klik tombol Start Quiz
    const handleStartQuiz = () => {
    if (isQuizSelected) {
        const selectedQuiz = quizData.find(q => q.id === selectedQuizId);
        
        // --- LOGIKA ALERT TETAP SAMA ---
        Alert.alert(
            "Mulai Quiz",
            `Anda siap memulai Quiz ${selectedQuiz?.title}?`,
            [
                {
                    text: "Batal",
                    style: "cancel",
                },
                { 
                    text: "Mulai", 
                    onPress: () => {
                        // 🚀 PERBAIKAN UTAMA: Menggunakan Objek Rute
                        router.push({
                            pathname: "/quiz/[id]", // Nama rute dinamis yang dideklarasikan
                            params: { id: selectedQuizId } // Mengirimkan nilai ID sebagai parameter
                        });
                    } 
                }
            ]
        );
    } else {
        Alert.alert("Perhatian", "Pilih salah satu Quiz Card untuk memulai.");
    }
};
    
    // Menggunakan SafeAreaView untuk header
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                
                {/* 🚨 PERHATIAN: Stack.Screen hanya perlu jika Anda ingin menyesuaikan header Expo Router. 
                   Karena kita membuat header custom, pastikan header Expo Router di _layout.tsx disembunyikan. 
                   Namun, untuk keamanan, kita tetap menggunakan Stack.Screen untuk judul tab. 
                */}
                <Stack.Screen options={{ title: 'Quiz', headerShown: false }} />
                
                {/* 4. HEADER CUSTOM */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="chevron-back" size={28} color={COLORS.white} />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Quiz</Text>
                    <View style={{ width: 28 }} />
                </View>
                
                {/* 5. GREETING & SEARCH BAR */}
                <View style={styles.contentWrapper}>
                    <Text style={styles.greetingText}>Hello, Enjeli</Text>
                    <Text style={styles.instructionText}>{"Let's test your knowledge"}</Text>
                    
                    <View style={styles.searchBar}>
                        <Ionicons name="search" size={20} color={COLORS.textSecondary} style={styles.searchIcon} />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search"
                            placeholderTextColor={COLORS.textSecondary}
                        />
                    </View>
                </View>
                
                {/* 6. CATEGORY TABS */}
                <View style={styles.categoryContainer}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        {categories.map(category => (
                            <TouchableOpacity
                                key={category}
                                style={[
                                    styles.categoryTab,
                                    activeCategory === category && styles.categoryTabActive,
                                ]}
                                onPress={() => setActiveCategory(category)}
                            >
                                <Text style={[
                                    styles.categoryText,
                                    activeCategory === category && styles.categoryTextActive
                                ]}>
                                    {category}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* 7. QUIZ LIST */}
                <FlatList
                    data={filteredQuizData}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <QuizCard
                            quiz={item}
                            isSelected={item.id === selectedQuizId}
                            onPress={() => setSelectedQuizId(item.id === selectedQuizId ? null : item.id)}
                        />
                    )}
                />

                {/* 8. START QUIZ BUTTON (Dynamic Color) */}
                <View style={styles.bottomButtonContainer}>
                    <TouchableOpacity
                        style={[
                            styles.startButton,
                            // 💡 LOGIKA WARNA DINAMIS
                            { 
                                backgroundColor: isQuizSelected ? COLORS.primary : COLORS.grayLight,
                            }
                        ]}
                        onPress={handleStartQuiz}
                        disabled={!isQuizSelected}
                    >
                        <Text style={styles.startButtonText}>Start Quiz</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

// 4. --- STYLES ---
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background, // Warna latar belakang di bawah tab bar
    },
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    // Header (Background gelap sesuai UI)
    header: {
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 0,
        paddingBottom: 15,
        paddingHorizontal: 20,
        backgroundColor: COLORS.primary, // Menggunakan warna gelap (textPrimary di colors.tsx)
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.white,
    },
    backButton: {
        padding: 5,
    },
    // Area di bawah header gelap
    contentWrapper: {
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20, // Untuk jarak antara teks dan search bar
        backgroundColor: COLORS.primary,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        // Properti ini mungkin perlu diatur pada layout utama agar melengkung di tepi bawah header
        // Tapi kita akan buat efek melengkung palsu di sini
        marginBottom: -10, // Overlap ke area putih di bawah
    },
    greetingText: {
        fontSize: 14,
        color: COLORS.white,
        opacity: 0.8,
    },
    instructionText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.white,
        marginBottom: 15,
    },
    // Search Bar
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 15,
        paddingHorizontal: 15,
        paddingVertical: Platform.OS === 'ios' ? 12 : 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
        width: '100%',
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: COLORS.textPrimary,
    },
    // Category Tabs
    categoryContainer: {
        paddingVertical: 15,
        paddingHorizontal: 20,
    },
    categoryTab: {
        backgroundColor: COLORS.grayLight,
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingVertical: 8,
        marginRight: 10,
    },
    categoryTabActive: {
        backgroundColor: COLORS.primary, // Warna biru aktif
    },
    categoryText: {
        color: COLORS.textPrimary,
        fontWeight: '500',
    },
    categoryTextActive: {
        color: COLORS.white,
    },
    // Quiz List
    listContainer: {
        paddingHorizontal: 20,
        paddingBottom: 100, // Ruang untuk tombol start quiz
    },
    quizCard: {
        flexDirection: 'row',
        backgroundColor: COLORS.white,
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
        alignItems: 'center',
        // Shadow card
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
        borderWidth: 1,
        borderColor: COLORS.white, // Border default
    },
    quizCardSelected: {
        borderColor: COLORS.primary, // Border biru saat terpilih
        borderWidth: 2,
    },
    quizIconContainer: {
        width: 60,
        height: 60,
        borderRadius: 10,
        backgroundColor: COLORS.grayLight, // Latar belakang ikon
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    quizInfo: {
        flex: 1,
    },
    quizTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        marginBottom: 5,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 2,
    },
    quizDetailText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginLeft: 5,
    },
    // Bottom Button (Start Quiz)
    bottomButtonContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: COLORS.background, // Latar belakang tombol (putih)
        borderTopWidth: 1,
        borderTopColor: COLORS.grayLight,
    },
    startButton: {
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        // Warna akan diatur secara dinamis di komponen utama
    },
    startButtonText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
    }
});

export default QuizScreen;