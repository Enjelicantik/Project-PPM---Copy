// app/(tabs)/basket.tsx
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PINK_COLOR = '#E91E63';

// Tipe data untuk item keranjang
interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUri: string;
  seller: string;
}

// Data dummy keranjang
const initialCartItems: CartItem[] = [
  { id: '1', name: 'Bobbie Bag', price: 35000, quantity: 1, imageUri: 'https://via.placeholder.com/100/FFC0CB/000000?Text=Bobbie', seller: 'Snibbit' },
  { id: '2', name: 'Little Cat', price: 48000, quantity: 2, imageUri: 'https://via.placeholder.com/100/FFC0CB/000000?Text=Cat', seller: 'Mabbie Password' },
  { id: '3', name: 'Letter Keychain', price: 15000, quantity: 1, imageUri: 'https://via.placeholder.com/100/FFC0CB/000000?Text=Letter', seller: 'Bahlal Ciat' },
];

// Komponen untuk setiap item di keranjang
const CartItemCard: React.FC<{ item: CartItem, onDelete: (id: string) => void }> = ({ item, onDelete }) => (
  <View style={styles.itemCard}>
    <Image source={{ uri: item.imageUri }} style={styles.itemImage} />
    <View style={styles.itemDetails}>
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.itemSeller}>Penjual: {item.seller}</Text>
      <Text style={styles.itemPrice}>Rp {item.price.toLocaleString('id-ID')}</Text>
    </View>
    <View style={styles.itemActions}>
      <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
      <TouchableOpacity onPress={() => onDelete(item.id)}>
        <MaterialCommunityIcons name="delete-outline" size={24} color="#777" />
      </TouchableOpacity>
    </View>
  </View>
);

export default function BasketScreen() {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);
  
  // Hitung total harga
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Fungsi untuk menghapus item
  const handleDeleteItem = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Basket</Text>
        <TouchableOpacity>
          <MaterialCommunityIcons name="dots-horizontal" size={28} color="#fff" />
        </TouchableOpacity>
      </View>
      
      {/* Profil Penjual/Alamat Pengiriman (Meniru bagian "ENJEL" di desain) */}
      <View style={styles.profileSection}>
        <Image 
          source={{ uri: 'https://via.placeholder.com/50/FFC0CB/000000?Text=U' }} 
          style={styles.profileImage} 
        />
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>ENJEL</Text>
          <Text style={styles.profileEmail}>anjel062053@gmail.com</Text>
        </View>
        <TouchableOpacity>
          <MaterialCommunityIcons name="chevron-right" size={24} color="#555" />
        </TouchableOpacity>
      </View>

      {/* Daftar Item Keranjang */}
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CartItemCard item={item} onDelete={handleDeleteItem} />
        )}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons name="basket-off-outline" size={50} color="#ccc" />
            <Text style={styles.emptyText}>Keranjang Anda Kosong</Text>
          </View>
        )}
      />

      {/* Footer Total dan Checkout */}
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Rp.</Text>
          <Text style={styles.totalAmount}>{totalAmount.toLocaleString('id-ID')}</Text>
        </View>
        <TouchableOpacity style={styles.checkoutButton}>
          <Text style={styles.checkoutText}>Checkout</Text>
        </TouchableOpacity>
      </View>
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
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginHorizontal: 20,
    marginTop: -15, // Ditarik ke atas agar overlap dengan header
    backgroundColor: '#fff',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
    marginBottom: 15,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
    backgroundColor: '#f0f0f0',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  profileEmail: {
    fontSize: 12,
    color: '#777',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#fcfcfc',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
    alignItems: 'center',
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
    backgroundColor: '#f5f5f5',
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  itemSeller: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: PINK_COLOR,
    marginTop: 5,
  },
  itemActions: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 60,
  },
  itemQuantity: {
    fontSize: 14,
    color: '#555',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
    padding: 20,
    backgroundColor: '#fff',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  totalLabel: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
  },
  totalAmount: {
    fontSize: 22,
    fontWeight: 'bold',
    color: PINK_COLOR,
  },
  checkoutButton: {
    backgroundColor: PINK_COLOR,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  checkoutText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
  },
  emptyText: {
    marginTop: 10,
    fontSize: 16,
    color: '#ccc',
  }
});