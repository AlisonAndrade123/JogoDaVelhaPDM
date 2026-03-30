import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  vitoriasJogador: number;
  vitoriasCPU: number;
  partidas: number;
}

export const Placar = ({ vitoriasJogador, vitoriasCPU, partidas }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>Partidas Jogadas: {partidas}</Text>
      <Text style={styles.texto}>Você: {vitoriasJogador} | CPU: {vitoriasCPU}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 20, alignItems: 'center' },
  texto: { fontSize: 18, fontWeight: 'bold' }
});