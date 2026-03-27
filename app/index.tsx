import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Placar } from '../components/Placar';
import { Tabuleiro } from '../components/Tabuleiro';

export default function JogoDaVelha() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Jogo da Velha</Text>
      
      <Placar />
      <Tabuleiro />
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#f5f5f5' 
  },
  titulo: { 
    fontSize: 24, 
    marginBottom: 30, 
    fontWeight: 'bold' 
  }
});