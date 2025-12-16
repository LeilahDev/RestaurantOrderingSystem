import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Modal, Alert, Image, StatusBar } from 'react-native';
import { styles } from './styles';

const API_BASE = 'http://localhost:8080/api';

const foodImages = {
  'Nyama Choma': 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&h=350&fit=crop&q=80',
  'Ugali': 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&h=350&fit=crop&q=80',
  'Irio': 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&h=350&fit=crop&q=80',
  'Samosa': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&h=350&fit=crop&q=80',
  'Mandazi': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=350&fit=crop&q=80',
  'Chamachanga': 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=500&h=350&fit=crop&q=80',
  'Githeri': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=350&fit=crop&q=80',
  'Chapati': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=500&h=350&fit=crop&q=80',
  'Sukuma Wiki': 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&h=350&fit=crop&q=80',
  'Pilau': 'https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500&h=350&fit=crop&q=80',
  'Mukimo': 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&h=350&fit=crop&q=80',
  'Bhajia': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&h=350&fit=crop&q=80',
  'Kachumbari': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&h=350&fit=crop&q=80',
  'Matoke': 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&h=350&fit=crop&q=80',
  'Tilapia': 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=500&h=350&fit=crop&q=80',
  'Mutura': 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=500&h=350&fit=crop&q=80',
  'Chai': 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=500&h=350&fit=crop&q=80',
  'default': 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&h=350&fit=crop&q=80'
};

const foodEmojis = {
  'Nyama Choma': '🥩',
  'Ugali': '🌽',
  'Irio': '🥔',
  'Samosa': '🥟',
  'Mandazi': '🍩',
  'Chamachanga': '🧃',
  'Githeri': '🌽',
  'Chapati': '🫓',
  'Sukuma Wiki': '🥬',
  'Pilau': '🍚',
  'Mukimo': '🥔',
  'Bhajia': '🥔',
  'Kachumbari': '🥗',
  'Matoke': '🍌',
  'Tilapia': '🐟',
  'Mutura': '🌭',
  'Chai': '☕',
  'default': '🍽️'
};

