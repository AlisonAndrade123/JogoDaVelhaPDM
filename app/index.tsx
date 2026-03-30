import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Text, Button, Alert } from 'react-native';
import { Placar } from '../components/Placar';
import { Tabuleiro } from '../components/Tabuleiro';

import { Jogo } from '../src/logica/Jogo';
import { Jogador, JogadorAutomatizado } from '../src/logica/Jogador';
import { SituacaoPartida } from '../src/logica/Enums';

export default function TelaJogo() {
  const jogoRef = useRef<Jogo | null>(null);
  if (jogoRef.current === null) {
    const j1 = new Jogador("Você");
    const j2 = new JogadorAutomatizado("CPU");
    jogoRef.current = new Jogo(j1, j2);
  }
  const jogo = jogoRef.current;

  const[partida, setPartida] = useState(() => jogo.iniciaPartida());
  const [matriz, setMatriz] = useState(partida.getTabuleiro());
  const [situacao, setSituacao] = useState(SituacaoPartida.EmAndamento);
  const [vezHumano, setVezHumano] = useState(partida.getVezJogador1());

  const [pontosJ1, setPontosJ1] = useState(jogo.getJogador1().getVitorias());
  const[pontosJ2, setPontosJ2] = useState(jogo.getJogador2().getVitorias());
  const[numPartidas, setNumPartidas] = useState(jogo.getNumeroPartidas());

  const atualizarPlacar = () => {
    setPontosJ1(jogo.getJogador1().getVitorias());
    setPontosJ2(jogo.getJogador2().getVitorias());
    setNumPartidas(jogo.getNumeroPartidas());
  };

  const atualizarTela = (partidaAtual: any) => {
    setMatriz([...partidaAtual.getTabuleiro().map((linha: any) => [...linha])]);
    setVezHumano(partidaAtual.getVezJogador1());

    const status = partidaAtual.verificaFim();
    setSituacao(status);

    if (status === SituacaoPartida.VitoriaJogador1) {
      jogo.getJogador1().adicionaVitoria();
      atualizarPlacar(); 
      Alert.alert("Fim de Jogo", "Você venceu!");
    } else if (status === SituacaoPartida.VitoriaJogador2) {
      jogo.getJogador2().adicionaVitoria();
      atualizarPlacar(); 
      Alert.alert("Fim de Jogo", "A CPU venceu!");
    } else if (status === SituacaoPartida.Empate) {
      Alert.alert("Fim de Jogo", "Deu Velha (Empate)!");
    }
  };

  const handleJogadaHumano = (linha: number, coluna: number) => {
    if (situacao !== SituacaoPartida.EmAndamento) return; 
    if (!vezHumano) return; 

    const sucesso = partida.joga(linha, coluna);
    if (sucesso) {
      atualizarTela(partida);
    }
  };

  useEffect(() => {
    if (situacao === SituacaoPartida.EmAndamento && !vezHumano) {
      const timer = setTimeout(() => {
        const cpu = jogo.getJogador2() as JogadorAutomatizado;
        const [linha, coluna] = cpu.realizaJogada(partida.getTabuleiro());
        
        partida.joga(linha, coluna);
        atualizarTela(partida);
      }, 500); 
      
      return () => clearTimeout(timer);
    }
  }, [vezHumano, situacao]);

  const proximaPartida = () => {
    const novaPartida = jogo.iniciaPartida(); 
    
    setPartida(novaPartida); 
    setMatriz([...novaPartida.getTabuleiro().map(linha => [...linha])]); 
    setSituacao(SituacaoPartida.EmAndamento);
    setVezHumano(novaPartida.getVezJogador1());
    
    atualizarPlacar(); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Jogo da Velha OO</Text>
      
      <Placar 
        vitoriasJogador={pontosJ1} 
        vitoriasCPU={pontosJ2} 
        partidas={numPartidas}
      />
      
      <Tabuleiro tabuleiro={matriz} onJogada={handleJogadaHumano} />
      
      <View style={{ marginTop: 30 }}>
        <Button title="Nova Partida" onPress={proximaPartida} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  titulo: { fontSize: 24, marginBottom: 20, fontWeight: 'bold' }
});