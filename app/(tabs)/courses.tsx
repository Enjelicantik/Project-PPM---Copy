// project-ppm/app/(tabs)/courses.tsx

import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Dimensions,
    FlatList,
    Image,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { COLORS } from '../../styles/colors';

const DARK_BG = '#384259'; 
const SCREEN_WIDTH = Dimensions.get('window').width;

// 💡 PENTING: Path gambar kursus tetap dibutuhkan
const COURSE_IMAGE_AI = require('../../assets/images/ai_course.png'); 
const COURSE_IMAGE_PYTHON = require('../../assets/images/python_course.png');
const COURSE_IMAGE_BUSINESS = require('../../assets/images/business_course.png');
const COURSE_IMAGE_MATH = require('../../assets/images/math_course.png');
const COURSE_IMAGE_MACHINE = require('../../assets/images/machinelearning_course.png');


// --- INTERFACES UNTUK TIPE DATA (Type-Safe) ---
interface BaseCourse {
    id: string;
    title: string;
    image: number;
}
interface OngoingCourse extends BaseCourse {
    type: 'Ongoing';
    progress: number;
    total: number;
    dueTime: string;
}
interface CompleteCourse extends BaseCourse {
    type: 'Complete';
    rating: number;
    skill: string;
    startDate: string;
}
type CourseData = OngoingCourse | CompleteCourse;

// --- DUMMY DATA ---
const coursesData: CourseData[] = [
    { id: '1', title: 'Business Management', image: COURSE_IMAGE_BUSINESS, progress: 20, total: 50, dueTime: 'June 06, 2025', type: 'Ongoing' } as OngoingCourse,
    { id: '2', title: 'Python Programming', image: COURSE_IMAGE_PYTHON, progress: 19, total: 30, dueTime: 'August 08, 2025', type: 'Ongoing' } as OngoingCourse,
    { id: '3', title: 'Artificial Intelligence', image: COURSE_IMAGE_AI, progress: 17, total: 20, dueTime: 'May 29, 2025', type: 'Ongoing' } as OngoingCourse,
    { id: '4', title: 'Machine Learning', image: COURSE_IMAGE_MACHINE, rating: 4.4, skill: 'Skill in your mining', startDate: '02 April', type: 'Complete' } as CompleteCourse,
    { id: '5', title: 'Advanced Mathematics', image: COURSE_IMAGE_MATH, rating: 4.8, skill: 'Based on your progress in algebra', startDate: '16 June', type: 'Complete' } as CompleteCourse,
];


// --- KOMPONEN COURSE CARD ---
interface CourseCardProps {
    course: CourseData; 
}

const CourseListCard: React.FC<CourseCardProps> = ({ course }) => {
    const router = useRouter();
    let progressPercent: number;
    let progressText: string;
    
    if (course.type === 'Ongoing') {
        progressPercent = (course.progress / course.total) * 100; 
        progressText = `Progress: ${course.progress}/${course.total}`;
    } else {
        progressPercent = 100; 
        progressText = `Start: ${course.startDate}`; 
    }

    return (
        <TouchableOpacity 
            style={styles.courseCardList} 
            onPress={() => router.push(`/course/${course.id}`)}
        >
            <View style={styles.cardListImageWrapper}>
                <Image source={course.image} style={styles.cardListImage} />
            </View>
            
            <View style={styles.cardListDetails}>
                
                {/* 1. BARIS ATAS: Judul (Kiri) dan Rating (Kanan Atas) */}
                <View style={styles.cardHeaderRow}>
                    <Text style={styles.cardListTitle}>{course.title}</Text>
                    
                    {/* 💡 PERUBAHAN: Rating berada di sini, di baris judul */}
                    {course.type === 'Complete' ? (
                        <View style={styles.topRightRatingContainer}>
                            <FontAwesome name="star" size={14} color="#FFC107" />
                            <Text style={styles.ratingText}>{course.rating.toFixed(1)}</Text>
                        </View>
                    ) : null}
                </View>

                
                {/* 2. KONTEN TENGAH: Progress atau Skill */}
                {course.type === 'Ongoing' ? (
                    <>
                        <Text style={styles.cardListProgressText}>{progressText}</Text>
                        <View style={styles.progressBarBackground}>
                            <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
                        </View>
                    </>
                ) : (
                    <>
                        <Text style={styles.cardListSkillText}>{course.skill}</Text>
                    </>
                )}
                
                {/* 3. FOOTER: Due Time/Start Date (Kiri) dan Finish Tag (Kanan) */}
                <View style={styles.cardListFooter}>
                    <Text style={styles.cardListDueTime}>
                        {course.type === 'Ongoing' ? `Due Time: ${course.dueTime}` : progressText}
                    </Text>
                    
                    {course.type === 'Complete' ? (
                        // Finish Tag (sendiri)
                        <View style={styles.finishTag}>
                            <Text style={styles.finishTagText}>Finish</Text>
                            <Ionicons name="checkmark-circle" size={14} color={COLORS.success} />
                        </View>
                    ) : null}
                </View>
            </View>
        </TouchableOpacity>
    );
};


