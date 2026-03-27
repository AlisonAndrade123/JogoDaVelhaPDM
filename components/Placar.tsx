import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const Placar = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Você: 0 | Computador: 0</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 20 },
  texto: { fontSize: 18, fontWeight: 'bold' }
});