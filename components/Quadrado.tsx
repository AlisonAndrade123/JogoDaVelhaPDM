import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Dimensions } from 'react-native';

const tamanho = Dimensions.get('window').width / 4;

interface Props {
  simbolo: string | null;
  onPress: () => void; 
}

export const Quadrado = ({ simbolo, onPress }: Props) => {
  return (
    <TouchableOpacity style={styles.quadrado} onPress={onPress}>
      <Text style={styles.texto}>{simbolo}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  quadrado: { 
    width: tamanho, height: tamanho, 
    borderWidth: 1, borderColor: '#000', backgroundColor: '#fff',
    justifyContent: 'center', alignItems: 'center'
  },
  texto: { fontSize: 40, fontWeight: 'bold', color: '#000' }
});