// --- LAYAR UTAMA MY COURSES ---
const CoursesScreen = () => {
    const [activeFilter, setActiveFilter] = useState<CourseData['type'] | 'All'>('Ongoing'); 
    const [searchText, setSearchText] = useState('');

    const filteredCourses = coursesData.filter(course => {
        const matchesType = activeFilter === 'All' || course.type === activeFilter;
        const matchesSearch = course.title.toLowerCase().includes(searchText.toLowerCase());
        return matchesType && matchesSearch;
    });

    const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? 40 : StatusBar.currentHeight || 20;

    const renderCourseItem = ({ item }: { item: CourseData }) => {
        return <CourseListCard course={item} />;
    };
    
    return (
        <View style={styles.container}>
            {/* 1. Bagian Atas Gelap (Title dan Subtitle) */}
            <View style={styles.topBackground}>
                <View style={[styles.header, { paddingTop: STATUS_BAR_HEIGHT + 10 }]}>
                    <View style={styles.headerTitleContainer}>
                        <Ionicons name="cloud-outline" size={30} color={COLORS.white} />
                        <Text style={styles.titleText}>My Courses</Text>
                    </View>
                    <Text style={styles.subtitleText}>Explore various quality courses to develop your skills</Text>
                </View>
            </View>

            {/* 2. Search Bar (Overlap) */}
            <View style={styles.searchBarWrapper}>
                <View style={styles.searchBarContainer}>
                    <Ionicons name="search" size={20} color={COLORS.textSecondary} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search"
                        placeholderTextColor={COLORS.textSecondary}
                        value={searchText}
                        onChangeText={setSearchText}
                    />
                </View>
            </View>

            {/* 3. Filter Buttons (Terpisah di area putih) */}
            <View style={styles.filterContainer}>
                {['All', 'Ongoing', 'Complete'].map(filter => (
                    <TouchableOpacity
                        key={filter}
                        style={[
                            styles.filterButton,
                            activeFilter === filter && styles.filterButtonActive
                        ]}
                        onPress={() => setActiveFilter(filter as 'All' | 'Ongoing' | 'Complete')}
                    >
                        <Text style={[
                            styles.filterText,
                            activeFilter === filter && styles.filterTextActive
                        ]}>
                            {filter}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Daftar Kursus */}
            <FlatList
                data={filteredCourses}
                keyExtractor={(item) => item.id}
                renderItem={renderCourseItem}
                contentContainerStyle={styles.listContentContainer}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};


// --- STYLES ---
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background, 
    },
    topBackground: {
        backgroundColor: DARK_BG,
        paddingHorizontal: 20,
        paddingBottom: 20, 
    },
    header: {
        paddingVertical: 15,
        marginBottom: 10, 
    },
    headerTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'center', 
        marginBottom: 5,
    },
    // headerLogo dihapus karena kembali ke Ionicons
    titleText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.white,
        marginLeft: 10, // 💡 PERUBAHAN: Menambahkan margin kiri untuk ikon
    },
    subtitleText: {
        fontSize: 13,
        color: COLORS.grayLight,
        textAlign: 'center', 
        marginBottom: 10, 
    },
    
    // 2. Search Bar (Overlap)
    searchBarWrapper: {
        marginTop: -30, 
        zIndex: 5, 
        paddingHorizontal: 20,
    },
    searchBarContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 10,
        paddingHorizontal: 15,
        paddingVertical: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
        color: COLORS.textPrimary,
    },

    // 3. Filter (Terpisah di area putih)
    filterContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20, 
        marginBottom: 10,
        paddingHorizontal: 20,
    },
    filterButton: {
        width: (SCREEN_WIDTH - 40 - 20) / 3, 
        backgroundColor: COLORS.grayLight, 
        borderRadius: 20,
        paddingVertical: 8,
        alignItems: 'center',
    },
    filterButtonActive: {
        backgroundColor: DARK_BG, 
    },
    filterText: {
        color: COLORS.textPrimary,
        fontWeight: '600',
    },
    filterTextActive: {
        color: COLORS.white,
    },

    // List Content Container
    listContentContainer: {
        paddingHorizontal: 20,
        paddingTop: 10, 
        paddingBottom: 100, 
    },
    
    // Course Card (List Style)
    courseCardList: {
        flexDirection: 'row',
        backgroundColor: COLORS.grayLight,
        borderRadius: 10,
        marginBottom: 15,
        padding: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 1,
    },
    cardListImageWrapper: {
        width: 80,
        height: 80,
        borderRadius: 8,
        overflow: 'hidden',
        marginRight: 15,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.grayLight,
    },
    cardListImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    cardListDetails: {
        flex: 1,
        justifyContent: 'space-between',
        // Tidak perlu absolute positioning karena menggunakan flexbox
    },
    
    // 💡 TAMBAHAN STYLE: Baris untuk Judul dan Rating
    cardHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start', // Rata atas
    },
    cardListTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
        // Flex shrink agar tidak memakan ruang rating
        flexShrink: 1, 
        marginRight: 10,
    },
    
    // 💡 TAMBAHAN STYLE: Rating Kanan Atas
    topRightRatingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },

    cardListProgressText: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginTop: 5,
    },
    cardListSkillText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 5,
    },
    progressBarBackground: {
        height: 5,
        backgroundColor: COLORS.grayLight,
        borderRadius: 5,
        overflow: 'hidden',
        marginVertical: 5,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: COLORS.primary, 
        borderRadius: 5,
    },
    cardListFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 5,
    },
    cardListDueTime: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    ratingText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
    finishTag: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#303952', 
        borderRadius: 15,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginLeft: 10,
    },
    finishTagText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.success,
        marginRight: 4,
    }
});

export default CoursesScreen;