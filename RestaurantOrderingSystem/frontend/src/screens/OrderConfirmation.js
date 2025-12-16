import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView } from 'react-native';
import { useCart } from '../context/CartContext';
import { createOrder, addItemToOrder } from '../services/api';

export default function OrderConfirmation({ navigation }) {
  const { items, getTotal, clearCart } = useCart();
  const [customerData, setCustomerData] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    deliveryAddress: '',
    specialInstructions: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmitOrder = async () => {
    if (!customerData.customerName || !customerData.customerPhone || !customerData.deliveryAddress) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (items.length === 0) {
      Alert.alert('Error', 'Your cart is empty');
      return;
    }

    setLoading(true);
    try {
      // Create order
      const orderResult = await createOrder(customerData);
      const orderId = orderResult.data.id;

      // Add items to order
      for (const item of items) {
        await addItemToOrder(orderId, item.menuItem.id, item.quantity);
      }

      Alert.alert('Success', `Order #${orderId} placed successfully!`);
      clearCart();
      navigation.navigate('MenuBrowser');
    } catch (error) {
      Alert.alert('Error', 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Order Confirmation</Text>
      
      <View style={styles.orderSummary}>
        <Text style={styles.sectionTitle}>Order Summary</Text>
        {items.map((item) => (
          <View key={item.id} style={styles.orderItem}>
            <Text>{item.menuItem.itemName} x{item.quantity}</Text>
            <Text>KES {(item.menuItem.price * item.quantity).toFixed(2)}</Text>
          </View>
        ))}
        <View style={styles.totalRow}>
          <Text style={styles.totalText}>Total: KES {getTotal().toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.form}>
        <Text style={styles.sectionTitle}>Customer Details</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Full Name *"
          value={customerData.customerName}
          onChangeText={(text) => setCustomerData({...customerData, customerName: text})}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Phone Number *"
          value={customerData.customerPhone}
          onChangeText={(text) => setCustomerData({...customerData, customerPhone: text})}
          keyboardType="phone-pad"
        />
        
        <TextInput
          style={styles.input}
          placeholder="Email (Optional)"
          value={customerData.customerEmail}
          onChangeText={(text) => setCustomerData({...customerData, customerEmail: text})}
          keyboardType="email-address"
        />
        
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Delivery Address *"
          value={customerData.deliveryAddress}
          onChangeText={(text) => setCustomerData({...customerData, deliveryAddress: text})}
          multiline
          numberOfLines={3}
        />
        
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Special Instructions (Optional)"
          value={customerData.specialInstructions}
          onChangeText={(text) => setCustomerData({...customerData, specialInstructions: text})}
          multiline
          numberOfLines={2}
        />
        
        <Button 
          title={loading ? "Placing Order..." : "Place Order"} 
          onPress={handleSubmitOrder}
          disabled={loading}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  orderSummary: { backgroundColor: '#f5f5f5', padding: 16, borderRadius: 8, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  orderItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 4 },
  totalRow: { borderTopWidth: 1, borderTopColor: '#ddd', paddingTop: 8, marginTop: 8 },
  totalText: { fontSize: 16, fontWeight: 'bold', textAlign: 'right' },
  form: { marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 12, fontSize: 16 },
  textArea: { height: 80, textAlignVertical: 'top' }
});