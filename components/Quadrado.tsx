import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

const tamanho = Dimensions.get('window').width / 4;

interface Props {
  simbolo?: 'X' | 'O' | null; 
}

export const Quadrado = ({ simbolo }: Props) => {
  return (
    <View style={styles.quadrado}>
      <Text style={styles.texto}>{simbolo}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  quadrado: { 
    width: tamanho, 
    height: tamanho, 
    borderWidth: 1, 
    borderColor: '#000',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center'
  },
  texto: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#000'
  }
});