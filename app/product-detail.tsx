// app/product-detail.tsx
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PINK_COLOR = '#E91E63';

export default function ProductDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  // Ambil productId dari parameter
  // const { productId } = route.params as { productId: string }; 
  
  // Data dummy untuk detail produk (sesuaikan dengan gantungan kunci kelinci Anda)
  const product = {
    name: 'Gantungan Kunci Kelinci Lucu',
    price: 'Rp 45.000',
    imageUri: 'https://via.placeholder.com/400/FFC0CB/000000?Text=Kelinci',
    description: '• Gantungan kunci rajutan tangan (crochet) yang super imut dan detail. Dibuat dengan benang berkualitas tinggi, menghasilkan tekstur lembut yang nyaman disentuh. \n• Kelinci berwarna cokelat muda yang hangat, mengenakan baju terusan (overall) berwarna merah menyala yang kontras dan menggemaskan.',
    likes: 210,
    reviews: 45,
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#333" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareIcon}>
            <MaterialCommunityIcons name="share-variant-outline" size={24} color="#333" />
          </TouchableOpacity>
        </View>

        {/* Gambar Produk */}
        <Image source={{ uri: product.imageUri }} style={styles.productImage} />
        
        {/* Detail */}
        <View style={styles.detailCard}>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productPrice}>{product.price}</Text>

          <View style={styles.reviewBar}>
            <MaterialCommunityIcons name="heart" size={20} color={PINK_COLOR} />
            <Text style={styles.reviewText}>{product.likes} Suka</Text>
            <Text style={styles.separator}>|</Text>
            <MaterialCommunityIcons name="star" size={20} color="#FFC107" />
            <Text style={styles.reviewText}>{product.reviews} Ulasan</Text>
          </View>
        </View>

        {/* Deskripsi */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
          <Text style={styles.descriptionText}>{product.description}</Text>
        </View>
        
        {/* Tombol Aksi */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.chatButton}>
            <MaterialCommunityIcons name="chat-outline" size={24} color={PINK_COLOR} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.buyButton}>
            <Text style={styles.buyButtonText}>Tambah ke Keranjang</Text>
          </TouchableOpacity>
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
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
  },
  backButton: {
    padding: 5,
  },
  shareIcon: {
    padding: 5,
  },
  productImage: {
    width: '100%',
    height: 350,
    resizeMode: 'cover',
    // Meniru style desain Anda, bisa ditambahkan shadow di sini
  },
  detailCard: {
    padding: 20,
    backgroundColor: '#FCE4EC', // Pink muda sebagai latar belakang detail
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 10,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  productPrice: {
    fontSize: 28,
    fontWeight: 'bold',
    color: PINK_COLOR,
    marginBottom: 10,
  },
  reviewBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewText: {
    marginLeft: 5,
    fontSize: 14,
    color: '#555',
  },
  separator: {
    marginHorizontal: 10,
    color: '#ccc',
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  descriptionText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chatButton: {
    borderWidth: 1,
    borderColor: PINK_COLOR,
    borderRadius: 10,
    padding: 12,
  },
  buyButton: {
    backgroundColor: PINK_COLOR,
    flex: 1,
    marginLeft: 15,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buyButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});