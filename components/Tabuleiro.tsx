import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Quadrado } from './Quadrado';

type Valor = 'X' | 'O' | null;

export const Tabuleiro = () => {
  const configuracao: Valor[] = ['X', null, null, null, 'O', null, null, null, null];

  return (
    <View style={styles.tabuleiro}>
      {configuracao.map((valor, i) => (
        <Quadrado key={i} simbolo={valor} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  tabuleiro: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    width: (Dimensions.get('window').width / 4) * 3 
  }
});