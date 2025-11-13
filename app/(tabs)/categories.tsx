// app/(tabs)/categories.tsx
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PINK_COLOR = '#E91E63';

// Data Kategori sesuai desain Anda
const categoriesData = [
  { id: '1', title: 'Aksesoris & Fashion', icon: 'tshirt-crew-outline', color: '#6A1B9A', products: 124 },
  { id: '2', title: 'Amigurumi & Boneka', icon: 'teddy-bear', color: '#00796B', products: 87 },
  { id: '3', title: 'Dekorasi Rumah', icon: 'lightbulb-outline', color: '#D32F2F', products: 50 },
  { id: '4', title: 'Bayi & Anak', icon: 'baby-carriage', color: '#1976D2', products: 65 },
  // Anda bisa tambahkan kategori lain di sini
];

interface CategoryItemProps {
  item: typeof categoriesData[0];
  onPress: () => void;
}

const CategoryItem: React.FC<CategoryItemProps> = ({ item, onPress }) => (
  <TouchableOpacity style={styles.categoryCard} onPress={onPress}>
    <View style={[styles.iconContainer, { backgroundColor: item.color + '20' }]}>
      <MaterialCommunityIcons name={item.icon as any} size={30} color={item.color} />
    </View>
    <View style={styles.categoryInfo}>
      <Text style={styles.categoryTitle}>{item.title}</Text>
      <Text style={styles.categoryCount}>{item.products} Produk</Text>
    </View>
    <MaterialCommunityIcons name="chevron-right" size={24} color="#555" />
  </TouchableOpacity>
);

export default function CategoriesScreen() {
  const navigation = useNavigation();

  // Fungsi untuk menavigasi ke halaman detail kategori (belum diimplementasikan)
  const navigateToCategoryDetail = (categoryTitle: string) => {
    console.log(`Navigasi ke Detail Kategori: ${categoryTitle}`);
    // navigation.navigate('CategoryDetail', { title: categoryTitle });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Semua Kategori</Text>
        <TouchableOpacity style={styles.searchIcon}>
          <MaterialCommunityIcons name="magnify" size={28} color="#fff" />
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.container}>
        <FlatList
          data={categoriesData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CategoryItem item={item} onPress={() => navigateToCategoryDetail(item.title)} />
          )}
          scrollEnabled={false} // Agar scroll utama dari ScrollView
          contentContainerStyle={{ paddingBottom: 20 }}
        />
        
        {/* Konten Tambahan di Bawah Kategori (misal: promo) */}
        <Text style={styles.subHeaderText}>Kategori Pilihan Lainnya</Text>
        <View style={styles.promoPlaceholder}>
            <Text style={{color: '#fff'}}>Area Iklan / Banner Promo</Text>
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
  searchIcon: {
    padding: 5,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: 10,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  iconContainer: {
    borderRadius: 10,
    padding: 10,
    marginRight: 15,
  },
  categoryInfo: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  categoryCount: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },
  subHeaderText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 15,
    marginBottom: 10,
  },
  promoPlaceholder: {
    backgroundColor: '#ccc',
    height: 100,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  }
});