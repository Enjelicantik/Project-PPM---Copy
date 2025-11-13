// app/(tabs)/home.tsx
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '../../components/ProductCard';

// Tipe navigasi
type RootStackParamList = {
  'product-detail': { productId: string };
  // ... tambahkan rute lain jika perlu
};
type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'product-detail'>;

const dummyProducts = [
  { id: '1', name: 'Bobbie Bag', imageUri: 'https://via.placeholder.com/150/FFC0CB/000000?Text=Bobbie', likes: 10, price: 'Rp 35.000' },
  { id: '2', name: 'Pet Flowers', imageUri: 'https://via.placeholder.com/150/FFC0CB/000000?Text=Pet', likes: 20, price: 'Rp 45.000' },
  { id: '3', name: 'Melody', imageUri: 'https://via.placeholder.com/150/FFC0CB/000000?Text=Melody', likes: 25, price: 'Rp 45.000' },
  { id: '4', name: 'Little Cat', imageUri: 'https://via.placeholder.com/150/FFC0CB/000000?Text=Cat', likes: 17, price: 'Rp 48.000' },
  { id: '5', name: 'Bird', imageUri: 'https://via.placeholder.com/150/FFC0CB/000000?Text=Bird', likes: 35, price: 'Rp 35.000' },
];

const PINK_COLOR = '#E91E63';

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const navigateToDetail = (productId: string) => {
    navigation.navigate('product-detail', { productId });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* Header dan Search Bar */}
        <View style={styles.header}>
          <Text style={styles.title}>Cat</Text>
          <Text style={styles.subtitle}>Find Your Crochet</Text>
          <TouchableOpacity style={styles.editIcon}>
            <MaterialCommunityIcons name="pencil-outline" size={24} color={PINK_COLOR} />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <MaterialCommunityIcons name="magnify" size={20} color="#888" style={{ marginLeft: 10 }} />
          <TextInput
            placeholder="What kind of crochet do you like?"
            style={styles.searchInput}
          />
          <TouchableOpacity style={styles.basketIcon}>
            <MaterialCommunityIcons name="shopping-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Section Kategori Populer */}
        <Text style={styles.sectionTitle}>Aksesoris & Fashion</Text>
        <FlatList
          data={dummyProducts.slice(0, 3)}
          renderItem={({ item }) => <ProductCard {...item} onPress={() => navigateToDetail(item.id)} />}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />

        {/* Section Produk Lain */}
        <Text style={styles.sectionTitle}>Boneka & Amigurumi</Text>
        <FlatList
          data={dummyProducts.slice(3, 5)}
          renderItem={({ item }) => <ProductCard {...item} onPress={() => navigateToDetail(item.id)} />}
          keyExtractor={item => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
        
        {/* Area Iklan/Gambar Besar (meniru desain Anda) */}
        <View style={styles.promoArea}>
            {/* Di sini bisa diisi gambar atau carousel */}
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
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  header: {
    paddingVertical: 20,
    backgroundColor: PINK_COLOR, // Bagian header background pink sesuai desain
    marginHorizontal: -20, // Untuk mengisi lebar penuh
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    position: 'relative',
    minHeight: 180,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 10,
  },
  editIcon: {
    position: 'absolute',
    top: 30,
    right: 30,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 30,
    height: 50,
    marginTop: -25, // Agar Search Bar berada di antara Header dan konten
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 10,
    fontSize: 16,
  },
  basketIcon: {
    backgroundColor: PINK_COLOR,
    borderRadius: 25,
    padding: 8,
    marginRight: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    marginTop: 10,
  },
  listContainer: {
    paddingBottom: 20,
  },
  promoArea: {
    height: 200,
    backgroundColor: '#f0f0f0',
    borderRadius: 15,
    marginVertical: 20,
    // Style untuk meniru gambar boneka kucing di desain Anda
  }
});