export default function App() {
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [customerModal, setCustomerModal] = useState(false);
  const [mpesaModal, setMpesaModal] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState(false);
  const [statusModal, setStatusModal] = useState(false);
  const [cartVisible, setCartVisible] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState({ icon: '💱', text: 'Sending M-Pesa request...', class: '' });
  const [orderStatus, setOrderStatus] = useState('PENDING');
  const [currentOrderId, setCurrentOrderId] = useState(null);
  const [orderItems, setOrderItems] = useState([]);
  const [customerData, setCustomerData] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    deliveryAddress: '',
    specialInstructions: ''
  });

  useEffect(() => {
    loadMenu();
  }, []);

  const loadMenu = async () => {
    try {
      const response = await fetch(`${API_BASE}/menu`);
      const data = await response.json();
      setMenu(data.data || data || []);
    } catch (error) {
      console.error('Error loading menu:', error);
    } finally {
      setLoading(false);
    }
  };

  const getImageForItem = (itemName) => {
    if (foodImages[itemName]) return foodImages[itemName];
    
    for (const [key, url] of Object.entries(foodImages)) {
      if (itemName.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(itemName.toLowerCase())) {
        return url;
      }
    }
    
    return foodImages.default;
  };

  const getEmojiForItem = (itemName) => {
    for (const [key, emoji] of Object.entries(foodEmojis)) {
      if (itemName.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(itemName.toLowerCase())) {
        return emoji;
      }
    }
    return foodEmojis.default;
  };

  const addToCart = (itemId) => {
    const item = menu.find(m => m.id === itemId);
    if (!item) return;

    const existing = cart.find(c => c.id === itemId);
    if (existing) {
      setCart(cart.map(c => c.id === itemId ? {...c, quantity: c.quantity + 1} : c));
    } else {
      setCart([...cart, {...item, quantity: 1}]);
    }
    
    // Show success message
    Alert.alert('Success! 🎉', `${item.itemName} added to cart!`);
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(c => c.id !== itemId));
  };

  const changeQuantity = (itemId, change) => {
    const item = cart.find(c => c.id === itemId);
    if (!item) return;
    
    const newQuantity = item.quantity + change;
    if (newQuantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCart(cart.map(c => c.id === itemId ? {...c, quantity: newQuantity} : c));
    }
  };

  const getTotalAmount = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  const processMpesaPayment = () => {
    if (!customerData.customerName || !customerData.customerPhone || !customerData.deliveryAddress) {
      Alert.alert('Missing Information', 'Please fill in all required fields!');
      return;
    }
    
    if (cart.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to your cart before placing an order!');
      return;
    }
    
    setCustomerModal(false);
    setMpesaModal(true);
    
    // Simulate M-Pesa payment process
    setTimeout(() => {
      setPaymentStatus({ icon: '🔄', text: 'Processing payment...', class: 'processing' });
    }, 2000);
    
    setTimeout(() => {
      setPaymentStatus({ icon: '📱', text: 'Waiting for PIN entry...', class: 'waiting' });
    }, 5000);
    
    setTimeout(() => {
      setPaymentStatus({ icon: '✅', text: 'Payment successful!', class: 'success' });
      setTimeout(() => {
        setMpesaModal(false);
        submitOrder();
      }, 2000);
    }, 10000);
  };

  const submitOrder = async () => {
    try {
      // First create the order
      const orderResponse = await fetch(`${API_BASE}/order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(customerData)
      });

      if (!orderResponse.ok) throw new Error('Failed to create order');
      
      const orderResult = await orderResponse.json();
      const orderId = orderResult.data.id;
      
      // Then add each cart item to the order
      for (const cartItem of cart) {
        await fetch(`${API_BASE}/order/${orderId}/items`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            menuItemId: cartItem.id,
            quantity: cartItem.quantity
          })
        });
      }
      
      setCurrentOrderId(orderId);
      setOrderItems([...cart]); // Save cart items before clearing
      setConfirmationModal(true);
      setCart([]);
      setCustomerData({
        customerName: '',
        customerPhone: '',
        customerEmail: '',
        deliveryAddress: '',
        specialInstructions: ''
      });
    } catch (error) {
      Alert.alert('Error ❌', 'Failed to place order. Please try again.');
      console.error('Order submission error:', error);
    }
  };

  const showOrderStatus = () => {
    setConfirmationModal(false);
    setStatusModal(true);
    setOrderStatus('PENDING');
    
    // Status updates with proper timing
    setTimeout(() => setOrderStatus('CONFIRMED'), 2000);
    setTimeout(() => setOrderStatus('PREPARING'), 602000); // 10 minutes
    setTimeout(() => setOrderStatus('READY'), 1202000); // 20 minutes
  };

  const goBackToMenu = () => {
    setConfirmationModal(false);
  };

  const cancelPayment = () => {
    setMpesaModal(false);
    Alert.alert('Payment Cancelled', 'You can try again anytime.');
  };

  const renderMenuItem = (item) => (
    <View key={item.id} style={styles.menuItem}>
      <Image source={{uri: getImageForItem(item.itemName)}} style={styles.itemImage} />
      <View style={styles.itemContent}>
        <Text style={styles.itemName}>
          {item.itemName}
        </Text>
        <Text style={styles.description}>
          {item.description || 'Authentic Kenyan delicacy prepared with traditional spices and love ❤️'}
        </Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>KES {item.price}</Text>
          <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(item.id)}>
            <Text style={styles.addBtnText}>Add to Cart 🛒</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderCartItem = (item) => (
    <View key={item.id} style={styles.cartItem}>
      <View style={styles.cartItemInfo}>
        <Text style={styles.cartItemName}>
          {getEmojiForItem(item.itemName)} {item.itemName}
        </Text>
        <Text style={styles.cartItemPrice}>
          KES {item.price} × {item.quantity} = KES {(item.price * item.quantity).toFixed(2)}
        </Text>
      </View>
      <View style={styles.cartControls}>
        <TouchableOpacity style={styles.qtyBtn} onPress={() => changeQuantity(item.id, -1)}>
          <Text style={styles.qtyBtnText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantity}>{item.quantity}</Text>
        <TouchableOpacity style={styles.qtyBtn} onPress={() => changeQuantity(item.id, 1)}>
          <Text style={styles.qtyBtnText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.removeBtn} onPress={() => removeFromCart(item.id)}>
          <Text style={styles.removeBtnText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#2E7D32" />
        <View style={styles.loading}>
          <Text style={styles.loadingText}>🍽️ Loading delicious Kenyan menu...</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2E7D32" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🇰🇪 Tech Savannah Restaurant</Text>
        <Text style={styles.headerSubtitle}>🍽️ Authentic Kenyan Cuisine • WAUMINI PLAZA, ROOFTOP 🏢</Text>
      </View>

      <View style={styles.cart}>
        <View style={styles.cartDetails}>
          <View style={styles.cartInfo}>
            <Text style={styles.cartTitle}>🛒 Your Order</Text>
            <Text style={styles.cartStat}>{getTotalItems()} items</Text>
            <Text style={styles.cartStat}>Total: KES {getTotalAmount().toFixed(2)}</Text>
          </View>
          <View style={styles.cartButtons}>
            {cart.length > 0 && (
              <>
                <TouchableOpacity style={styles.viewCartBtn} onPress={() => setCartVisible(!cartVisible)}>
                  <Text style={styles.viewCartBtnText}>{cartVisible ? '🙈 Hide Cart' : '👁️ View Cart'}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.orderBtn} onPress={() => setCustomerModal(true)}>
                  <Text style={styles.orderBtnText}>🍽️ Place Order</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
        {cartVisible && (
          <View style={styles.cartItems}>
            {cart.length === 0 ? (
              <Text style={styles.emptyCartText}>Your cart is empty</Text>
            ) : (
              cart.map(renderCartItem)
            )}
          </View>
        )}
      </View>

      <View style={styles.menuGrid}>
        {menu.map(renderMenuItem)}
      </View>

      <Modal visible={mpesaModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>💱 M-Pesa Payment</Text>
            
            <View style={styles.orderSummary}>
              <Text style={styles.summaryTitle}>Payment Details</Text>
              <Text style={styles.paymentDetail}>Total Amount: KES {getTotalAmount().toFixed(2)}</Text>
              <Text style={styles.paymentDetail}>Phone: {customerData.customerPhone}</Text>
            </View>
            
            <View style={styles.paymentStatus}>
              <Text style={styles.paymentIcon}>{paymentStatus.icon}</Text>
              <Text style={styles.paymentText}>{paymentStatus.text}</Text>
            </View>
            
            <View style={styles.paymentInstructions}>
              <Text style={styles.instructionTitle}>Check your phone for M-Pesa prompt</Text>
              <Text style={styles.instruction}>• Enter your M-Pesa PIN</Text>
              <Text style={styles.instruction}>• Confirm the payment</Text>
              <Text style={styles.instruction}>• Wait for confirmation</Text>
            </View>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelBtn} onPress={cancelPayment}>
                <Text style={styles.cancelBtnText}>❌ Cancel Payment</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={customerModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>👤 Customer Details</Text>
            
            <TextInput
              style={styles.input}
              placeholder="📝 Full Name *"
              value={customerData.customerName}
              onChangeText={(text) => setCustomerData({...customerData, customerName: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="📱 Phone Number *"
              value={customerData.customerPhone}
              onChangeText={(text) => setCustomerData({...customerData, customerPhone: text})}
              keyboardType="phone-pad"
            />
            
            <TextInput
              style={styles.input}
              placeholder="📧 Email (Optional)"
              value={customerData.customerEmail}
              onChangeText={(text) => setCustomerData({...customerData, customerEmail: text})}
              keyboardType="email-address"
            />
            
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="🏠 Delivery Address *"
              multiline
              numberOfLines={3}
              value={customerData.deliveryAddress}
              onChangeText={(text) => setCustomerData({...customerData, deliveryAddress: text})}
            />
            
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="📋 Special Instructions (Optional)"
              multiline
              numberOfLines={2}
              value={customerData.specialInstructions}
              onChangeText={(text) => setCustomerData({...customerData, specialInstructions: text})}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setCustomerModal(false)}>
                <Text style={styles.cancelBtnText}>❌ Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmBtn} onPress={processMpesaPayment}>
                <Text style={styles.confirmBtnText}>💱 Proceed to Payment</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={confirmationModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>✅ Order Confirmation</Text>
            
            <View style={styles.confirmationContent}>
              <Text style={styles.confirmationIcon}>🎉</Text>
              <Text style={styles.confirmationText}>Order placed successfully!</Text>
              <Text style={styles.orderIdText}>Order #{currentOrderId}</Text>
              <Text style={styles.confirmationSubtext}>
                Thank you for choosing Tech Savannah Restaurant!
              </Text>
            </View>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.menuBtn} onPress={goBackToMenu}>
                <Text style={styles.menuBtnText}>🍽️ Back to Menu</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.statusBtn} onPress={showOrderStatus}>
                <Text style={styles.statusBtnText}>📋 View Status</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={statusModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>📋 Order Status</Text>
            
            <View style={styles.orderSummary}>
              <Text style={styles.summaryTitle}>Your Order</Text>
              {orderItems.map(item => (
                <View key={item.id} style={styles.orderItem}>
                  <Text style={styles.orderItemName}>{item.itemName} x{item.quantity}</Text>
                  <Text style={styles.orderItemPrice}>KES {(item.price * item.quantity).toFixed(2)}</Text>
                </View>
              ))}
              <View style={styles.orderTotal}>
                <Text style={styles.orderTotalText}>Total: KES {orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}</Text>
              </View>
              <Text style={styles.currentStatus}>Status: {orderStatus}</Text>
            </View>
            
            <View style={styles.statusTracker}>
              {['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'DELIVERED'].map((status, index) => (
                <View key={status} style={[
                  styles.statusStep,
                  ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'DELIVERED'].indexOf(orderStatus) >= index && styles.statusStepActive
                ]}>
                  <View style={[
                    styles.stepCircle,
                    ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'DELIVERED'].indexOf(orderStatus) >= index && styles.stepCircleActive
                  ]}>
                    <Text style={styles.stepNumber}>{index + 1}</Text>
                  </View>
                  <Text style={styles.stepLabel}>{status}</Text>
                </View>
              ))}
            </View>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.confirmBtn} onPress={() => setStatusModal(false)}>
                <Text style={styles.confirmBtnText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}