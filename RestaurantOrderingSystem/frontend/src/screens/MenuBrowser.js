import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { getMenu } from '../services/api';
import { useCart } from '../context/CartContext';

export default function MenuBrowser() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    let mounted = true;
    getMenu()
      .then((items) => mounted && setMenu(items))
      .catch((err) => console.warn('Failed to load menu', err))
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ marginTop: 30 }} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={menu}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {item.imageUrl ? <Image source={{ uri: item.imageUrl }} style={styles.image} /> : null}
            <View style={styles.info}>
              <Text style={styles.name}>{item.itemName}</Text>
              <Text style={styles.desc}>{item.description}</Text>
              <Text style={styles.price}>KES {item.price}</Text>
              <Button title="Add to cart" onPress={() => addToCart(item, 1)} />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 8 },
  card: { flexDirection: 'row', marginBottom: 10, backgroundColor: '#fff', elevation: 2, borderRadius: 8, overflow: 'hidden' },
  image: { width: 100, height: 100 },
  info: { flex: 1, padding: 8 },
  name: { fontSize: 16, fontWeight: 'bold' },
  desc: { color: '#666', marginTop: 4 },
  price: { marginTop: 6, marginBottom: 6, fontWeight: '600' }
});