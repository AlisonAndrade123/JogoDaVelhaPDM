import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Quadrado } from './Quadrado';

interface Props {
  tabuleiro: (string | null)[][]; 
  onJogada: (linha: number, coluna: number) => void; 
}

export const Tabuleiro = ({ tabuleiro, onJogada }: Props) => {
  return (
    <View style={styles.tabuleiro}>
      {tabuleiro.map((linha, i) => 
        linha.map((simbolo, j) => (
          <Quadrado 
            key={`${i}-${j}`} 
            simbolo={simbolo} 
            onPress={() => onJogada(i, j)} 
          />
        ))
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  tabuleiro: { 
    flexDirection: 'row', flexWrap: 'wrap', 
    width: (Dimensions.get('window').width / 4) * 3 
  }
});