import React from 'react';
import { View, Text, FlatList, Button, StyleSheet, TouchableOpacity } from 'react-native';
import { useCart } from '../context/CartContext';

export default function Cart({ navigation }) {
  const { items, removeFromCart, updateQuantity, getTotal, clearCart } = useCart();

  const renderCartItem = ({ item }) => (
    <View style={styles.cartItem}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.menuItem.itemName}</Text>
        <Text style={styles.itemPrice}>KES {item.menuItem.price}</Text>
      </View>
      <View style={styles.controls}>
        <TouchableOpacity 
          style={styles.qtyBtn} 
          onPress={() => updateQuantity(item.menuItem.id, Math.max(1, item.quantity - 1))}
        >
          <Text style={styles.qtyText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantity}>{item.quantity}</Text>
        <TouchableOpacity 
          style={styles.qtyBtn} 
          onPress={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
        >
          <Text style={styles.qtyText}>+</Text>
        </TouchableOpacity>
        <Button title="Remove" onPress={() => removeFromCart(item.menuItem.id)} />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>
      {items.length === 0 ? (
        <Text style={styles.emptyText}>Your cart is empty</Text>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderCartItem}
          />
          <View style={styles.footer}>
            <Text style={styles.total}>Total: KES {getTotal().toFixed(2)}</Text>
            <Button title="Clear Cart" onPress={clearCart} />
            <Button title="Checkout" onPress={() => navigation.navigate('OrderConfirmation')} />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#666' },
  cartItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, backgroundColor: '#f5f5f5', marginBottom: 8, borderRadius: 8 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: 'bold' },
  itemPrice: { fontSize: 14, color: '#666' },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: { backgroundColor: '#007bff', padding: 8, borderRadius: 4, minWidth: 30, alignItems: 'center' },
  qtyText: { color: 'white', fontWeight: 'bold' },
  quantity: { fontSize: 16, fontWeight: 'bold', minWidth: 30, textAlign: 'center' },
  footer: { marginTop: 16, padding: 16, backgroundColor: '#f0f0f0', borderRadius: 8 },
  total: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, textAlign: 'center' }
});